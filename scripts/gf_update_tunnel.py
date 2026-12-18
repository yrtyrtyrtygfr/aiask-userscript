import base64
import json
import os
import urllib.error
import urllib.request

repo = os.environ.get("GITHUB_REPOSITORY", "yrtyrtyrtygfr/aiask-userscript")
token = os.environ.get("GH_TOKEN", "")
url = os.environ.get("TUNNEL_URL", "").strip()
path = "tunnel_url.txt"
api = "https://api.github.com/repos/%s/contents/%s" % (repo, path)
headers = {
    "Authorization": "Bearer " + token,
    "Accept": "application/vnd.github+json",
    "User-Agent": "dt-tunnel",
}
sha = None
try:
    req = urllib.request.Request(api, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as r:
        sha = json.loads(r.read()).get("sha")
except urllib.error.HTTPError as e:
    if e.code != 404:
        raise
payload = {
    "message": "chore: update gf tunnel url",
    "content": base64.b64encode((url + "\n").encode()).decode(),
    "branch": "main",
}
if sha:
    payload["sha"] = sha
req = urllib.request.Request(
    api,
    data=json.dumps(payload).encode(),
    headers={**headers, "Content-Type": "application/json"},
    method="PUT",
)
with urllib.request.urlopen(req, timeout=30) as r:
    print("updated", r.status)