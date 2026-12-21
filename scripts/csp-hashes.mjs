// After `next build`: write the sha256 of each page's inline <script>s to cloudflare/csp-hashes.json.
// Next's static export inlines its bootstrap scripts. The Worker adds a page's hashes to script-src on its HTML,
// so the CSP never needs 'unsafe-inline'. (Not in _headers: Cloudflare caps a line there at 2,000 characters.)
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const FILES = { "/": "index.html", "/about": "about.html", "/privacy": "privacy.html", 404: "404.html" };

export function hashes(html) {
  const set = new Set();
  for (const [, body] of html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g))
    set.add(`'sha256-${createHash("sha256").update(body).digest("base64")}'`);
  return [...set].sort().join(" ");
}

const map = Object.fromEntries(
  Object.entries(FILES).map(([key, f]) => [key, hashes(readFileSync(new URL(`../out/${f}`, import.meta.url), "utf8"))]),
);
writeFileSync(new URL("../cloudflare/csp-hashes.json", import.meta.url), JSON.stringify(map, null, 1) + "\n");
console.log(`CSP: inline script hashes for ${Object.keys(map).length} pages written to cloudflare/csp-hashes.json`);
