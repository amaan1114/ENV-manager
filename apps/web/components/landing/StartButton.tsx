"use client";

import Link from "next/link";
import { loginUrl } from "../../api/auth.service";
import { useSignedIn } from "../../lib/useSignedIn";

// "Get started" for visitors, "Open dashboard" for people already signed in.
export function StartButton({ large = false }: { large?: boolean }) {
  const signedIn = useSignedIn();
  const className = large ? "button primary large" : "button primary";

  return signedIn ? (
    <Link className={className} href="/dashboard">
      Open dashboard
    </Link>
  ) : (
    <a className={className} href={loginUrl}>
      Get started
    </a>
  );
}
