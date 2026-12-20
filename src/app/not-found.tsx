import Link from "next/link";
import { Prose } from "@/components/Prose";

export const metadata = { title: "Page not found · Fermor homepage concept", robots: { index: false } };

export default function NotFound() {
  return (
    <Prose title="There’s nothing on this page">
      <p>
        The address may be mistyped, or the page never existed. <Link href="/">Go to the homepage</Link>.
      </p>
    </Prose>
  );
}
