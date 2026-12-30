// Decorative boxes that drift over the hero grid.
const cards = [
  ["DATABASE_URL", "••••••••••"],
  ["PRIVATE_KEY", "shown once"],
  ["api-server", "machine identity"],
  ["AES-256-GCM", "per value"],
];

export function FloatingBoxes() {
  return (
    <div className="floating" aria-hidden="true">
      {cards.map(([title, note]) => (
        <div key={title} className="float-card">
          <code>{title}</code>
          <span>{note}</span>
        </div>
      ))}
      {Array.from({ length: 5 }, (_, index) => (
        <i key={index} className="cell" />
      ))}
    </div>
  );
}
