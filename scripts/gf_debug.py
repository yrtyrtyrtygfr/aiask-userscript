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

for path in ["/zh-CN/script_versions/new", "/zh-CN/scripts/611630/versions/new"]:
    st, url, html = get(path)
    print("====", path, st, len(html), "final:", url)
    for m in re.finditer(r"<form\b[^>]*>", html, re.I | re.S):
        print("FORM:", re.sub(r"\s+", " ", m.group(0))[:400])
    names = sorted(set(re.findall(r'name="([^"]+)"', html)))
    print("NAMES:", names[:80])
    for kw in ["安全的登录方法", "验证您的邮箱", "third", "oauth", "authenticator", "two_factor", "security"]:
        for m in re.finditer(kw, html, re.I):
            s = max(0, m.start() - 200)
            print("CTX[%s]:" % kw, re.sub(r"\s+", " ", html[s:m.end() + 300])[:500])
            break