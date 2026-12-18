import re, sys, urllib.request, urllib.error
cookie = sys.stdin.read().strip()
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"

def get(path):
    req = urllib.request.Request("https://greasyfork.org" + path, headers={"User-Agent": UA, "Cookie": "_greasyfork_session=" + cookie})
    try:
        r = urllib.request.urlopen(req, timeout=30)
        return r.status, r.geturl(), r.read().decode("utf-8", "ignore")
    except urllib.error.HTTPError as e:
        return e.code, path, e.read().decode("utf-8", "ignore")

for path in ["/zh-CN/users/edit", "/zh-CN/users"]:
    st, url, html = get(path)
    print("====", path, st, len(html))
    for m in re.finditer(r'name="user\[email\]"|confirm|verify|验证|确认|发送|resend', html, re.I):
        s = max(0, m.start() - 150)
        print("CTX:", re.sub(r"\s+", " ", html[s:m.end() + 350])[:550])
    print("ALERTS:", re.findall(r'<div[^>]*class="[^"]*(?:alert|notice|error)[^"]*"[^>]*>([\s\S]*?)</div>', html, re.I)[:10])