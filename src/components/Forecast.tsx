"use client";

import { useState } from "react";
import { compactINR, formatINR, sipSeries } from "@/lib/money";
import { Slider } from "./Slider";

const rates = [
  { value: 8, label: "8%", note: "Cautious" },
  { value: 10, label: "10%", note: "Balanced" },
  { value: 12, label: "12%", note: "Equity" },
];

const W = 600;
const H = 240;

export function Forecast() {
  const [monthly, setMonthly] = useState(10000);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(12);
  const [stepUp, setStepUp] = useState(false);

  const series = sipSeries(monthly, years, rate, stepUp ? 10 : 0);
  const last = series[series.length - 1];
  const span = `${years} ${years === 1 ? "year" : "years"}`;
  const x = (year: number) => (year / years) * W;
  const y = (v: number) => H - (v / last.value) * H * 0.92;
  const line = (key: "value" | "invested") =>
    series.map((p, i) => `${i ? "L" : "M"}${x(p.year).toFixed(1)},${y(p[key]).toFixed(1)}`).join(" ");

  return (
    <div className="grid gap-8 rounded-2xl border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
      <div className="space-y-6">
        <Slider
          label="Monthly SIP"
          value={monthly}
          min={1000}
          max={100000}
          step={500}
          format={formatINR}
          onChange={setMonthly}
        />
        <Slider
          label="For how long"
          value={years}
          min={1}
          max={30}
          step={1}
          format={() => span}
          onChange={setYears}
        />
        <fieldset>
          <legend className="text-sm text-muted">Assumed yearly return</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {rates.map((r) => (
              <label
                key={r.value}
                className="cursor-pointer rounded-lg border border-line px-3 py-2 transition-colors hover:border-ink/40 has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent"
              >
                <input
                  type="radio"
                  name="rate"
                  checked={rate === r.value}
                  onChange={() => setRate(r.value)}
                  className="sr-only"
                />
                <span className="num block font-medium">{r.label}</span>
                <span className="block text-xs opacity-70">{r.note}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={stepUp}
            onChange={(e) => setStepUp(e.target.checked)}
            className="mt-0.5 size-4 accent-accent"
          />
          <span>
            Raise it by 10% every year
            <span className="block text-muted">Roughly in step with an annual hike.</span>
          </span>
        </label>
      </div>

      <div>
        <dl className="grid grid-cols-3 gap-4 border-b border-line pb-5">
          <div>
            <dt className="text-xs text-muted">You put in</dt>
            <dd className="num mt-1 text-lg font-medium sm:text-xl">{compactINR(last.invested)}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Growth</dt>
            <dd className="num mt-1 text-lg font-medium text-accent sm:text-xl">
              +{compactINR(last.value - last.invested)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted">In {span}</dt>
            <dd className="num mt-1 font-serif text-2xl leading-none sm:text-3xl">{compactINR(last.value)}</dd>
          </div>
        </dl>

        <figure className="mt-5">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="block h-48 w-full sm:h-60"
            role="img"
            aria-label={`${formatINR(monthly)} a month for ${span} at ${rate}% grows to ${formatINR(last.value)}, of which ${formatINR(last.invested)} is your own money.`}
          >
            {[0.25, 0.5, 0.75].map((t) => (
              <line
                key={t}
                x1="0"
                x2={W}
                y1={H * t}
                y2={H * t}
                className="stroke-line"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <path d={`${line("value")} L${W},${H} L0,${H} Z`} className="fill-accent-soft" />
            <path
              d={line("invested")}
              fill="none"
              className="stroke-muted"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={line("value")}
              fill="none"
              className="stroke-accent"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="num mt-2 flex justify-between text-xs text-muted">
            <span>Today</span>
            <span>Year {years}</span>
          </div>
          <figcaption className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-0.5 w-4 bg-accent" /> Value
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden className="w-4 border-t-[1.5px] border-dashed border-muted" /> Your money
            </span>
            <span className="basis-full sm:ml-auto sm:basis-auto">
              Returns are assumptions, not promises. Markets don’t move in straight lines.
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
