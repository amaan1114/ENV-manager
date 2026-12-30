"use client";

import { useAction } from "../../lib/useAction";
import { Dialog } from "./Dialog";

type Props = {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => Promise<void>;
  onClose: () => void;
};

export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onConfirm,
  onClose,
}: Props) {
  const { pending, error, run } = useAction();

  return (
    <Dialog title={title} onClose={onClose}>
      <p className="muted">{message}</p>
      {error && <p className="error">{error}</p>}
      <footer>
        <button className="button" onClick={onClose}>
          Cancel
        </button>
        <button
          className="button danger"
          disabled={pending}
          onClick={() =>
            void run(async () => {
              await onConfirm();
              onClose();
            })
          }
        >
          {pending ? "Working…" : confirmLabel}
        </button>
      </footer>
    </Dialog>
  );
}
