import hashlib, http.cookiejar, os, re, sys, urllib.parse, urllib.request

email = os.environ.get("GF_EMAIL", "")
password = os.environ.get("GF_PASSWORD", "")
base = "https://greasyfork.org/zh-CN"
jar = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
opener.addheaders = [("User-Agent", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36")]

def body(resp):
    return resp.read().decode("utf-8", "ignore")

def login():
    html = body(opener.open(base + "/users/sign_in", timeout=30))
    m = re.search(r'<form[^>]*class="[^"]*new_user[^"]*"[^>]*action="([^"]+)"[^>]*>(.*?)</form>', html, re.S | re.I)
    action = m.group(1) if m else base + "/users/sign_in"
    form_html = m.group(2) if m else html
    tok = re.search(r'name="authenticity_token"[^>]*value="([^"]+)"', form_html) or re.search(r'value="([^"]+)"[^>]*name="authenticity_token"', form_html)
    data = urllib.parse.urlencode({"authenticity_token": tok.group(1) if tok else "", "user[email]": email, "user[password]": password, "user[remember_me]": "0"}).encode()
    req = urllib.request.Request(urllib.parse.urljoin(base + "/users/sign_in", action), data=data, headers={"Referer": base + "/users/sign_in"})
    opener.open(req, timeout=30)

login()
r = opener.open(base + "/scripts/611630", timeout=30)
h = body(r)
print("script page final:", r.geturl())
# metadata from page
for label, pat in [("version", r'版本\s*</[^>]+>\s*<[^>]+>\s*([0-9][^<\s]*)'), ("version2", r'1\.0\.\d+')]:
    m = re.search(pat, h)
    print(label, m.group(1) if m and m.groups() else (m.group(0) if m else None))
links = sorted(set(re.findall(r'https?://[^"\'\s<>]+\.user\.js[^"\'\s<>]*', h) + re.findall(r'/[^"\'\s<>]+\.user\.js[^"\'\s<>]*', h)))
print("user.js links:", links[:10])
for href in re.findall(r'href="([^"]+)"', h):
    if any(k in href for k in ['/code', '.user.js', 'install']):
        print("href:", href[:200])

candidate = None
for u in links:
    if u.startswith('//'):
        u = 'https:' + u
    elif u.startswith('/'):
        u = 'https://greasyfork.org' + u
    if 'update.greasyfork.org' in u or '/code' in u or u.endswith('.user.js'):
        candidate = u
        break
if not candidate:
    candidate = "https://update.greasyfork.org/scripts/611630/%E7%BD%91%E8%AF%BE%E7%AD%94%E9%A2%98%E5%8A%A9%E6%89%8B.user.js"
print("fetching:", candidate)
req = urllib.request.Request(candidate, headers={"User-Agent": "Mozilla/5.0"})
data = opener.open(req, timeout=60).read()
print("downloaded bytes:", len(data), "md5:", hashlib.md5(data).hexdigest(), "sha256:", hashlib.sha256(data).hexdigest())
txt = data.decode("utf-8", "ignore")
print("header:", "\n".join(txt.splitlines()[:18]))