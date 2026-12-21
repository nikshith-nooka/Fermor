// Keeps the pages list, the built site, the sitemap and the Worker's 404 behaviour in sync.
// Run after `npm run build`. With LIVE_URL set (npm run check:live) it also checks the deployed site.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, globSync, readFileSync } from "node:fs";
import test from "node:test";
import { NOT_PAGES, PAGES, SITE } from "./pages.ts";

const root = new URL("../../", import.meta.url);
const read = (p: string) => readFileSync(new URL(p, root), "utf8");
const paths = PAGES.map((p) => p.path).sort();
const locs = (xml: string) => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/").sort();
const titleOf = (html: string) => html.match(/<title>(.*?)<\/title>/)?.[1].replace(/&amp;/g, "&");
const descOf = (html: string) => html.match(/<meta name="description" content="(.*?)"/)?.[1];

test("every page in src/app is in the pages list, and nothing else", () => {
  const files = globSync("src/app/**/page.tsx", { cwd: root.pathname });
  const fromFiles = files.map((f) => f.replace(/^src\/app/, "").replace(/\/?page\.tsx$/, "") || "/").sort();
  assert.deepEqual(fromFiles, paths);
});

test("the built site has one HTML file per page plus 404.html, each with its own title and description", () => {
  assert.ok(existsSync(new URL("out/index.html", root)), "run `npm run build` first");
  const html = globSync("*.html", { cwd: new URL("out", root).pathname }).sort();
  assert.deepEqual(html, ["404.html", ...PAGES.map((p) => (p.path === "/" ? "index.html" : `${p.path.slice(1)}.html`))].sort());
  for (const p of PAGES) {
    const doc = read(`out/${p.path === "/" ? "index" : p.path.slice(1)}.html`);
    assert.equal(titleOf(doc), p.title, p.path);
    assert.equal(descOf(doc), p.description, p.path);
  }
  assert.match(titleOf(read("out/404.html"))!, /Page not found/);
});

test("every page carries <meta name=\"robots\" content=\"noindex\">", () => {
  for (const p of paths) {
    const f = p === "/" ? "out/index.html" : `out${p}.html`;
    assert.match(read(f), /<meta name="robots" content="noindex"\/>/, f);
  }
});

test("the CSP allows each inline script by hash, and no other inline script", () => {
  const csp = read("out/_headers").match(/Content-Security-Policy: (.*)/)![1];
  const scriptSrc = csp.split(";").find((d) => d.trim().startsWith("script-src"))!;
  assert.doesNotMatch(scriptSrc, /unsafe-inline|unsafe-eval/);
  for (const f of globSync("*.html", { cwd: new URL("out", root).pathname })) {
    for (const [, body] of read(`out/${f}`).matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
      const hash = `'sha256-${createHash("sha256").update(body).digest("base64")}'`;
      assert.ok(scriptSrc.includes(hash), `${f}: inline script not in the CSP`);
    }
  }
});

test("sitemap lists exactly the pages; robots points at it", () => {
  assert.deepEqual(locs(read("out/sitemap.xml")), paths);
  assert.match(read("out/robots.txt"), new RegExp(`Sitemap: ${SITE}/sitemap.xml`));
});

test("the Worker answers unknown paths with 404.html and a 404 status", () => {
  assert.match(read("wrangler.jsonc"), /"not_found_handling": "404-page"/);
  assert.match(read("wrangler.jsonc"), /"directory": "\.\/out"/);
});

const live = process.env.LIVE_URL;
test("live: pages answer 200 with their title, unknown paths 404, sitemap matches", { skip: !live && "set LIVE_URL" }, async () => {
  for (const p of PAGES) {
    const res = await fetch(live + p.path);
    assert.equal(res.status, 200, p.path);
    assert.equal(titleOf(await res.text()), p.title, p.path);
  }
  for (const path of NOT_PAGES) {
    const res = await fetch(live + path, { redirect: "manual" });
    assert.equal(res.status, 404, path);
  }
  const sitemap = await fetch(`${live}/sitemap.xml`);
  assert.equal(sitemap.status, 200);
  assert.deepEqual(locs(await sitemap.text()), paths);
});
