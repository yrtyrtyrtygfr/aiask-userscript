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
    return resp.read().decode("utf-8", "ignore")

def text_of(html):
    html = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', html, flags=re.S | re.I)
    txt = re.sub(r'<[^>]+>', ' ', html)
    txt = re.sub(r'&nbsp;', ' ', txt)
    return re.sub(r'\s+', ' ', txt).strip()

resp = get(base + "/users/sign_in")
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
resp2 = opener.open(req, timeout=30)
html2 = body(resp2)
print("POST login:", resp2.status, resp2.geturl(), "cookies", [c.name for c in jar])
print("PAGE TEXT:", text_of(html2)[:2500])
print("--- links ---")
for href, label in re.findall(r'<a[^>]*href="([^"]+)"[^>]*>(.*?)</a>', html2, re.S | re.I):
    label_t = text_of(label)
    if any(k in (href + label_t).lower() for k in ["2fa", "github", "google", "openid", "sign_in", "password", "登录", "验证", "安全", "两步", "关联", "绑定"]):
        print(href, "|", label_t[:100])

for path in ["/users/edit_sign_in", "/users/enable_2fa", "/users/webhook-info", "/script_versions/new"]:
    try:
        r = get(base + path)
        h = body(r)
        print("GET", path, "->", r.status, r.geturl(), "len", len(h), "title:", (re.search(r'<title>(.*?)</title>', h, re.S) or [None, None])[1])
        t = text_of(h)
        if path != "/users/edit_sign_in":
            print("  text:", t[:500])
    except Exception as e:
        print("GET", path, "ERROR", repr(e))