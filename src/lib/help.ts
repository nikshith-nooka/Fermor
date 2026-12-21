// "Questions about this site" on /about: keyword retrieval (BM25) over written answers taken from the README,
// About and Privacy text. It only picks one of these answers; it never writes new text.
export const REPORT_URL = "https://github.com/nikshith-nooka/Fermor/issues/new";
export const MAX_QUESTION = 300;

type Entry = { id: string; keywords: string; answer: string };

export const HELP: Entry[] = [
  {
    id: "what",
    keywords: "what is this site page project concept homepage assignment purpose",
    answer:
      "A homepage concept for Fermor, built as a frontend assignment. It shows a working Financial Health Score, a SIP forecast and example calculator answers.",
  },
  {
    id: "official",
    keywords: "official real fermor affiliated affiliation company owned fermor.in genuine",
    answer: "No. This is not Fermor’s site and is not affiliated with Fermor. The real Fermor is at fermor.in.",
  },
  {
    id: "score",
    keywords: "health score financial work how use sliders hero check",
    answer:
      "Move four sliders (monthly take-home, EMIs, SIPs and savings, emergency savings) and pick your insurance cover. You get a score out of 100 and one next step, aimed at your weakest area.",
  },
  {
    id: "pillars",
    keywords: "calculated calculate formula pillars points rules thumb saving debt safety net insurance emi 20% six months",
    answer:
      "Four pillars, 25 points each: saving (full marks at 20% of take-home invested), debt (EMIs at or under 20% of take-home, zero at 50%), safety net (6 months of spending in reach) and insurance (health and term cover).",
  },
  {
    id: "next-step",
    keywords: "next step suggestion recommendation weakest tip improve",
    answer:
      "The lowest-scoring pillar becomes your next step (ties go to saving, then debt, then safety net), with a rupee amount where one makes sense. Within half a point of full marks, no step is shown.",
  },
  {
    id: "cibil",
    keywords: "cibil credit score lenders loan rating",
    answer:
      "No. A credit score tells lenders how you have handled loans. The Health Score is for you: how much you save, how much you owe, how long you could manage without income, and whether you are insured.",
  },
  {
    id: "forecast",
    keywords: "sip forecast grow growth mutual fund chart return step-up stepup projection invest future",
    answer:
      "Set a monthly SIP (₹1,000 to ₹1,00,000) and a period (1 to 30 years), pick an assumed return of 8%, 10% or 12%, and optionally a 10% yearly step-up. The chart shows what it could grow to and how much is your own money.",
  },
  {
    id: "calculators",
    keywords: "calculators calculator emi home loan tax regime fd ppf retirement salary ctc click list examples",
    answer:
      "The calculator list (SIP, home loan EMI, income tax, FD, PPF, take-home salary, retirement) shows fixed worked examples. They are not clickable; only the Health Score and the SIP forecast calculate.",
  },
  {
    id: "data",
    keywords: "data privacy store stored save saved sent send numbers safe server collect information",
    answer:
      "Nothing is sent or saved. The Health Score and the forecast run in your browser; reload the page and what you entered is gone.",
  },
  {
    id: "cookies",
    keywords: "cookies analytics tracking trackers third-party ads advertising",
    answer:
      "There are no cookies, no analytics and no third-party scripts. Fonts are served from this site. Cloudflare serves the pages, as any web host does.",
  },
  {
    id: "account",
    keywords: "account sign up signup login log register password",
    answer: "There is no account, sign-up or login on this site. Everything works without one.",
  },
  {
    id: "app",
    keywords: "app download android ios iphone play mobile application install",
    answer:
      "There is no app here. The page says so (“Demo: there is no app or sign-up here”) and links to the real Fermor at fermor.in.",
  },
  {
    id: "advice",
    keywords: "advice adviser advisor recommend should buy sell financial investment",
    answer:
      "This is not financial advice. The score uses common rules of thumb. For decisions specific to you, speak to a SEBI-registered investment adviser.",
  },
  {
    id: "sample",
    keywords: "sample example real figures your money net worth salary march breakdown",
    answer: "The amounts in “Your money” (the March salary breakdown and the net worth) are sample data, labelled as such.",
  },
  {
    id: "audience",
    keywords: "who for audience target users people salaried india",
    answer:
      "Salaried people in India, roughly 22 to 35, handling their first SIPs, EMIs and tax-regime choices.",
  },
  {
    id: "format",
    keywords: "rupee rupees format formatting lakh crore indian amounts numbers",
    answer: "Amounts use Indian formatting: ₹1,50,000, ₹23.2 L, ₹1.4 Cr.",
  },
  {
    id: "tech",
    keywords: "built tech stack technology framework next.js nextjs react tailwind typescript hosting cloudflare code",
    answer:
      "Next.js (static export), TypeScript and Tailwind CSS, served by a Cloudflare Worker. The charts are hand-written SVG; there is no charting library.",
  },
  {
    id: "offline",
    keywords: "offline internet connection network",
    answer:
      "Once a page has loaded, the Health Score, the forecast and this help box keep working without a connection: they run in your browser.",
  },
  {
    id: "a11y",
    keywords: "accessibility accessible keyboard screen reader blind contrast motion",
    answer:
      "Native sliders, radio buttons and expandable answers, so keyboard and screen readers work. Visible focus rings, a skip link, the score is announced when it changes, and reduced-motion settings are respected.",
  },
  {
    id: "bank",
    keywords: "bank link linking connect accounts sync upi",
    answer: "Not built. There is no account linking here; that belongs to the real product, not this homepage.",
  },
  {
    id: "design",
    keywords: "design fonts font colours colors look style brand",
    answer:
      "Newsreader for headlines and IBM Plex Sans for text, deep green on warm paper. These are this concept’s own choices, not fermor.in’s.",
  },
  {
    id: "report",
    keywords: "report problem bug issue broken contact feedback error",
    answer: "Use the Report a problem link below. It opens a GitHub issue for this project.",
  },
  {
    id: "free",
    keywords: "free cost price pay money make",
    answer:
      "Everything on this site is free to use. The “Why it’s free” section describes how the real Fermor says it is funded (advertising and affiliate partnerships).",
  },
];

