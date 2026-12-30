"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { loginUrl } from "../../api/auth.service";
import { useSignedIn } from "../../lib/useSignedIn";
import { Icon } from "../ui/Icon";
import { StartButton } from "./StartButton";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const signedIn = useSignedIn();

  return (
    <header className="site-nav">
      <Link href="/" className="brand" onClick={close}>
        <Image src="/keynest-logo.png" alt="" width={32} height={32} />
        Keynest
      </Link>
      <button
        className="button menu-button"
        aria-expanded={open}
        aria-controls="site-links"
        onClick={() => setOpen(!open)}
      >
        <Icon name="menu" /> Menu
      </button>
      <nav id="site-links" aria-label="Main" className={open ? "open" : ""}>
        <div className="links">
          <Link href="/#product" onClick={close}>
            Product
          </Link>
          <Link href="/#how" onClick={close}>
            How it works
          </Link>
          <Link href="/docs" onClick={close}>
            Documentation
          </Link>
        </div>
        {/* Hidden until we know, so "Sign in" never flashes. */}
        <div className={signedIn === undefined ? "account unknown" : "account"}>
          {/* A plain link: the backend redirects to Kael, which also registers. */}
          {!signedIn && <a href={loginUrl}>Sign in</a>}
          <StartButton />
        </div>
      </nav>
    </header>
  );
}
