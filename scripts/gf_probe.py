import http.cookiejar, os, re, sys, urllib.parse, urllib.request

email = os.environ.get("GF_EMAIL", "")
password = os.environ.get("GF_PASSWORD", "")
base = "https://greasyfork.org/zh-CN"
jar = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
opener.addheaders = [("User-Agent", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36")]

def get(url):
    return opener.open(url, timeout=30)

def body(resp):
    raw = resp.read()
    return raw.decode("utf-8", "ignore")

try:
    resp = get(base + "/users/sign_in")
    html = body(resp)
    print("GET sign_in:", resp.status, resp.geturl(), "len", len(html), "cookies", [c.name for c in jar])
    m = re.search(r'<form[^>]*class="[^"]*new_user[^"]*"[^>]*action="([^"]+)"[^>]*>(.*?)</form>', html, re.S | re.I)
    if not m:
        # fallback: form containing user[email]
        m = re.search(r'<form[^>]*action="([^"]+)"[^>]*>(.*?user\[email\].*?)</form>', html, re.S | re.I)
    action = m.group(1) if m else base + "/users/sign_in"
    form_html = m.group(2) if m else html
    tok = re.search(r'name="authenticity_token"[^>]*value="([^"]+)"', form_html) or re.search(r'value="([^"]+)"[^>]*name="authenticity_token"', form_html)
    if not tok:
        tok = re.search(r'name="authenticity_token"[^>]*value="([^"]+)"', html) or re.search(r'value="([^"]+)"[^>]*name="authenticity_token"', html)
    print("form action:", action[:120], "token:", bool(tok))

    data = urllib.parse.urlencode({
        "authenticity_token": tok.group(1) if tok else "",
        "user[email]": email,
        "user[password]": password,
        "user[remember_me]": "0",
    }).encode()
    req = urllib.request.Request(urllib.parse.urljoin(base + "/users/sign_in", action), data=data, headers={"Referer": base + "/users/sign_in"})
    resp2 = opener.open(req, timeout=30)
    html2 = body(resp2)
    print("POST login:", resp2.status, resp2.geturl(), "len", len(html2), "cookies", [(c.name, c.domain) for c in jar])
    print("has sign_in form:", ('new_user' in html2 and 'user[password]' in html2), "has otp:", ('otp_attempt' in html2 or 'two_fa' in html2))
    print("mentions invalid:", bool(re.search(r'invalid|incorrect|not found|错误|无效', html2, re.I)))
    print("has sign-out:", bool(re.search(r'sign_out|sign-out|退出', html2, re.I)))
    for pat in [r'<title>(.*?)</title>', r'class="[^"]*(?:flash|notice|alert|error)[^"]*"[^>]*>(.*?)</', r'user-profile-link[^>]*>\s*<a[^>]*>([^<]+)<']:
        mm = re.search(pat, html2, re.S | re.I)
        if mm:
            txt = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', mm.group(1))).strip()
            print("extract:", txt[:300])
    # probe protected page
    resp3 = get(base + "/users/webhook-info")
    html3 = body(resp3)
    mm = re.search(r'class=["\']user-profile-link["\'][^>]*>\s*<a[^>]*>([^<]+)<', html3, re.I)
    print("protected page:", resp3.status, resp3.geturl(), "profile:", mm.group(1).strip() if mm else None, "looks sign-in:", 'user[password]' in html3 and 'new_user' in html3)
except Exception as e:
    print("PROBE ERROR:", repr(e))
    sys.exit(1)