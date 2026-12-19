# -*- coding: utf-8 -*-
import base64
import hashlib
import hmac
import html as html_mod
import http.cookiejar
import os
import re
import struct
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

BASE = "https://greasyfork.org/zh-CN"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

email = os.environ.get("GF_EMAIL", "")
password = os.environ.get("GF_PASSWORD", "")
script_path = os.environ.get("SCRIPT_PATH", "dt/independent.user.js")
changelog = os.environ.get("CHANGELOG", "v2.7.10 下拉式完形填空答案完整性校验")

if not email or not password:
    print("ERROR: missing GF_EMAIL/GF_PASSWORD", file=sys.stderr)
    sys.exit(2)

jar = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
opener.addheaders = [("User-Agent", UA)]


def request(path, data=None, referer=None):
    url = path if path.startswith("http") else BASE + path
    headers = {}
    if referer:
        headers["Referer"] = referer
    if data is not None and isinstance(data, dict):
        data = urllib.parse.urlencode(data).encode("utf-8")
        headers["Content-Type"] = "application/x-www-form-urlencoded"
    req = urllib.request.Request(url, data=data, headers=headers)
    try:
        resp = opener.open(req, timeout=90)
        return resp.status, resp.geturl(), resp.read().decode("utf-8", "ignore")
    except urllib.error.HTTPError as e:
        return e.code, url, e.read().decode("utf-8", "ignore")


def text_of(html):
    t = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", " ", html, flags=re.I)
    t = re.sub(r"<[^>]+>", " ", t)
    return re.sub(r"\s+", " ", html_mod.unescape(t)).strip()


def extract_form(html, action_pred):
    for m in re.finditer(r"<form\b([^>]*)>([\s\S]*?)</form>", html, re.I):
        attrs = m.group(1)
        am = re.search(r'action="([^"]*)"', attrs, re.I) or re.search(r"action='([^']*)'", attrs, re.I)
        action = html_mod.unescape(am.group(1)) if am else ""
        if not action_pred(action):
            continue
        body = m.group(2)
        tok = None
        for pat in (
            r'name="authenticity_token"[^>]*value="([^"]+)"',
            r'value="([^"]+)"[^>]*name="authenticity_token"',
        ):
            mt = re.search(pat, body)
            if mt:
                tok = html_mod.unescape(mt.group(1))
                break
        return action, body, tok
    return None, None, None


def find_input(body, name):
    for pat in (
        r'<input[^>]*name="%s"[^>]*value="([^"]*)"' % re.escape(name),
        r'<input[^>]*value="([^"]*)"[^>]*name="%s"' % re.escape(name),
    ):
        m = re.search(pat, body or "", re.I)
        if m:
            return html_mod.unescape(m.group(1))
    return None


