"use client";

import { useState } from "react";

// Tracks the loading and error state of one create, update or delete.
export function useAction() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function run(action: () => Promise<void>) {
    setPending(true);
    setError("");
    try {
      await action();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something failed");
    } finally {
      setPending(false);
    }
  }

  return { pending, error, run };
}
