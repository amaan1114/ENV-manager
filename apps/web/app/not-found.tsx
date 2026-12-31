import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="login">
      <h1>Page not found</h1>
      <p className="muted">This address doesn&apos;t exist on Keynest.</p>
      <Link className="button primary" href="/">
        Go to the home page
      </Link>
      <Link href="/docs">Read the documentation</Link>
    </main>
  );
}