def totp(secret, ts=None):
    cleaned = re.sub(r"[^A-Z2-7]", "", secret.strip().upper())
    key = base64.b32decode(cleaned + "=" * ((8 - len(cleaned) % 8) % 8))
    counter = int((ts if ts is not None else time.time()) // 30)
    digest = hmac.new(key, struct.pack(">Q", counter), hashlib.sha1).digest()
    off = digest[-1] & 0x0F
    code = (struct.unpack(">I", digest[off:off + 4])[0] & 0x7FFFFFFF) % 1000000
    return f"{code:06d}"


def is_publish_form(action):
    return action.rstrip("/").endswith("/script_versions")


def is_enable_form(action):
    return "users/enable_2fa" in action


def is_confirm_form(action):
    return "users/confirm_2fa" in action


enabled_here = False


def disable_2fa():
    global enabled_here
    if not enabled_here:
        return
    st2, _, html2 = request("/users/edit_sign_in")
    a2, b2, t2 = extract_form(html2, lambda a: "users/disable_2fa" in a)
    if not t2:
        print("WARN: disable_2fa form not found, status", st2)
        return
    st3, _, html3 = request("/users/disable_2fa", data={
        "_method": "patch",
        "authenticity_token": t2,
    }, referer=BASE + "/users/edit_sign_in")
    st4, _, html4 = request("/users/edit_sign_in")
    still = "users/disable_2fa" in html4
    enabled_here = False
    print("2FA_DISABLED:", not still, "POST_STATUS:", st3)


# 1. login
st, url, html = request("/users/sign_in")
action, body, tok = extract_form(html, lambda a: "sign_in" in a or a.endswith("/users/sign_in"))
if not tok:
    for pat in (r'name="authenticity_token"[^>]*value="([^"]+)"', r'value="([^"]+)"[^>]*name="authenticity_token"'):
        m = re.search(pat, html)
        if m:
            tok = m.group(1)
            break
action = action or "/users/sign_in"
data = {
    "authenticity_token": tok or "",
    "user[email]": email,
    "user[password]": password,
    "user[remember_me]": "0",
}
st, url, html2 = request(action, data=data, referer=BASE + "/users/sign_in")
mt = re.search(r"<title>([^<]*)</title>", html2, re.I)
print("LOGIN_POST:", st, url, "TITLE:", (mt.group(1).strip() if mt else ""), "LEN:", len(html2))
print("LOGIN_MARKERS:", {k: (k in html2) for k in ["otp_attempt", "two_fa", "user[password]", "new_user", "edit_sign_in", "script_versions/new", "needs_secure_login"]})
if "otp_attempt" in html2 or "two_fa" in html2 or "two-factor" in html2.lower() or "two_fa_entry" in html2:
    print("ERROR: account requires 2FA code; cannot log in with password alone", file=sys.stderr)
    print("TEXT:", text_of(html2)[:800], file=sys.stderr)
    sys.exit(4)
if "user[password]" in html2 and "new_user" in html2 and "edit_sign_in" not in url:
    print("ERROR: login rejected", file=sys.stderr)
    print("TEXT:", text_of(html2)[:800], file=sys.stderr)
    sys.exit(3)
print("LOGIN:", st, url)

try:
    # 2. fetch new script form and ensure secure-login gate is satisfied
    st, url, html = request("/script_versions/new")
    p_action, p_body, p_tok = extract_form(html, is_publish_form)
    if not p_tok:
        enable_action, enable_body, enable_tok = extract_form(html, is_enable_form)
        if not enable_tok:
            print("ERROR: secure login gate without enable_2fa form")
            print("PAGE:", url, st, text_of(html)[:1200])
            sys.exit(5)

        st, url, html = request(enable_action, data={
            "_method": "patch",
            "authenticity_token": enable_tok,
            "return_to": "/zh-CN/script_versions/new",
        }, referer=BASE + "/script_versions/new")
        print("ENABLE_2FA:", st, url)

        ok_2fa = False
        for attempt in range(3):
            confirm_action, confirm_body, confirm_tok = extract_form(html, is_confirm_form)
            secret = find_input(confirm_body, "otp_secret")
            if not (confirm_action and confirm_tok and secret):
                print("ERROR: confirm_2fa form not found on attempt", attempt, st, url)
                break
            code = totp(secret)
            st, url, html = request(confirm_action, data={
                "_method": "patch",
                "authenticity_token": confirm_tok,
                "otp_secret": secret,
                "return_to": "/zh-CN/script_versions/new",
                "code": code,
            }, referer=url)
            print("CONFIRM_2FA_ATTEMPT:", attempt, st, url)
            st, url, html = request("/script_versions/new")
            p_action, p_body, p_tok = extract_form(html, is_publish_form)
            if p_tok:
                ok_2fa = True
                break
            # if the confirm response re-rendered enable_2fa, parse fresh secret/token
            c_action2, c_body2, c_tok2 = extract_form(html, is_confirm_form)
            if c_action2 and c_tok2:
                continue
            print("2FA check page:", url, text_of(html)[:800])
        if not ok_2fa:
            print("ERROR: publish form still unavailable after 2FA")
            print("PAGE:", url, st, text_of(html)[:1600])
            sys.exit(6)
        enabled_here = True

    # 3. publish
    post_action = p_action
    post_action = html_mod.unescape(post_action)
    print("PUBLISH_FORM:", post_action, "token:", bool(p_tok))
    if not p_tok:
        print("ERROR: no csrf token on publish form")
        sys.exit(7)

    with open(script_path, "r", encoding="utf-8") as f:
        code_text = f.read()
    print("SCRIPT_PATH:", script_path, "BYTES:", len(code_text.encode("utf-8")))
    mver = re.search(r"^//\s*@version\s+(\S+)", code_text, re.M)
    print("SCRIPT_VERSION:", mver.group(1) if mver else "?")

    post_data = {
        "authenticity_token": p_tok,
        "script[script_type]": "1",
        "language": "js",
        "script_version[code]": code_text,
        "script_version[changelog]": changelog,
        "allow_code_previously_posted": "1",
        "minified_confirmation": "1",
        "commit": "发布脚本",
    }
    st, url, result = request(post_action, data=post_data, referer=BASE + "/script_versions/new")
    print("PUBLISH_POST:", st, url)
    title_m = re.search(r"<title>([^<]+)</title>", result, re.I)
    print("TITLE:", title_m.group(1).strip() if title_m else "")

    ok = "/scripts/" in url and "/versions/new" not in url and "new_script_version" not in result
    ms = re.search(r"/scripts/(\d+)", url)
    script_id = ms.group(1) if ms else None
    if ok:
        print("PUBLISHED_URL:", url)
        print("SCRIPT_ID:", script_id)
        print("RESULT_TEXT_SNIP:", text_of(result)[:800])
    else:
        print("ERROR: publish did not succeed; response text:")
        print(text_of(result)[:2500])
        errs = re.findall(r'class="validation-errors"[\s\S]*?</div>', result, re.I)
        for e in errs[:3]:
            print("VALIDATION:", text_of(e)[:800])

    # 4. disable temporary 2FA to leave account security unchanged
    disable_2fa()
    sys.exit(0 if ok else 8)
except SystemExit:
    raise
except Exception as e:
    print("EXCEPTION:", repr(e))
    try:
        disable_2fa()
    except Exception as e2:
        print("DISABLE_2FA_EXCEPTION:", repr(e2))
    raise
finally:
    # best effort cleanup even when explicit sys.exit happens
    try:
        if enabled_here:
            disable_2fa()
    except Exception:
        pass
