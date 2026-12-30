"use client";

import { useState } from "react";
import { CopyButton } from "../ui/CopyButton";
import { Dialog } from "../ui/Dialog";

type Props = {
  environmentName: string;
  privateKey: string;
  onClose: () => void;
};

export function PrivateKeyDialog({
  environmentName,
  privateKey,
  onClose,
}: Props) {
  const [saved, setSaved] = useState(false);

  function download() {
    const url = URL.createObjectURL(new Blob([privateKey]));
    const link = document.createElement("a");
    link.href = url;
    link.download = `keynest-${environmentName.replace(/[^\w-]+/g, "-")}.pem`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Dialog title="Save your private key" onClose={onClose} dismissible={false}>
      <p className="notice">
        This is the only key that can decrypt the secrets in{" "}
        <strong>{environmentName}</strong>. It is shown once and Keynest does
        not store it. If you lose it, those secrets cannot be recovered.
      </p>
      <p>
        Paste it into your app&apos;s <code>.env</code> file as{" "}
        <code>PRIVATE_KEY</code>.
      </p>
      <pre className="secret-box" tabIndex={0}>
        {privateKey}
      </pre>
      <div className="actions">
        <button className="button small" onClick={download}>
          Download .pem
        </button>
        <CopyButton
          text={`PRIVATE_KEY="${privateKey.trim()}"`}
          label="Copy for .env"
        />
      </div>
      <label className="check">
        <input
          type="checkbox"
          checked={saved}
          onChange={(event) => setSaved(event.target.checked)}
        />
        I have saved this private key somewhere safe
      </label>
      <footer>
        <button className="button primary" disabled={!saved} onClick={onClose}>
          Done
        </button>
      </footer>
    </Dialog>
  );
}
