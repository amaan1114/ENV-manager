"use client";

import { useEffect, useRef, useState } from "react";

// Sample values only. The stored form mimics the real "key.iv.tag.data" format.
const rows = [
  [
    "DATABASE_URL",
    "postgres://shop:sample-pass@db:5432/shop",
    "kT9mQvX2pLw8Rz4Nf1cHd7.9fQ2aX0cVbN3.r7BwK1sYp.Zp4nHq8LmTe2Uj6OxVb8nQm2wEr5tYu7iOp1aSd3fGh6jKl9zXc4vBn0mQw",
  ],
  [
    "STRIPE_KEY",
    "sk_test_sample_4eC39HqLyjWD",
    "Hc3vB8nMq5XzL0sPd2RfY6.Lp8wE4rT1yUi.mN5bV7cXq.Ga9sDf3GhJk5Lz1XcVb8nQm2wEr5tYu7iOp1aSd3fGh6jKl9zXc4vBn0mQw",
  ],
  [
    "SMTP_PASSWORD",
    "sample-mail-password",
    "Wq7eR2tY9uIo4pAs6dFg1h.Zx3cVb6nM0qw.Jk8lQ2wEr.Ty5uIo9pAs1dFg4HjVb8nQm2wEr5tYu7iOp1aSd3fGh6jKl9zXc4vBn0mQw",
  ],
  [
    "JWT_SECRET",
    "sample-signing-secret",
    "Bn4mK7jH1gF5dS9aP3oI8u.Qa2zWs5xEd8c.Vf3rTg6yH.Mj9uIk2oLp5qAz8WsVb8nQm2wEr5tYu7iOp1aSd3fGh6jKl9zXc4vBn0mQw",
  ],
];

function Lines({ column }: { column: 1 | 2 }) {
  return rows.map((row) => (
    <code key={row[0]}>
      <b>{row[0]}</b>={column === 2 ? row[2]!.repeat(3) : row[1]}
    </code>
  ));
}

export function SeamDemo() {
  const [cut, setCut] = useState(100);
  const frame = useRef(0);

  // Sweeps the seam to the middle once, so visitors see it move.
  useEffect(() => {
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let start = 0;
    const step = (time: number) => {
      start ||= time + (instant ? 0 : 700);
      const t = instant ? 1 : Math.min(Math.max((time - start) / 1600, 0), 1);
      setCut(100 - 50 * (1 - (1 - t) ** 3));
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  return (
    <figure className="seam" style={{ "--cut": `${cut}%` } as object}>
      <figcaption>
        <span>Your .env</span>
        <span>What Keynest stores</span>
      </figcaption>
      <div className="seam-stage">
        <div className="stored">
          <Lines column={2} />
        </div>
        <div className="plain">
          <Lines column={1} />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(cut)}
          aria-label="Compare your .env with what Keynest stores"
          onChange={(event) => {
            cancelAnimationFrame(frame.current);
            setCut(Number(event.target.value));
          }}
        />
      </div>
      <p className="muted">Drag to compare. Sample values.</p>
    </figure>
  );
}
