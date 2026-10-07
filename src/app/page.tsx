import { Forecast } from "@/components/Forecast";
import { HealthCheck } from "@/components/HealthCheck";
import { Nav } from "@/components/Nav";
import { formatINR } from "@/lib/money";

// Sample month: ₹85,000 take-home. Adds up on purpose.
const month = [
  { label: "Rent and bills", amount: 28000, color: "bg-ink" },
  { label: "EMIs", amount: 18000, color: "bg-muted" },
  { label: "Food and travel", amount: 14000, color: "bg-[#8d958f]" },
  { label: "Shopping and fun", amount: 11000, color: "bg-[#c4c7bf]" },
  { label: "Invested", amount: 9000, color: "bg-accent" },
  { label: "Unaccounted", amount: 5000, color: "bg-saffron" },
];
const takeHome = month.reduce((s, m) => s + m.amount, 0);

const accounts = [
  { label: "Savings account", amount: 150000 },
  { label: "Mutual funds", amount: 340000 },
  { label: "EPF", amount: 210000 },
  { label: "PPF", amount: 85000 },
  { label: "Car loan", amount: -320000 },
];
const netWorth = accounts.reduce((s, a) => s + a.amount, 0);

const tools = [
  { name: "SIP", q: "What will ₹10,000 a month become?", a: "₹23.2 L in 10 years at 12%" },
  { name: "Home loan EMI", q: "What does a ₹30 L loan cost each month?", a: "₹26,035 for 20 years at 8.5%" },
  { name: "Income tax", q: "Old regime or new: which leaves more in hand?", a: "Compare on your own deductions" },
  { name: "Fixed deposit", q: "What does ₹2 L in a 3-year FD earn?", a: "₹2,47,015 at 7.1%, quarterly" },
  { name: "PPF", q: "What if I max out PPF for 15 years?", a: "₹40.7 L from ₹22.5 L put in" },
  { name: "Take-home salary", q: "How much of my CTC actually lands?", a: "Monthly in-hand, after PF and tax" },
  { name: "Retirement", q: "How much do I need by 60?", a: "A target, and the SIP to reach it" },
];

const promises = [
  {
    title: "Your numbers stay with you",
    body: "Every calculator runs in your browser. What you type is never sent to our servers just to get a result.",
  },
  {
    title: "No login wall",
    body: "Use any tool without an account. Sign up only if you want the app to keep track for you.",
  },
  {
    title: "How we make money",
    body: "Fermor is supported by advertising and affiliate partnerships. That is what keeps every tool free.",
  },
];

const faqs = [
  {
    q: "Is the Health Score the same as my CIBIL score?",
    a: "No. A credit score tells lenders how you have handled loans. The Health Score is for you: how much you save, how much you owe, how long you could manage without income, and whether you are insured.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. The Health Score and every calculator work without signing up. The app adds tracking over time if you want it.",
  },
  {
    q: "Is this financial advice?",
    a: "No. Fermor helps you understand your options and the maths behind them. For decisions specific to you, speak to a SEBI-registered investment adviser.",
  },
  {
    q: "Why do small changes in return move the forecast so much?",
    a: "Compounding is sensitive to rate and time. Two percentage points over twenty years is a big difference, which is exactly why the forecast lets you see it.",
  },
];

function Chapter({ n, label }: { n: string; label: string }) {
  return (
    <p className="flex items-center gap-3 text-sm text-muted">
      <span className="num font-medium text-ink">{n}</span>
      <span aria-hidden className="h-px w-8 bg-line" />
      {label}
    </p>
  );
}

