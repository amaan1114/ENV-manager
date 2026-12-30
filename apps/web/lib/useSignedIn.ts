"use client";

import { useEffect, useState } from "react";
import { checkSignedIn } from "../api/auth.service";

// Shared by every button on the page, so the API is asked only once.
let check: Promise<boolean> | undefined;

// undefined means "not known yet".
export function useSignedIn() {
  const [signedIn, setSignedIn] = useState<boolean>();

  useEffect(() => {
    check ??= checkSignedIn();
    void check.then(setSignedIn);
  }, []);

  return signedIn;
}
