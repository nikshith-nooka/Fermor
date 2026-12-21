import { HelpBox } from "@/components/HelpBox";
import { Prose } from "@/components/Prose";
import { metaFor } from "@/lib/pages";

export const metadata = metaFor("/about");

export default function About() {
  return (
    <Prose title="About this project">
      <p>
        This is a homepage concept for <a href="https://fermor.in">Fermor</a>, built as a frontend assignment. It is
        not Fermor’s site and is not affiliated with Fermor.
      </p>
      <h2>The idea</h2>
      <p>
        Fermor’s promise is “understand, act, grow”. Instead of explaining that across ten feature sections, this page
        lets a visitor do it: a working Financial Health Score sits next to the headline, followed by three chapters,
        one per verb, then a plain explanation of why the tools are free.
      </p>
      <h2>Who it is for</h2>
      <p>
        Salaried people in India, roughly 22 to 35, handling their first SIPs, EMIs and tax-regime choices. Amounts use
        Indian formatting (₹1,50,000, ₹23.2 L, ₹1.4 Cr).
      </p>
      <h2>What works and what does not</h2>
      <p>
        The Health Score and the SIP forecast calculate in your browser. The calculator list shows fixed worked
        examples, and there is no app, account or sign-up behind this page. The amounts in “Your money” are sample data.
      </p>
      <p>
        The score uses common rules of thumb (save 20% of take-home, keep EMIs under 20%, hold six months of spending,
        have health and term cover). It is not financial advice.
      </p>
      <HelpBox />
    </Prose>
  );
}
