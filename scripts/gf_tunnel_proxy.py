import http.server
import socketserver
import ssl
import sys
import urllib.error
import urllib.request

UPSTREAM = "https://greasyfork.org"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


opener = urllib.request.build_opener(NoRedirect())


def clean_cookie(raw):
    parts = []
    for p in raw.split(";"):
        p = p.strip()
        if not p:
            continue
        name = p.split("=", 1)[0].strip()
        if name.startswith("cf_") or name.startswith("__cf") or name in ("_ga", "_gid"):
            continue
        parts.append(p)
    return "; ".join(parts)


class Handler(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        sys.stderr.write("PROXY %s %s\n" % (self.command, self.path[:200]))
        sys.stderr.flush()

    def _forward(self):
        method = self.command
        length = int(self.headers.get("Content-Length", "0") or 0)
        body = self.rfile.read(length) if length else None
        headers = {}
        for k, v in self.headers.items():
            lk = k.lower()
            if lk in ("host", "content-length", "connection", "transfer-encoding", "accept-encoding", "x-upstream-host"):
                continue
            if lk == "cookie":
                v = clean_cookie(v)
                if not v:
                    continue
            headers[k] = v
        headers["Accept-Encoding"] = "identity"
        headers["Host"] = "greasyfork.org"
        headers["User-Agent"] = self.headers.get("User-Agent", UA)
        req = urllib.request.Request(UPSTREAM + self.path, data=body, headers=headers, method=method)
        try:
            resp = opener.open(req, timeout=60)
            status = resp.status
            resp_headers = resp.headers
            data = resp.read()
        except urllib.error.HTTPError as e:
            status = e.code
            resp_headers = e.headers
            data = e.read()
        except Exception as e:
            status = 502
            resp_headers = {}
            data = ("proxy error: %s" % e).encode()
        self.send_response(status)
        for k, v in resp_headers.items() if hasattr(resp_headers, "items") else []:
            lk = k.lower()
            if lk in ("content-length", "transfer-encoding", "connection", "content-encoding"):
                continue
            self.send_header(k, v)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        if method != "HEAD":
            self.wfile.write(data)

    def do_GET(self):
        self._forward()

    def do_POST(self):
        self._forward()

    def do_PUT(self):
        self._forward()

    def do_PATCH(self):
        self._forward()

    def do_DELETE(self):
        self._forward()

    def do_HEAD(self):
        self._forward()

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Content-Length", "0")
        self.end_headers()


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    srv = Server(("127.0.0.1", port), Handler)
    print("remote proxy listening", port, flush=True)
    srv.serve_forever()