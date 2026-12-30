import Link from "next/link";

type Count = { one: string; value: number; href?: string };

export function Counts({ items }: { items: Count[] }) {
  return (
    <ul className="counts">
      {items.map(({ one, value, href }) => {
        const content = (
          <>
            <strong>{value}</strong>
            {value === 1 ? one : one.replace(/y$/, "ie") + "s"}
          </>
        );
        return (
          <li key={one}>
            {href ? <Link href={href}>{content}</Link> : content}
          </li>
        );
      })}
    </ul>
  );
}
