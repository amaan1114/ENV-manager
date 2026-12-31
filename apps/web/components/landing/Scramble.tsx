"use client";

import { useEffect, useState } from "react";

const glyphs = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&*+=";

// Shows the text as ciphertext first, then "decrypts" it left to right.
export function Scramble({ text }: { text: string }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let step = 0;
    const timer = setInterval(() => {
      step += 0.5;
      setShown(
        [...text]
          .map((char, index) =>
            index < step || char === " "
              ? char
              : glyphs[Math.floor(Math.random() * glyphs.length)],
          )
          .join(""),
      );
      if (step >= text.length) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, [text]);

  // The hidden copy holds the space, so the layout never jumps.
  return (
    <span className="scramble" aria-hidden="true">
      <span data-text={text} />
      <span>{shown}</span>
    </span>
  );
}
