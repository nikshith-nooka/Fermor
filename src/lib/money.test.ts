// Run: npm test  (Node's built-in runner, strips TS types natively)
import assert from "node:assert/strict";
import test from "node:test";
import { compactINR, formatINR, healthScore, sipSeries } from "./money.ts";

test("formats rupees the Indian way", () => {
  assert.equal(formatINR(100000), "₹1,00,000");
  assert.equal(compactINR(2323391), "₹23.2 L");
  assert.equal(compactINR(14_000_000), "₹1.4 Cr");
  assert.equal(compactINR(85000), "₹85,000");
});

test("SIP matches the closed-form annuity-due value", () => {
  const last = sipSeries(10000, 10, 12).at(-1)!;
  assert.equal(Math.round(last.value), 2323391);
  assert.equal(last.invested, 1_200_000);
});

test("step-up raises the SIP every year", () => {
  const flat = sipSeries(10000, 5, 12).at(-1)!;
  const stepped = sipSeries(10000, 5, 12, 10).at(-1)!;
  assert.ok(stepped.invested > flat.invested);
});

test("health score: sample profile lands on 'Steady' with safety net as next step", () => {
  const r = healthScore({ income: 85000, emi: 18000, invest: 9000, emergency: 150000, cover: "health" });
  assert.equal(r.score, 60);
  assert.equal(r.band, "Steady");
  assert.equal(r.next?.key, "buffer");
});

test("health score: perfect profile scores 100 with no next step", () => {
  const r = healthScore({ income: 100000, emi: 0, invest: 30000, emergency: 600000, cover: "both" });
  assert.equal(r.score, 100);
  assert.equal(r.next, null);
});

test("compact amounts switch unit after rounding", () => {
  assert.equal(compactINR(9_999_999), "₹1 Cr");
  assert.equal(compactINR(99_999), "₹99,999");
  assert.equal(compactINR(1e12), "₹1,00,000 Cr");
});

test("health score: investing everything can't fake a safety net", () => {
  const r = healthScore({ income: 100000, emi: 0, invest: 100000, emergency: 0, cover: "both" });
  const buffer = r.pillars.find((p) => p.key === "buffer")!;
  assert.equal(r.next?.key, "buffer");
  assert.match(r.next!.tip, /₹60,000/); // 6 months × 10% floor of ₹1,00,000
  assert.equal(buffer.detail, "0.0 months of spending");
  const rich = healthScore({ income: 100000, emi: 0, invest: 100000, emergency: 200000, cover: "both" });
  assert.equal(rich.pillars.find((p) => p.key === "buffer")!.detail, "20.0 months of spending");
});

test("health score: a rounded 100 never shows a next step", () => {
  const r = healthScore({ income: 100000, emi: 0, invest: 19900, emergency: 600000, cover: "both" });
  assert.equal(r.score, 100);
  assert.equal(r.next, null);
});

test("health score: zero income does not blow up", () => {
  const r = healthScore({ income: 0, emi: 0, invest: 0, emergency: 0, cover: "none" });
  assert.ok(Number.isFinite(r.score));
});
