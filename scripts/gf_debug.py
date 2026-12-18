import re, sys, urllib.request, urllib.error
cookie = sys.stdin.read().strip()
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
def get(path):
    req = urllib.request.Request("https://greasyfork.org" + path, headers={"User-Agent": UA, "Cookie": "_greasyfork_session=" + cookie, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"})
    try:
        r = urllib.request.urlopen(req, timeout=30)
        return r.status, r.geturl(), r.read().decode("utf-8", "ignore")
    except urllib.error.HTTPError as e:
        return e.code, path, e.read().decode("utf-8", "ignore")
st, url, html = get("/zh-CN/script_versions/new")
for m in re.finditer(r'<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>', html, re.S):
    label=re.sub(r"<[^>]+>"," ",m.group(2)); label=re.sub(r"\s+"," ",label).strip()
    if any(k in label for k in ["邮箱","双重","第三方","密码","安全","登录"]):
        print("LINK:", m.group(1), "|", label[:80])
for path in ["/zh-CN/users/edit", "/zh-CN/users/profile"]:
    st, url, html = get(path)
    print("====", path, st, url, len(html))
    txt=re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>"," ",html,flags=re.I)
    txt=re.sub(r"<[^>]+>"," ",txt); txt=re.sub(r"\s+"," ",txt).strip()
    print(txt[:1200])
    for m in re.finditer(r'<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>', html, re.S):
        label=re.sub(r"<[^>]+>"," ",m.group(2)); label=re.sub(r"\s+"," ",label).strip()
        if any(k in label for k in ["邮箱","验证","双重","第三方","密码","2FA"]):
            print("SETTING LINK:", m.group(1), "|", label[:80])
