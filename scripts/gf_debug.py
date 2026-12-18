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
print("STATUS", st, url, len(html))
txt=re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>"," ",html,flags=re.I)
# isolate main content if present
m=re.search(r"<main[\s\S]*?</main>", txt, re.I)
if m: txt=m.group(0)
txt=re.sub(r"<[^>]+>"," ",txt); txt=re.sub(r"\s+"," ",txt).strip()
print("TEXT:", txt[:4000])
print("ALL CLASSES IDS:", re.findall(r'class="([^"]*(?:notice|alert|error|warning|message)[^"]*)"', html, re.I)[:10])
for m in re.finditer(r'<[^>]+class="[^"]*(?:notice|alert|error|warning|message)[^"]*"[^>]*>([\s\S]*?)</(?:div|p|span|li)>', html, re.I):
    t=re.sub(r"<[^>]+>"," ",m.group(1)); print("MSG:", re.sub(r"\s+"," ",t).strip()[:500])
