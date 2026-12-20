import Link from "next/link";
const columns = [
  {
    title: "Tools",
    links: [
      { label: "Health Score", href: "/#health-check" },
      { label: "Calculators", href: "/#tools" },
      { label: "SIP forecast", href: "/#grow" },
    ],
  },
  {
    title: "This project",
    links: [
      { label: "About", href: "/about" },
      { label: "Privacy", href: "/privacy" },
      { label: "The real Fermor", href: "https://fermor.in" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-serif text-2xl font-semibold">Fermor</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Making money simpler to understand, act on and grow.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="md:col-span-3">
              <p className="text-sm font-medium">{col.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-14 max-w-3xl text-xs leading-relaxed text-muted">
          Tools and information for education. Nothing here is investment, tax or legal advice. Mutual fund
          investments are subject to market risks; read all scheme-related documents carefully. Figures marked as
          samples are illustrative.
        </p>
        <p className="mt-6 text-sm font-medium">Assignment project, not affiliated with Fermor</p>
      </div>
    </footer>
  );
}
