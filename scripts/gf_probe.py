import http.cookiejar, os, re, sys, urllib.parse, urllib.request

email = os.environ.get("GF_EMAIL", "")
password = os.environ.get("GF_PASSWORD", "")
base = "https://greasyfork.org/zh-CN"
jar = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
opener.addheaders = [("User-Agent", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36")]

def body(resp):
    return resp.read().decode("utf-8", "ignore")

def text_of(html):
    html = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', html, flags=re.S | re.I)
    txt = re.sub(r'<[^>]+>', ' ', html)
    txt = re.sub(r'&nbsp;', ' ', txt)
    txt = re.sub(r'&#39;', "'", txt)
    return re.sub(r'\s+', ' ', txt).strip()

resp = opener.open(base + "/users/sign_in", timeout=30)
html = body(resp)
m = re.search(r'<form[^>]*class="[^"]*new_user[^"]*"[^>]*action="([^"]+)"[^>]*>(.*?)</form>', html, re.S | re.I)
action = m.group(1) if m else base + "/users/sign_in"
form_html = m.group(2) if m else html
tok = re.search(r'name="authenticity_token"[^>]*value="([^"]+)"', form_html) or re.search(r'value="([^"]+)"[^>]*name="authenticity_token"', form_html)
data = urllib.parse.urlencode({
    "authenticity_token": tok.group(1) if tok else "",
    "user[email]": email,
    "user[password]": password,
    "user[remember_me]": "0",
}).encode()
req = urllib.request.Request(urllib.parse.urljoin(base + "/users/sign_in", action), data=data, headers={"Referer": base + "/users/sign_in"})
opener.open(req, timeout=30)

for path in ["/scripts/611630", "/scripts/611630/versions/new", "/scripts/611630/admin", "/scripts/611630/versions/new?locale=en", "/en/scripts/611630/versions/new"]:
    url = base + path if path.startswith("/scripts") else "https://greasyfork.org" + path
    try:
        r = opener.open(url, timeout=30)
        h = body(r)
        t = text_of(h)
        print("=== GET", url, "->", r.status, r.geturl(), "len", len(h))
        for pat in [r'<title>(.*?)</title>', r'<h1[^>]*>(.*?)</h1>', r'<h2[^>]*>(.*?)</h2>']:
            for mm in re.findall(pat, h, re.S | re.I)[:4]:
                print("  head:", re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', mm)).strip()[:160])
        forms = re.findall(r'<form[^>]*action="([^"]*)"[^>]*>', h, re.S | re.I)
        print("  forms:", [re.sub(r'\s+', ' ', x)[:90] for x in forms[:8]])
        # text after nav: find key markers
        for kw in ["安全", "2FA", "双重", "版本", "发布", "权限", "无权", "错误", "错误", "禁止", "验证", "维护", "删除", "审核", "脚本被", "sign in", "log in"]:
            idx = t.find(kw)
            if idx >= 0:
                print(f"  kw[{kw}]:", t[max(0, idx-80):idx+220])
    except Exception as e:
        print("=== GET", url, "ERROR", repr(e))