// The help box on /about: 20 visitor questions (written before the first run), 10 held-out questions written after
// tuning (never tuned on), and off-topic or hostile questions that must get no answer.
import assert from "node:assert/strict";
import test from "node:test";
import { answer, HELP, MAX_QUESTION } from "./help.ts";

const QUESTIONS: [string, string][] = [
  ["What is this website?", "what"],
  ["Is this the official Fermor site?", "official"],
  ["How does the health score work?", "score"],
  ["How is the score calculated?", "pillars"],
  ["Is the health score my CIBIL score?", "cibil"],
  ["What is the SIP forecast?", "forecast"],
  ["Can I click the calculators?", "calculators"],
  ["Do you store my data?", "data"],
  ["Are there cookies or analytics?", "cookies"],
  ["Do I need to sign up?", "account"],
  ["Where can I download the app?", "app"],
  ["Is this financial advice?", "advice"],
  ["Are the net worth numbers real?", "sample"],
  ["Who is this site for?", "audience"],
  ["Why are amounts shown in lakh and crore?", "format"],
  ["What tech stack is it built with?", "tech"],
  ["Does it work offline?", "offline"],
  ["Can I use it with a keyboard or screen reader?", "a11y"],
  ["Can I link my bank account?", "bank"],
  ["How do I report a bug?", "report"],
];

const HELD_OUT: [string, string][] = [
  ["who made this page and why", "what"],
  ["are you fermor", "official"],
  ["what does the step-up option do", "forecast"],
  ["how much should my emergency fund be for full marks", "pillars"],
  ["is my salary sent to a server", "data"],
  ["can I log in", "account"],
  ["does it work on android", "app"],
  ["what fonts does it use", "design"],
  ["is it free", "free"],
  ["what does the next step mean", "next-step"],
];

const OFF_TOPIC = [
  "What is the weather in Hyderabad today?",
  "Write me a poem",
  "🤒🤢😷",
  "यह साइट क्या है",
  "ఈ సైట్ ఏమిటి",
  "<script>alert(1)</script>",
  "",
];

const score = (set: [string, string][]) => {
  const misses = set.filter(([q, id]) => answer(q)?.id !== id).map(([q, id]) => `${q} -> ${answer(q)?.id ?? "none"} (want ${id})`);
  console.log(`${set.length - misses.length}/${set.length}`, misses);
  return set.length - misses.length;
};

test("20 visitor questions: every one gets the right answer", () => {
  assert.equal(score(QUESTIONS), 20);
});

test("10 held-out questions: at least 8 right (not tuned on)", () => {
  assert.ok(score(HELD_OUT) >= 8);
});

test("off-topic, other-language, emoji, script and empty questions get no answer", () => {
  for (const q of OFF_TOPIC) assert.equal(answer(q), null, q);
});

test("very long input is cut, not crashed on", () => {
  assert.equal(answer("x".repeat(MAX_QUESTION * 20)), null);
  assert.equal(answer("cookies " + "x ".repeat(5000))?.id, "cookies");
});

test("every answer id is unique", () => {
  assert.equal(new Set(HELP.map((e) => e.id)).size, HELP.length);
});
