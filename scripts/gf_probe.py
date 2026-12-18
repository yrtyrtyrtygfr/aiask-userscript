import difflib, hashlib, http.cookiejar, os, re, sys, urllib.parse, urllib.request

email = os.environ.get("GF_EMAIL", "")
password = os.environ.get("GF_PASSWORD", "")
base = "https://greasyfork.org/zh-CN"
jar = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
opener.addheaders = [("User-Agent", "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36")]

def body(resp):
    return resp.read().decode("utf-8", "ignore")

def login():
    html = body(opener.open(base + "/users/sign_in", timeout=30))
    m = re.search(r'<form[^>]*class="[^"]*new_user[^"]*"[^>]*action="([^"]+)"[^>]*>(.*?)</form>', html, re.S | re.I)
    action = m.group(1) if m else base + "/users/sign_in"
    form_html = m.group(2) if m else html
    tok = re.search(r'name="authenticity_token"[^>]*value="([^"]+)"', form_html) or re.search(r'value="([^"]+)"[^>]*name="authenticity_token"', form_html)
    data = urllib.parse.urlencode({"authenticity_token": tok.group(1) if tok else "", "user[email]": email, "user[password]": password, "user[remember_me]": "0"}).encode()
    req = urllib.request.Request(urllib.parse.urljoin(base + "/users/sign_in", action), data=data, headers={"Referer": base + "/users/sign_in"})
    opener.open(req, timeout=30)

login()
url = "https://update.greasyfork.org/scripts/611630/%E7%BD%91%E8%AF%BE%E7%AD%94%E9%A2%98%E5%8A%A9%E6%89%8B.user.js"
data = opener.open(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
gf = data.decode("utf-8", "ignore")
local = open("aiask.user.js", "r", encoding="utf-8").read()
print("GF bytes:", len(data), "md5:", hashlib.md5(data).hexdigest())
print("local chars:", len(local), "bytes:", os.path.getsize("aiask.user.js"))
for marker in ["mini-ball-dock", "top:50%", "right:20px", "当前进度", "进度环", "backdrop-filter", "harmony", "悬浮球"]:
    print(f"marker {marker!r}: gf={gf.count(marker)} local={local.count(marker)}")

# compare normalized lines
def norm(s):
    lines = [l for l in s.splitlines() if not re.match(r'^// @(downloadURL|updateURL|iconURL|icon)\b', l)]
    return lines
a, b = norm(gf), norm(local)
print("GF lines:", len(a), "local lines:", len(b))
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
print("similarity:", round(sm.ratio(), 5))
diffs = 0
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag != 'equal':
        diffs += 1
        print(f"diff[{diffs}] {tag} gf[{i1}:{i2}] local[{j1}:{j2}]")
        for l in a[i1:min(i2, i1+2)]: print("  GF :", l[:220])
        for l in b[j1:min(j2, j1+2)]: print("  LOC:", l[:220])
        if diffs >= 12: break

# inspect new-version form fields
r = opener.open(base + "/scripts/611630/versions/new", timeout=30)
h = body(r)
print("page len", len(h))
for name in re.findall(r'<(?:textarea|input|select)[^>]*name="([^"]+)"', h, re.I)[:40]:
    print("field:", name)

# check script visibility / public page / search listing
for label, path in [
    ("page", "/scripts/611630"),
    ("search_name", "/scripts?q=" + urllib.parse.quote("网课答题助手")),
    ("search_author", "/scripts?q=" + urllib.parse.quote("cjtfky1688")),
]:
    try:
        r = opener.open(base + path, timeout=30)
        html = body(r)
        print(f"CHECK {label}: status={r.status} url={r.geturl()} len={len(html)} has611630={html.count('611630')}")
        low = html.lower()
        for kw in ["unlisted", "pending", "deleted", "noindex", "comments", "review", "moderation", "flagged", "blocked"]:
            c = low.count(kw)
            if c:
                print(f"  kw {kw}: {c}")
        if label == "page":
            for kw in ["评论", "讨论", "举报", "还原", "删除", "scripts/list", "script-show"]:
                print(f"  pagekw {kw}: {html.count(kw)}")
            m = re.search(r'<meta name="description" content="([^"]*)"', html, re.I)
            print("  meta:", (m.group(1)[:240] if m else ""))
            for m in re.finditer(r'<(?:div|p|span|li)[^>]*class="[^"]*(?:warning|alert|notice|error)[^"]*"[^>]*>(.*?)</', html, re.S | re.I):
                t = re.sub(r'<[^>]+>', ' ', m.group(1))
                t = re.sub(r'\s+', ' ', t).strip()
                if t:
                    print("  alert:", t[:220])
    except Exception as e:
        print(f"CHECK {label}: ERROR {e}")