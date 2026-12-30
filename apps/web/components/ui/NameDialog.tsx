"use client";

import { useState } from "react";
import { useAction } from "../../lib/useAction";
import { Dialog } from "./Dialog";

type Props = {
  title: string;
  label: string;
  submitLabel: string;
  initialName?: string;
  suggestions?: string[];
  onSubmit: (name: string) => Promise<void>;
  onClose: () => void;
};

// Used to create or rename anything that only needs a name.
export function NameDialog({
  title,
  label,
  submitLabel,
  initialName = "",
  suggestions = [],
  onSubmit,
  onClose,
}: Props) {
  const [name, setName] = useState(initialName);
  const { pending, error, run } = useAction();

  return (
    <Dialog title={title} onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void run(() => onSubmit(name.trim()));
        }}
      >
        <label>
          {label}
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={64}
            autoFocus
            required
          />
        </label>
        {suggestions.length > 0 && (
          <div className="chips">
            {suggestions.map((suggestion) => (
              <button
                type="button"
                key={suggestion}
                className={suggestion === name ? "chip active" : "chip"}
                onClick={() => setName(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
        {error && <p className="error">{error}</p>}
        <footer>
          <button type="button" className="button" onClick={onClose}>
            Cancel
          </button>
          <button className="button primary" disabled={pending || !name.trim()}>
            {pending ? "Saving…" : submitLabel}
          </button>
        </footer>
      </form>
    </Dialog>
  );
}
