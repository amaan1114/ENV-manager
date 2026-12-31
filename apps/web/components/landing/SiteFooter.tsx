"use client";

import Image from "next/image";
import Link from "next/link";
import { loginUrl } from "../../api/auth.service";
import { useSignedIn } from "../../lib/useSignedIn";

export function SiteFooter() {
  const signedIn = useSignedIn();

  return (
    <footer className="site-footer">
      <div>
        <p className="brand">
          <Image src="/keynest-logo.png" alt="" width={30} height={30} />
          Keynest
        </p>
        <p className="muted">
          Encrypted secrets for your projects, environments and machines.
        </p>
      </div>
      <nav aria-label="Product">
        <h2>Product</h2>
        <Link href="/#product">The problem</Link>
        <Link href="/#how">How it works</Link>
        <Link href="/#security">Features and security</Link>
      </nav>
      <nav aria-label="Developers">
        <h2>Developers</h2>
        <Link href="/docs">Documentation</Link>
        <Link href="/#integrate">SDK example</Link>
        <Link href="/feedback">Send feedback</Link>
      </nav>
      <nav aria-label="Account">
        <h2>Account</h2>
        {signedIn ? (
          <Link href="/dashboard">Dashboard</Link>
        ) : (
          <>
            <a href={loginUrl}>Sign in</a>
            <a href={loginUrl}>Get started</a>
          </>
        )}
      </nav>
    </footer>
  );
}
