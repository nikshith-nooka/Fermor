// Serves out/ through the assets binding (404.html with status 404 for unknown paths, headers from _headers).
// Why a Worker at all: pages carry `Cache-Control: no-transform` so Cloudflare does not inject its Web Analytics
// script (the zone has it on; the CSP would block it and log a console error). no-transform also stops Cloudflare
// compressing the HTML, so the Worker gzips HTML itself.
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const html = (res.headers.get("Content-Type") || "").startsWith("text/html");
    if (!html || !res.body || !/\bgzip\b/.test(request.headers.get("Accept-Encoding") || "")) return res;
    const headers = new Headers(res.headers);
    headers.set("Content-Encoding", "gzip");
    headers.delete("Content-Length");
    headers.append("Vary", "Accept-Encoding");
    return new Response(res.body.pipeThrough(new CompressionStream("gzip")), {
      status: res.status,
      headers,
      encodeBody: "manual",
    });
  },
};