function Sample() {
  return <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">Sample data</span>;
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />

      <main id="main">
        {/* Hero: the product, working, before any pitch. */}
        <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16 lg:pb-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5 lg:pt-8">
              <p className="text-sm text-muted">Personal finance, built for India</p>
              <h1 className="mt-5 font-serif text-[40px] leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[54px]">
                Know where your money stands. <em className="text-accent">Then make the next move.</em>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                Fermor turns your salary, EMIs and savings into one honest picture, and tells you the single most
                useful thing to do next.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="#app"
                  className="rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-paper transition-colors hover:bg-accent"
                >
                  Get the app
                </a>
                <a href="#tools" className="group text-[15px] font-medium">
                  Browse calculators{" "}
                  <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </a>
              </div>
              <ul className="mt-10 hidden space-y-2 border-t border-line pt-6 text-sm text-muted lg:block">
                <li>No login wall. No paywall.</li>
                <li>The maths runs in your browser.</li>
                <li>Try the score on the right. It takes about thirty seconds.</li>
              </ul>
            </div>
            <div className="lg:col-span-7">
              <HealthCheck />
            </div>
          </div>
        </section>

        {/* 01 Understand */}
        <section id="understand" className="border-t border-line py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Chapter n="01" label="Understand" />
            <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.08] tracking-[-0.015em] sm:text-5xl">
              Most people know their salary. Few know their savings rate.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Fermor brings your accounts, loans and investments into one view, then reads it back to you in plain
              language.
            </p>

            <div className="mt-12 grid gap-5 lg:grid-cols-5">
              <article className="rounded-2xl border border-line bg-surface p-5 sm:p-7 lg:col-span-3">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-medium">Where March’s salary went</h3>
                  <Sample />
                </div>
                <p className="num mt-1 text-sm text-muted">{formatINR(takeHome)} take-home</p>
                <div aria-hidden className="mt-6 flex h-3 gap-0.5 overflow-hidden rounded-full">
                  {month.map((m) => (
                    <span key={m.label} className={m.color} style={{ width: `${(m.amount / takeHome) * 100}%` }} />
                  ))}
                </div>
                <ul className="mt-6 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                  {month.map((m) => (
                    <li key={m.label} className="flex items-center gap-3">
                      <span aria-hidden className={`size-2.5 shrink-0 rounded-sm ${m.color}`} />
                      <span>{m.label}</span>
                      <span className="num ml-auto text-muted">{formatINR(m.amount)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-t border-line pt-5 font-serif text-xl leading-snug">
                  <span className="num">{formatINR(5000)}</span> a month nobody can explain.{" "}
                  <span className="text-muted">
                    That is <span className="num">{formatINR(60000)}</span> a year.
                  </span>
                </p>
              </article>

              <article className="flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-7 lg:col-span-2">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-medium">Everything you own, minus what you owe</h3>
                  <Sample />
                </div>
                <ul className="mt-5 divide-y divide-line text-sm">
                  {accounts.map((a) => (
                    <li key={a.label} className="flex justify-between py-2.5">
                      <span>{a.label}</span>
                      <span className={`num ${a.amount < 0 ? "text-saffron-ink" : "text-muted"}`}>
                        {a.amount < 0 ? "−" : ""}
                        {formatINR(Math.abs(a.amount))}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-baseline justify-between border-t border-ink pt-4">
                  <span className="text-sm font-medium">Net worth</span>
                  <span className="num font-serif text-3xl">{formatINR(netWorth)}</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 02 Act */}
        <section id="tools" className="border-t border-line py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Chapter n="02" label="Act" />
                <h2 className="mt-6 font-serif text-4xl leading-[1.08] tracking-[-0.015em] sm:text-5xl">
                  The maths behind every money decision.
                </h2>
              </div>
              <p className="max-w-md text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7 lg:self-end">
                Ask the question you actually have. Get a number you can act on, with the working shown. Free, and
                no spreadsheet required.
              </p>
            </div>

            <ul className="mt-12 border-t border-ink">
              {tools.map((t) => (
                <li key={t.name} className="border-b border-line">
                  <a
                    href="#tools"
                    className="group grid gap-1 py-5 transition-colors hover:bg-surface sm:-mx-4 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline sm:gap-6 sm:px-4"
                  >
                    <span className="text-sm font-medium">{t.name}</span>
                    <span className="font-serif text-xl leading-snug sm:text-2xl">{t.q}</span>
                    <span className="num flex items-center gap-3 text-sm text-muted">
                      {t.a}
                      <span
                        aria-hidden
                        className="hidden text-ink transition-transform group-hover:translate-x-1 sm:inline"
                      >
                        →
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 03 Grow */}
        <section id="grow" className="border-t border-line py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Chapter n="03" label="Grow" />
            <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.08] tracking-[-0.015em] sm:text-5xl">
              Small, boring, regular. <em className="text-accent">It adds up.</em>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              See what steady investing could look like over the years, and what a yearly step-up does to the end
              number.
            </p>
            <div className="mt-12">
              <Forecast />
            </div>
          </div>
        </section>

        {/* Trust */}
        <section id="trust" className="bg-ink py-20 text-paper sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="max-w-2xl font-serif text-4xl leading-[1.08] tracking-[-0.015em] sm:text-5xl">
              Free to use. Here’s exactly why.
            </h2>
            <div className="mt-14 grid gap-10 border-t border-paper/15 pt-10 md:grid-cols-3 md:gap-12">
              {promises.map((p) => (
                <div key={p.title}>
                  <h3 className="font-medium">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-paper/70">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
            <h2 id="faq-title" className="font-serif text-3xl leading-tight sm:text-4xl lg:col-span-4">
              Questions people ask
            </h2>
            <div className="border-t border-ink lg:col-span-8">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-lg">
                    {f.q}
                    <span
                      aria-hidden
                      className="mt-1 text-muted transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* App */}
        <section id="app" className="px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="mx-auto max-w-6xl rounded-3xl bg-accent px-6 py-14 text-paper sm:px-12 sm:py-20">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-serif text-4xl leading-[1.05] tracking-[-0.015em] sm:text-6xl">
                  Your score, every month.
                </h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-paper/80">
                  The Fermor app keeps your spending, net worth and Health Score in one place, and tells you when
                  something needs attention.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                {[
                  { pre: "Download on the", name: "App Store" },
                  { pre: "Get it on", name: "Google Play" },
                ].map((s) => (
                  <a
                    key={s.name}
                    href="#app"
                    className="rounded-xl border border-paper/30 px-5 py-2.5 leading-tight transition-colors hover:bg-paper hover:text-accent"
                  >
                    <span className="block text-[11px] opacity-80">{s.pre}</span>
                    <span className="block text-lg font-medium">{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold">Fermor</p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                Making money simpler to understand, act on and grow.
              </p>
            </div>
            {[
              { title: "Tools", links: ["Health Score", "SIP calculator", "EMI calculator", "Income tax"] },
              { title: "Company", links: ["About", "Articles", "Contact"] },
              { title: "Legal", links: ["Privacy", "Terms", "Disclosures"] },
            ].map((col) => (
              <nav key={col.title} aria-label={col.title} className="md:col-span-2">
                <p className="text-sm font-medium">{col.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#top" className="transition-colors hover:text-ink">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <p className="mt-14 max-w-3xl text-xs leading-relaxed text-muted">
            Fermor provides tools and information for education. Nothing here is investment, tax or legal advice.
            Mutual fund investments are subject to market risks; read all scheme-related documents carefully. Figures
            marked as samples are illustrative.
          </p>
          <p className="mt-6 text-xs text-muted">© 2026 Fermor. Made in India.</p>
        </div>
      </footer>
    </>
  );
}
