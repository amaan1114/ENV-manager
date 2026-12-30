"use client";

import { useEffect, useState } from "react";

type Props = { sections: { id: string; title: string }[] };

// "On this page" links. The section being read is highlighted.
export function DocsNav({ sections }: Props) {
  const [active, setActive] = useState(sections[0]!.id);

  useEffect(() => {
    function update() {
      const atEnd =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const passed = sections.filter(
        ({ id }) =>
          document.getElementById(id)!.getBoundingClientRect().top < 160,
      );
      const current = atEnd ? sections.at(-1) : passed.at(-1);
      setActive((current ?? sections[0]!).id);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);

  return (
    <nav className="docs-nav" aria-label="On this page">
      <p>On this page</p>
      {sections.map(({ id, title }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === active ? "location" : undefined}
        >
          {title}
        </a>
      ))}
    </nav>
  );
}
