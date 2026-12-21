// Serves out/ through the assets binding (404.html with status 404 for unknown paths, headers from _headers).
// Why a Worker at all: pages carry `Cache-Control: no-transform` so Cloudflare does not inject its Web Analytics
// script (the zone has it on; the CSP would block it and log a console error). no-transform also stops Cloudflare
// compressing the HTML, so the Worker gzips HTML itself.
// It also allows each page's inline scripts and styles by hash (cloudflare/csp-hashes.json, written by `npm run build`).
import HASHES from "./csp-hashes.json";

const worker = {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const html = (res.headers.get("Content-Type") || "").startsWith("text/html");
    // A 304 (reload) carries headers that replace the cached page's, so it needs the hashes too.
    if (!html && res.status !== 304) return res;
    const headers = new Headers(res.headers);
    const page = res.status === 404 ? "404" : new URL(request.url).pathname;
    const csp = headers.get("Content-Security-Policy") || "";
    const h = HASHES[page] ?? HASHES["404"];
    headers.set(
      "Content-Security-Policy",
      csp.replace("script-src 'self'", `script-src 'self' ${h.script}`).replace("style-src 'self'", `style-src 'self' ${h.style}`),
    );
    let body = res.body;
    if (html && body && /\bgzip\b/.test(request.headers.get("Accept-Encoding") || "")) {
      headers.set("Content-Encoding", "gzip");
      headers.delete("Content-Length");
      headers.append("Vary", "Accept-Encoding");
      body = body.pipeThrough(new CompressionStream("gzip"));
    }
    return new Response(body, { status: res.status, headers, encodeBody: "manual" });
  },
};
export default worker;
