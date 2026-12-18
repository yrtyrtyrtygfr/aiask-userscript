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
for path in ["/zh-CN/script_versions/new", "/en/script_versions/new", "/zh-CN/users/1880132qq.com", "/zh-CN/scripts/611630"]:
    st, url, html = get(path)
    print("="*20, path, st, url, len(html))
    print("has new_script_version:", "new_script_version" in html, "| has textarea:", "<textarea" in html)
    for m in re.findall(r'<form[^>]*>', html, re.I): print("FORM:", m[:220])
    for m in re.findall(r'<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>', html, re.S):
        label=re.sub(r"<[^>]+>"," ",m[1]); label=re.sub(r"\s+"," ",label).strip()
        if any(k in m[0] for k in ["script","new","版本","发布"]) and label:
            print("LINK:", m[0][:120], "|", label[:60])
    txt=re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>|<nav[\s\S]*?</nav>"," ",html,flags=re.I)
    txt=re.sub(r"<[^>]+>"," ",txt); txt=re.sub(r"\s+"," ",txt).strip()
    print("TEXT:", txt[:1200])
