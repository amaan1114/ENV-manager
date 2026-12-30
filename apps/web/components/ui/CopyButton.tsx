"use client";

import { useState } from "react";
import { Icon } from "./Icon";

type Props = {
  // A function lets us fetch the text only when the button is clicked.
  text: string | (() => Promise<string>);
  label?: string;
};

export function CopyButton({ text, label = "Copy" }: Props) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      const value = typeof text === "string" ? text : await text();
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 1500);
  }

  return (
    <button type="button" className="button small" onClick={() => void copy()}>
      <Icon name={status === "copied" ? "check" : "copy"} />
      <span aria-live="polite">
        {status === "copied"
          ? "Copied"
          : status === "failed"
            ? "Copy failed"
            : label}
      </span>
    </button>
  );
}
