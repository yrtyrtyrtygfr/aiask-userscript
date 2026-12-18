import os, re, sys, urllib.request, urllib.error
cookie = sys.stdin.read().strip()
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
for path in ["/zh-CN/script_versions/new", "/zh-CN/scripts/new", "/zh-CN/scripts/611630/versions/new", "/zh-CN/users"]:
    url = "https://greasyfork.org" + path
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Cookie": "_greasyfork_session=" + cookie, "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8"})
    try:
        resp = urllib.request.urlopen(req, timeout=30)
        html = resp.read().decode("utf-8", "ignore")
        title = re.findall(r"<title>(.*?)</title>", html, re.S)
        print("====", path, "->", resp.status, resp.geturl(), "len", len(html), "title", title[:1])
        print("has_code", "script_version[code]" in html, "signin", "new_user" in html, "challenge", "Just a moment" in html)
        print("forms", re.findall(r"<form[^>]*>", html, re.I)[:3])
        txt = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", " ", html)
        txt = re.sub(r"<[^>]+>", " ", txt)
        print("TEXT:", re.sub(r"\s+", " ", txt).strip()[:500])
    except urllib.error.HTTPError as e:
        print("====", path, "HTTPERR", e.code, e.read().decode("utf-8", "ignore")[:200])
    except Exception as e:
        print("====", path, "ERR", repr(e))
