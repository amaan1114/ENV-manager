"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { loginUrl } from "../../api/auth.service";
import { useSignedIn } from "../../lib/useSignedIn";

export default function LoginPage() {
  const router = useRouter();
  const signedIn = useSignedIn();

  // Someone who is already signed in doesn't need this page.
  useEffect(() => {
    if (signedIn) router.replace("/dashboard");
  }, [signedIn, router]);

  return (
    <main className="login">
      <Image
        src="/keynest-logo.png"
        alt="Keynest logo"
        width={128}
        height={128}
        priority
      />
      <h1>Keynest</h1>
      <p className="muted">
        Encrypted secrets for your projects, environments and machines.
      </p>
      {/* A plain link: the backend redirects to Kael. */}
      <a className="button primary" href={loginUrl}>
        Sign in with Kael
      </a>
    </main>
  );
}
