// After `next build`: replace script-src 'unsafe-inline' in out/_headers with the sha256 of every inline <script> in out/*.html.
// Next's static export inlines its bootstrap scripts; hashing them lets the CSP refuse any other inline script.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const out = new URL("../out/", import.meta.url);
const hashes = new Set();
for (const f of readdirSync(out).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(new URL(f, out), "utf8");
  for (const [, body] of html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g))
    hashes.add(`'sha256-${createHash("sha256").update(body).digest("base64")}'`);
}
const file = new URL("_headers", out);
const before = readFileSync(file, "utf8");
const after = before.replace("script-src 'self' 'unsafe-inline'", `script-src 'self' ${[...hashes].sort().join(" ")}`);
if (after === before) throw new Error("out/_headers: script-src 'self' 'unsafe-inline' not found");
writeFileSync(file, after);
console.log(`CSP: ${hashes.size} inline script hashes written to out/_headers`);
