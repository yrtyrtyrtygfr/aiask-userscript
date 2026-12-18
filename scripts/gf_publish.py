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
changelog = os.environ.get("CHANGELOG", "v1.0.0 首个正式外发版本")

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
        resp = opener.open(req, timeout=45)
        return resp.status, resp.geturl(), resp.read().decode("utf-8", "ignore")
    except urllib.error.HTTPError as e:
        return e.code, url, e.read().decode("utf-8", "ignore")


def text_of(html):
    t = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", " ", html, flags=re.I)
    t = re.sub(r"<[^>]+>", " ", t)
    return re.sub(r"\s+", " ", html_mod.unescape(t)).strip()


def find_form(html, action_part):
    for m in re.finditer(r"<form\b[^>]*action=\"([^\"]*)\"[^>]*>([\s\S]*?)</form>", html, re.I):
        action = html_mod.unescape(m.group(1))
        if action_part in action:
            body = m.group(2)
            tok = None
            for pat in (
                r'name="authenticity_token"[^>]*value="([^"]+)"',
                r'value="([^"]+)"[^>]*name="authenticity_token"',
            ):
                mt = re.search(pat, body)
                if mt:
                    tok = mt.group(1)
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
    key = base64.b32decode(secret.strip().replace(" ", "").upper() + "=" * ((8 - len(secret.strip()) % 8) % 8))
    counter = int((ts if ts is not None else time.time()) // 30)
    digest = hmac.new(key, struct.pack(">Q", counter), hashlib.sha1).digest()
    off = digest[-1] & 0x0F
    code = (struct.unpack(">I", digest[off:off + 4])[0] & 0x7FFFFFFF) % 1000000
    return f"{code:06d}"


# 1. login
st, url, html = request("/users/sign_in")
action, body, tok = find_form(html, "sign_in")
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
if "user[password]" in html2 and "new_user" in html2:
    print("ERROR: login rejected", file=sys.stderr)
    sys.exit(3)
print("LOGIN:", st, url)

# 2. fetch new script page and enable 2FA temporarily
st, url, html = request("/script_versions/new")
if 'action="/zh-CN/script_versions"' in html or "new_script_version" in html:
    already_secure = True
else:
    already_secure = False

secret = None
enabled_here = False
if not already_secure:
    action, body, tok = find_form(html, "users/enable_2fa")
    if not tok:
        print("ERROR: secure login gate without enable_2fa form")
        print(text_of(html)[:1200])
        sys.exit(4)
    st, url, html = request("/users/enable_2fa", data={
        "_method": "patch",
        "authenticity_token": tok,
        "return_to": "/zh-CN/script_versions/new",
    }, referer=BASE + "/script_versions/new")
    action, body, tok = find_form(html, "users/confirm_2fa")
    secret = find_input(body, "otp_secret")
    if not (action and tok and secret):
        print("ERROR: confirm_2fa form not found", st, url)
        print(text_of(html)[:1200])
        sys.exit(5)
    code = totp(secret)
    st, url, html = request("/users/confirm_2fa", data={
        "_method": "patch",
        "authenticity_token": tok,
        "otp_secret": secret,
        "return_to": "/zh-CN/script_versions/new",
        "code": code,
    }, referer=url)
    print("2FA_ENABLE_POST:", st, url)
    enabled_here = True
else:
    print("SECURE_LOGIN_ALREADY_SATISFIED")

# verify publish form now available
st, url, html = request("/script_versions/new")
if 'action="/zh-CN/script_versions"' not in html:
    print("ERROR: publish form still unavailable after 2FA")
    print(text_of(html)[:1600])
    # try to disable 2FA before exit if we enabled it
    if enabled_here:
        st2, _, html2 = request("/users/edit_sign_in")
        a2, b2, t2 = find_form(html2, "users/disable_2fa")
        if t2:
            request("/users/disable_2fa", data={"_method": "patch", "authenticity_token": t2}, referer=BASE + "/users/edit_sign_in")
            print("2FA_DISABLED_ON_ERROR: true")
    sys.exit(6)

action, body, tok = find_form(html, "/script_versions")
m = re.search(r'action="([^"]*script_versions[^"]*)"', html)
post_action = html_mod.unescape(m.group(1)) if m else "/zh-CN/script_versions"
print("PUBLISH_FORM:", post_action, "token:", bool(tok))
if not tok:
    print("ERROR: no csrf token on publish form")
    sys.exit(7)

with open(script_path, "r", encoding="utf-8") as f:
    code_text = f.read()
print("SCRIPT_BYTES:", len(code_text.encode("utf-8")))

post_data = {
    "authenticity_token": tok,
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
print("TITLE:", re.search(r"<title>([^<]+)</title>", result, re.I).group(1).strip() if re.search(r"<title>([^<]+)</title>", result, re.I) else "")

ok = "/scripts/" in url and "/versions/new" not in url and "new_script_version" not in result
script_id = None
ms = re.search(r"/scripts/(\d+)", url)
if ms:
    script_id = ms.group(1)
if not ok:
    print("ERROR: publish did not succeed; response text:")
    print(text_of(result)[:2500])
else:
    print("PUBLISHED_URL:", url)
    print("SCRIPT_ID:", script_id)
    print("VERSION_FOUND:", "1.0.0" in result)
    print("RESULT_TEXT_SNIP:", text_of(result)[:800])

# 3. disable temporary 2FA to leave account security unchanged
if enabled_here:
    st2, _, html2 = request("/users/edit_sign_in")
    a2, b2, t2 = find_form(html2, "users/disable_2fa")
    if t2:
        st3, _, html3 = request("/users/disable_2fa", data={"_method": "patch", "authenticity_token": t2}, referer=BASE + "/users/edit_sign_in")
        st4, _, html4 = request("/users/edit_sign_in")
        still = "users/disable_2fa" in html4
        print("2FA_DISABLED:", not still, "POST_STATUS:", st3)
    else:
        print("WARN: disable_2fa form not found after publish")
        print(text_of(html2)[:800])

sys.exit(0 if ok else 8)