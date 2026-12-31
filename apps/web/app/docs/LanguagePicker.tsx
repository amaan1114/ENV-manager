import Link from "next/link";
import { details, names, slug } from "./languages";

// Square tiles for choosing which language's guide to read.
type Props = { selected?: string; large?: boolean };

// Inside the docs the page stays where it is. From elsewhere, pass nothing
// selected and the guide opens at the top.
export function LanguagePicker({ selected, large }: Props) {
  return (
    <nav className={large ? "tiles large" : "tiles"} aria-label="Language">
      {names.map((name) => (
        <Link
          key={name}
          href={name === "Node.js" ? "/docs" : `/docs/api?lang=${slug(name)}`}
          aria-current={name === selected ? "true" : undefined}
          scroll={selected ? false : undefined}
        >
          {large ? (
            <>
              <span className="ending" aria-hidden="true">
                {details[name]![0]}
              </span>
              <strong>{name}</strong>
              <code aria-hidden="true">{details[name]![1]}</code>
            </>
          ) : (
            name
          )}
        </Link>
      ))}
    </nav>
  );
}
