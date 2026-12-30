// An endless strip of sample keys beside their stored form.
const items = [
  ["DATABASE_URL", "kT9mQvX2pLw8"],
  ["STRIPE_KEY", "Hc3vB8nMq5Xz"],
  ["JWT_SECRET", "Bn4mK7jH1gF5"],
  ["SMTP_PASSWORD", "Wq7eR2tY9uIo"],
  ["REDIS_URL", "Lp8wE4rT1yUi"],
  ["S3_ACCESS_KEY", "Ga9sDf3GhJk5"],
];

function Row({ reverse = false }: { reverse?: boolean }) {
  // Listed twice so the loop has no visible seam.
  return (
    <ul className={reverse ? "reverse" : undefined}>
      {[...items, ...items].map(([key, stored], index) => (
        <li key={index}>
          <code>{key}</code>
          <code>{stored}…</code>
        </li>
      ))}
    </ul>
  );
}

export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <Row />
      <Row reverse />
    </div>
  );
}
