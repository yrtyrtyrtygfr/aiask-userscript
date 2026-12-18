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

st, url, html = get("/zh-CN/script_versions/new")
i = html.find("您必须先")
j = html.find("</section>", i)
print("SEC:", re.sub(r"\s+", " ", html[i:j])[:5000])
for path in ["/zh-CN/users", "/zh-CN/users/edit"]:
    st, url, html = get(path)
    print("====", path, st, len(html), "final:", url)
    txt = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", " ", html, flags=re.I)
    txt = re.sub(r"<[^>]+>", " ", txt)
    txt = re.sub(r"\s+", " ", txt).strip()
    for kw in ["验证", "邮箱", "安全", "登录", "2FA", "第三方"]:
        pos = txt.find(kw)
        if pos >= 0:
            print(kw, ":", txt[max(0, pos - 120):pos + 300])