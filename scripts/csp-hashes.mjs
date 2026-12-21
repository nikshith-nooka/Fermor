// After `next build`: write the sha256 of each page's inline <script>s, <style>s and style="" attributes to
// cloudflare/csp-hashes.json. The Worker adds a page's hashes to its CSP, so neither script-src nor style-src needs
// 'unsafe-inline'. (Not in _headers: Cloudflare caps a line there at 2,000 characters.) Style attributes only exist
// in the server-rendered HTML; after hydration React sets styles through the DOM, which CSP does not restrict.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const FILES = { "/": "index.html", "/about": "about.html", "/privacy": "privacy.html", 404: "404.html" };
const sha = (s) => `'sha256-${createHash("sha256").update(s).digest("base64")}'`;
const list = (matches) => [...new Set([...matches].map((m) => sha(m[1])))].sort().join(" ");

export function hashes(html) {
  const attrs = list(html.matchAll(/<[a-z][^>]*?\sstyle="([^"]*)"/g));
  return {
    script: list(html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)),
    style: [list(html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)), attrs && `'unsafe-hashes' ${attrs}`].filter(Boolean).join(" "),
  };
}

const map = Object.fromEntries(
  Object.entries(FILES).map(([key, f]) => [key, hashes(readFileSync(new URL(`../out/${f}`, import.meta.url), "utf8"))]),
);
writeFileSync(new URL("../cloudflare/csp-hashes.json", import.meta.url), JSON.stringify(map, null, 1) + "\n");
console.log(`CSP: inline script and style hashes for ${Object.keys(map).length} pages written to cloudflare/csp-hashes.json`);
