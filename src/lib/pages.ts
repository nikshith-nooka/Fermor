// Every real page on the site. The sitemap, the routes test and the e2e test all read this list.
export const SITE = "https://fermor.nikshith.cv";

export const PAGES = [
  {
    path: "/",
    title: "Fermor — Know where your money stands",
    description:
      "A homepage concept for Fermor: check a Financial Health Score, see a SIP forecast and browse calculator answers. Runs in your browser, no login.",
  },
  {
    path: "/about",
    title: "About this project · Fermor homepage concept",
    description:
      "Why this Fermor homepage concept was built, who it is for, and what it does and does not do. An assignment project, not affiliated with Fermor.",
  },
  {
    path: "/privacy",
    title: "Privacy · Fermor homepage concept",
    description:
      "This site stores nothing and sends nothing: the calculators run in your browser, there are no accounts, cookies or analytics.",
  },
] as const;

// Paths that must answer 404 on the live site.
export const NOT_PAGES = ["/admin", "/login", "/api/x", "/missing.js", "/no-such-page", "/about/x"];

/** Title, description and canonical URL for one page (used by each page's `metadata`). */
export function metaFor(path: (typeof PAGES)[number]["path"]) {
  const page = PAGES.find((p) => p.path === path)!;
  return { title: page.title, description: page.description, alternates: { canonical: page.path } };
}
