/** Shared frame for the short text pages (about, privacy, not found). */
export function Prose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main id="main" className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="font-serif text-4xl leading-[1.08] tracking-[-0.015em] sm:text-5xl">{title}</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted [&_a]:text-accent [&_a]:underline [&_h2]:pt-4 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-ink">
        {children}
      </div>
    </main>
  );
}