const STOP = new Set(
  "a an and are as at be by can do does for from has have how i if in is it its me my of on or so that the this to was what when where which why will with you your about there any".split(
    " ",
  ),
);

export function tokens(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9.%-]+/g) ?? [])
    .map((w) => w.replace(/^[.-]+|[.-]+$/g, ""))
    .map((w) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w))
    .filter((w) => w && !STOP.has(w));
}

// Keywords count three times: they say what an answer is about; the answer text adds the rest.
const docs = HELP.map((e) => {
  const k = tokens(e.keywords);
  return { e, keys: new Set(k), terms: [...k, ...k, ...k, ...tokens(e.answer)] };
});
const avg = docs.reduce((s, d) => s + d.terms.length, 0) / docs.length;
const df = new Map<string, number>();
for (const d of docs) for (const t of new Set(d.terms)) df.set(t, (df.get(t) ?? 0) + 1);

/** The best answer, or null when no keyword of any answer is in the question. */
export function answer(question: string): Entry | null {
  const q = [...new Set(tokens(question.slice(0, MAX_QUESTION)))];
  let best: { e: Entry; s: number } | null = null;
  for (const d of docs) {
    if (!q.some((t) => d.keys.has(t))) continue;
    let s = 0;
    for (const t of q) {
      const tf = d.terms.filter((x) => x === t).length;
      if (!tf) continue;
      const idf = Math.log(1 + (docs.length - df.get(t)! + 0.5) / (df.get(t)! + 0.5));
      s += (idf * tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * (d.terms.length / avg)));
    }
    if (!best || s > best.s) best = { e: d.e, s };
  }
  return best?.e ?? null;
}
