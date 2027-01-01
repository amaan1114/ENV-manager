"use client";

import { useState } from "react";
import { getPublicKey } from "../../api/environment.service";
import { updateSecret } from "../../api/secret.service";
import type { Secret } from "../../api/types";
import { useAction } from "../../lib/useAction";
import { useWorkspace } from "../../lib/workspace";
import { Dialog } from "../ui/Dialog";

type Props = {
  // Only the value can be changed.
  secret: Secret;
  onClose: () => void;
};

export function SecretDialog({ secret, onClose }: Props) {
  const { reload } = useWorkspace();
  const [value, setValue] = useState("");
  const [visible, setVisible] = useState(false);
  const { pending, error, run } = useAction();

  async function save() {
    const publicKey = await getPublicKey(secret.environmentId);
    await updateSecret(secret.id, publicKey, value);
    await reload();
    onClose();
  }

  return (
    <Dialog title={`Replace value of ${secret.key}`} onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void run(save);
        }}
      >
        <label>
          New value
          <textarea
            className={visible ? "mono" : "mono masked"}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            rows={4}
            autoComplete="off"
            spellCheck={false}
            autoFocus
            required
          />
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={visible}
            onChange={(event) => setVisible(event.target.checked)}
          />
          Show what I&apos;m typing
        </label>
        <p className="muted">
          The old value can&apos;t be viewed. Saving overwrites it.
        </p>
        {error && <p className="error">{error}</p>}
        <footer>
          <button type="button" className="button" onClick={onClose}>
            Cancel
          </button>
          <button className="button primary" disabled={pending}>
            {pending ? "Encrypting…" : "Save secret"}
          </button>
        </footer>
      </form>
    </Dialog>
  );
}
