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
for path in ["/zh-CN/scripts/611630", "/zh-CN/scripts/611630/versions"]:
    st,url,html=get(path)
    print("====",path,st,len(html))
    txt=re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>"," ",html,flags=re.I)
    txt=re.sub(r"<[^>]+>"," ",txt); txt=re.sub(r"\s+"," ",txt).strip()
    i=txt.find("网课答题助手")
    print(txt[i:i+1800] if i>=0 else txt[:1200])
