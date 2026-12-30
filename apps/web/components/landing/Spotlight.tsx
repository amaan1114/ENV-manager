"use client";

import { useEffect, useRef } from "react";

// Lights up the grid around the pointer, anywhere over the parent section.
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const light = ref.current!;
    const area = light.parentElement!;
    const move = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      light.style.setProperty("--x", `${event.clientX - box.left}px`);
      light.style.setProperty("--y", `${event.clientY - box.top}px`);
    };
    area.addEventListener("pointermove", move);
    return () => area.removeEventListener("pointermove", move);
  }, []);

  return <div ref={ref} className="spotlight" aria-hidden="true" />;
}
