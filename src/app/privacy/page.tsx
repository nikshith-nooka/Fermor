import { Prose } from "@/components/Prose";
import { metaFor } from "@/lib/pages";

export const metadata = metaFor("/privacy");

export default function Privacy() {
  return (
    <Prose title="Privacy">
      <p>This site collects nothing.</p>
      <p>
        The Health Score and the forecast run entirely in your browser. What you enter is not sent anywhere and is not
        saved: reload the page and it is gone.
      </p>
      <p>
        There are no accounts, no cookies, no analytics and no third-party scripts. Fonts are served from this site.
        The hosting provider (Cloudflare) handles requests to serve the pages, as any web host does.
      </p>
    </Prose>
  );
}
