import re, urllib.request
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
req = urllib.request.Request("https://greasyfork.org/zh-CN/users/sign_in", headers={"User-Agent": UA})
html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
print("LEN", len(html))
for m in re.finditer(r'<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)</a>', html, re.I):
    href = m.group(1)
    label = re.sub(r"<[^>]+>", " ", m.group(2))
    label = re.sub(r"\s+", " ", label).strip()
    if any(k in (href + label).lower() for k in ["auth", "github", "google", "facebook", "twitter", "gitlab", "第三方", "登录"]):
        print("LINK", href, "|", label[:80])
for m in re.finditer(r'href="([^"]*(?:auth|oauth)[^"]*)"', html, re.I):
    print("AUTH", m.group(1))