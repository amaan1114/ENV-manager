"use client";

import { useEffect, useId, useRef } from "react";

type Props = {
  title: string;
  onClose: () => void;
  // false for one-time credentials, so they aren't dismissed by accident.
  dismissible?: boolean;
  children: React.ReactNode;
};

export function Dialog({
  title,
  onClose,
  dismissible = true,
  children,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (dismissible) onClose();
      }}
      // Chrome closes a dialog on a second Escape even when we prevent it,
      // so reopen it rather than lose a one-time key.
      onClose={() => {
        if (dismissible) onClose();
        else ref.current?.showModal();
      }}
    >
      <header>
        <h2 id={titleId}>{title}</h2>
        {dismissible && (
          <button className="close" onClick={onClose} aria-label="Close">
            ×
          </button>
        )}
      </header>
      {children}
    </dialog>
  );
}
