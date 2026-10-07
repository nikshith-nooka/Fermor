const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** ₹1,00,000 — Indian digit grouping. */
export const formatINR = (n: number) => inr.format(Math.round(n));

/** ₹23.2 L, ₹1.4 Cr — how people here actually say big numbers. */
export function compactINR(n: number) {
  const fmt = (x: number) => x.toLocaleString("en-IN", { maximumFractionDigits: x >= 100 ? 0 : 1 });
  // Decide the unit after rounding, so ₹99,99,999 reads "₹1 Cr", not "₹100 L".
  if (Math.round(n / 1e4) >= 1000) return `₹${fmt(n / 1e7)} Cr`;
  if (n >= 1e5) return `₹${fmt(n / 1e5)} L`;
  return formatINR(n);
}

/** Year-by-year SIP growth. Deposit at the start of each month, optional yearly step-up. */
export function sipSeries(monthly: number, years: number, annualRate: number, stepUp = 0) {
  const r = annualRate / 12 / 100;
  const out = [{ year: 0, invested: 0, value: 0 }];
  let value = 0;
  let invested = 0;
  let sip = monthly;
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      value = (value + sip) * (1 + r);
      invested += sip;
    }
    out.push({ year: y, invested, value });
    sip *= 1 + stepUp / 100;
  }
  return out;
}

export type Cover = "none" | "health" | "both";

export type HealthInput = {
  income: number; // monthly take-home
  emi: number; // monthly EMIs
  invest: number; // monthly SIPs / savings
  emergency: number; // cash you can reach in a day
  cover: Cover;
};

export type Pillar = {
  key: "savings" | "debt" | "buffer" | "cover";
  label: string;
  points: number; // out of 25
  detail: string;
  tip: string;
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const roundUp = (n: number, to: number) => Math.ceil(n / to) * to;

/**
 * Four pillars, 25 points each. Targets are common rules of thumb, not advice:
 * save 20%, keep EMIs under 20% (zero at 50%), hold 6 months of spend, be insured.
 */
export function healthScore({ income, emi, invest, emergency, cover }: HealthInput) {
  const safeIncome = Math.max(income, 1);
  const saveRate = invest / safeIncome;
  const debtRate = emi / safeIncome;
  // Nobody lives on nothing: floor spending at 10% of income so "invest everything" can't fake a safety net.
  const spend = Math.max(income - invest, emi, 0.1 * safeIncome);
  const months = emergency / spend;

  const pillars: Pillar[] = [
    {
      key: "savings",
      label: "Saving",
      points: clamp01(saveRate / 0.2) * 25,
      detail: `${Math.round(saveRate * 100)}% of take-home`,
      tip: `Add a ${formatINR(roundUp(0.2 * income - invest, 500))} SIP on salary day. That takes you to 20%.`,
    },
    {
      key: "debt",
      label: "Debt",
      points: clamp01((0.5 - debtRate) / 0.3) * 25,
      detail: `EMIs take ${Math.round(debtRate * 100)}%`,
      tip: "EMIs are eating your room to save. Prepay the costliest loan before taking a new one.",
    },
    {
      key: "buffer",
      label: "Safety net",
      points: clamp01(months / 6) * 25,
      detail: months >= 24 ? "24+ months of spending" : `${months.toFixed(1)} months of spending`,
      tip: `Park ${compactINR(roundUp(6 * spend - emergency, 1000))} more somewhere you can reach in a day, like a sweep FD or liquid fund.`,
    },
    {
      key: "cover",
      label: "Insurance",
      points: { none: 0, health: 15, both: 25 }[cover],
      detail: { none: "No cover", health: "Health only", both: "Health + term" }[cover],
      tip:
        cover === "none"
          ? "Start with a health policy. One hospital bill can undo years of saving."
          : "If anyone depends on your income, a term plan is the cheapest protection you can buy.",
    },
  ];

  const score = Math.round(pillars.reduce((s, p) => s + p.points, 0));
  const band = score < 40 ? "Shaky" : score < 60 ? "Getting there" : score < 80 ? "Steady" : "Strong";
  const weakest = pillars.reduce((a, b) => (b.points < a.points ? b : a));
  // Within half a point of full marks rounds away in the score, so don't nag about it either.
  const next = weakest.points >= 24.5 ? null : weakest;

  return { score, band, pillars, next };
}
