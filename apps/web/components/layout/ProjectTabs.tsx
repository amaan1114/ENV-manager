"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function ProjectTabs({ projectId }: { projectId: string }) {
  const pathname = usePathname();
  const base = `/projects/${projectId}`;
  const tabs = [
    { href: base, label: "Overview" },
    { href: `${base}/environments`, label: "Environments" },
    { href: `${base}/machines`, label: "Machine identities" },
    { href: `${base}/activity`, label: "Activity" },
  ];

  return (
    <nav className="tabs" aria-label="Project">
      {tabs.map(({ href, label }) => {
        const active =
          href === base ? pathname === base : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
