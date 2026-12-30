"use client";

import Link from "next/link";
import { useState } from "react";
import { exampleCode } from "../../lib/snippets";
import { CodeBlock } from "../ui/CodeBlock";
import { CopyButton } from "../ui/CopyButton";
import { Dialog } from "../ui/Dialog";
import type { Credentials } from "./MachineDialog";

export function CredentialsDialog({
  clientId,
  clientSecret,
  onClose,
}: Credentials & { onClose: () => void }) {
  const [saved, setSaved] = useState(false);
  const envFile = `KEYNEST_CLIENT_ID=${clientId}\nKEYNEST_CLIENT_SECRET=${clientSecret}`;

  return (
    <Dialog title="Machine credentials" onClose={onClose} dismissible={false}>
      <p className="notice">
        Copy the client secret now. It is shown only once and cannot be
        retrieved again.
      </p>
      {[
        ["Client ID", clientId],
        ["Client secret", clientSecret],
      ].map(([label, value]) => (
        <div className="credential" key={label}>
          <span className="muted">{label}</span>
          <code>{value}</code>
          <CopyButton text={value!} />
        </div>
      ))}
      <CopyButton text={envFile} label="Copy both as .env lines" />
      <CodeBlock title="app.js" code={exampleCode} />
      <p className="muted">
        You also need this environment&apos;s private key.{" "}
        <Link href="/docs" target="_blank">
          Read the SDK setup guide
        </Link>
        .
      </p>
      <label className="check">
        <input
          type="checkbox"
          checked={saved}
          onChange={(event) => setSaved(event.target.checked)}
        />
        I have saved the client secret
      </label>
      <footer>
        <button className="button primary" disabled={!saved} onClick={onClose}>
          Done
        </button>
      </footer>
    </Dialog>
  );
}
