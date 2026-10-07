"use client";

import { useEffect, useState } from "react";
import { formatINR, healthScore, type Cover, type HealthInput } from "@/lib/money";
import { Slider } from "./Slider";

const covers: { value: Cover; label: string }[] = [
  { value: "none", label: "None" },
  { value: "health", label: "Health" },
  { value: "both", label: "Health + term" },
];

const bands = [
  { label: "Shaky", width: 40 },
  { label: "Getting there", width: 20 },
  { label: "Steady", width: 20 },
  { label: "Strong", width: 20 },
];

export function HealthCheck() {
  const [input, setInput] = useState<HealthInput>({
    income: 85000,
    emi: 18000,
    invest: 9000,
    emergency: 150000,
    cover: "health",
  });

  // EMIs + investments can't exceed take-home. The slider being dragged stops at what's left;
  // when income drops, investments give way first, then EMIs.
  const set = (patch: Partial<HealthInput>) =>
    setInput((prev) => {
      const n = { ...prev, ...patch };
      if (patch.invest !== undefined) n.invest = Math.min(n.invest, n.income - n.emi);
      else if (patch.emi !== undefined) n.emi = Math.min(n.emi, n.income - n.invest);
      else {
        n.emi = Math.min(n.emi, n.income);
        n.invest = Math.min(n.invest, n.income - n.emi);
      }
      return n;
    });

  const { score, band, pillars, next } = healthScore(input);

  // Announce once the user pauses, not on every slider step.
  const summary = `Score ${score} out of 100, ${band}. ${next ? `Next step: ${next.tip}` : ""}`;
  const [announced, setAnnounced] = useState(summary);
  useEffect(() => {
    const t = setTimeout(() => setAnnounced(summary), 800);
    return () => clearTimeout(t);
  }, [summary]);

  return (
    <section
      id="health-check"
      aria-labelledby="hc-title"
      className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_1px_0_rgba(21,25,26,0.04),0_24px_48px_-32px_rgba(21,25,26,0.25)]"
    >
      <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-6">
        <h2 id="hc-title" className="text-sm font-medium">
          Financial Health Score
        </h2>
        <span className="flex items-center gap-1.5 text-xs text-muted">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          Runs on your device
        </span>
      </header>

      <div className="grid md:grid-cols-2">
        <div className="space-y-5 p-5 sm:p-6 md:border-r md:border-line">
          <Slider
            label="Monthly take-home"
            value={input.income}
            min={15000}
            max={500000}
            step={1000}
            format={formatINR}
            onChange={(income) => set({ income })}
          />
          <Slider
            label="EMIs each month"
            value={input.emi}
            min={0}
            max={input.income}
            step={500}
            format={formatINR}
            onChange={(emi) => set({ emi })}
          />
          <Slider
            label="SIPs and savings each month"
            value={input.invest}
            min={0}
            max={input.income}
            step={500}
            format={formatINR}
            onChange={(invest) => set({ invest })}
          />
          <Slider
            label="Emergency savings"
            value={input.emergency}
            min={0}
            max={2000000}
            step={10000}
            format={formatINR}
            onChange={(emergency) => set({ emergency })}
          />
          <fieldset>
            <legend className="text-sm text-muted">Insurance cover</legend>
            <div className="mt-2 flex gap-1 rounded-lg bg-paper p-1">
              {covers.map((c) => (
                <label
                  key={c.value}
                  className="flex-auto cursor-pointer whitespace-nowrap rounded-md px-2 py-1.5 text-center text-[13px] transition-colors hover:bg-line/60 has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent"
                >
                  <input
                    type="radio"
                    name="cover"
                    value={c.value}
                    checked={input.cover === c.value}
                    onChange={() => set({ cover: c.value })}
                    className="sr-only"
                  />
                  {c.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col border-t border-line p-5 sm:p-6 md:border-t-0">
          <p className="sr-only" aria-live="polite">
            {announced}
          </p>
          <div aria-hidden className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-muted">Your score</p>
              <p className="mt-1 flex items-baseline gap-1.5">
                <span className="num font-serif text-[64px] leading-[0.9] tracking-tight">{score}</span>
                <span className="text-sm text-muted">/ 100</span>
              </p>
            </div>
            <p className="pb-1 font-serif text-xl italic text-accent">{band}</p>
          </div>

          <div aria-hidden className="mt-4 flex gap-1">
            {bands.map((b) => (
              <span
                key={b.label}
                style={{ width: `${b.width}%` }}
                className={`h-1.5 rounded-full transition-colors ${b.label === band ? "bg-ink" : "bg-line"}`}
              />
            ))}
          </div>

          <ul className="mt-6 space-y-3.5">
            {pillars.map((p) => (
              <li key={p.key}>
                <p className="flex items-baseline justify-between gap-3 text-sm">
                  <span>{p.label}</span>
                  <span className="num text-muted">{p.detail}</span>
                </p>
                <div aria-hidden className="mt-1.5 h-1 rounded-full bg-paper">
                  <div
                    className={`h-full rounded-full transition-[width] duration-300 ${
                      p.key === next?.key ? "bg-saffron" : "bg-accent"
                    }`}
                    style={{ width: `${(p.points / 25) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div
            className={`mt-6 rounded-xl p-4 text-sm leading-relaxed ${next ? "bg-saffron-soft" : "bg-accent-soft"}`}
          >
            <p className="font-medium">{next ? "Your next step" : "You're in good shape"}</p>
            <p className="mt-1 text-ink/80">
              {next ? next.tip : "Check again after your next raise, when it's easiest for spending to creep up."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
