import http.cookiejar, os, re, sys, urllib.parse, urllib.request

email = os.environ.get("GF_EMAIL", "")
password = os.environ.get("GF_PASSWORD", "")
base = "https://greasyfork.org/zh-CN"
jar = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
opener.addheaders = [("User-Agent", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36")]

def body(resp):
    return resp.read().decode("utf-8", "ignore")

resp = opener.open(base + "/users/sign_in", timeout=30)
html = body(resp)
m = re.search(r'<form[^>]*class="[^"]*new_user[^"]*"[^>]*action="([^"]+)"[^>]*>(.*?)</form>', html, re.S | re.I)
action = m.group(1) if m else base + "/users/sign_in"
form_html = m.group(2) if m else html
tok = re.search(r'name="authenticity_token"[^>]*value="([^"]+)"', form_html) or re.search(r'value="([^"]+)"[^>]*name="authenticity_token"', form_html)
if not tok:
    tok = re.search(r'name="authenticity_token"[^>]*value="([^"]+)"', html) or re.search(r'value="([^"]+)"[^>]*name="authenticity_token"', html)

data = urllib.parse.urlencode({
    "authenticity_token": tok.group(1) if tok else "",
    "user[email]": email,
    "user[password]": password,
    "user[remember_me]": "0",
}).encode()
req = urllib.request.Request(urllib.parse.urljoin(base + "/users/sign_in", action), data=data, headers={"Referer": base + "/users/sign_in"})
resp2 = opener.open(req, timeout=30)
html2 = body(resp2)
if 'otp_attempt' in html2 or 'two_fa' in html2:
    print("ERROR: 2FA code required", file=sys.stderr)
    sys.exit(2)
if 'user[password]' in html2 and 'new_user' in html2:
    print("ERROR: login rejected", file=sys.stderr)
    sys.exit(3)
cookie = next((c for c in jar if c.name == "_greasyfork_session"), None)
if not cookie:
    print("ERROR: no session cookie", file=sys.stderr)
    sys.exit(4)
sys.stdout.write(cookie.value)