// WCAG AA (4.5:1) for the text/background pairs the pages use. Colours from src/app/globals.css.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const c = (name: string) => css.match(new RegExp(`--color-${name}: (#[0-9a-f]{6})`))![1];
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (fg: string, bg: string, a: number) => {
  const [f, b] = [rgb(fg), rgb(bg)];
  return "#" + f.map((v, i) => Math.round(v * a + b[i] * (1 - a)).toString(16).padStart(2, "0")).join("");
};
const lum = (hex: string) =>
  rgb(hex)
    .map((v) => v / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

const pairs: [string, string, string][] = [
  ["muted on paper", c("muted"), c("paper")],
  ["muted on surface", c("muted"), c("surface")],
  ["accent on paper", c("accent"), c("paper")],
  ["accent on surface", c("accent"), c("surface")],
  ["saffron-ink on surface", c("saffron-ink"), c("surface")],
  ["ink/80 on saffron-soft", mix(c("ink"), c("saffron-soft"), 0.8), c("saffron-soft")],
  ["ink/80 on accent-soft", mix(c("ink"), c("accent-soft"), 0.8), c("accent-soft")],
  ["paper on ink", c("paper"), c("ink")],
  ["paper/70 on ink (trust band)", mix(c("paper"), c("ink"), 0.7), c("ink")],
  ["paper on accent (app band)", c("paper"), c("accent")],
  ["paper/80 on accent", mix(c("paper"), c("accent"), 0.8), c("accent")],
  ["ink/70 on surface (rate notes)", mix(c("ink"), c("surface"), 0.7), c("surface")],
  ["paper/70 on ink (chosen rate note)", mix(c("paper"), c("ink"), 0.7), c("ink")],
];

for (const [name, fg, bg] of pairs) {
  test(`${name}: ${fg} on ${bg} ≥ 4.5:1`, () => assert.ok(ratio(fg, bg) >= 4.5, ratio(fg, bg).toFixed(2)));
}
