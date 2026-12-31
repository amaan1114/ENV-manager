"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { logoutUrl } from "../../api/auth.service";
import { useWorkspace } from "../../lib/workspace";
import { Icon, type IconName } from "../ui/Icon";

type Item = { href: string; label: string; icon: IconName; exact?: boolean };

const mainItems: Item[] = [
  { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/projects", label: "Projects", icon: "projects", exact: true },
  { href: "/settings", label: "Settings", icon: "settings" },
  { href: "/docs", label: "SDK docs", icon: "docs" },
  { href: "/feedback", label: "Feedback", icon: "feedback" },
];

function Nav({ items }: { items: Item[] }) {
  const pathname = usePathname();

  return (
    <ul>
      {items.map(({ href, label, icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <li key={href}>
            <Link href={href} aria-current={active ? "page" : undefined}>
              <Icon name={icon} />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function Sidebar() {
  const { user, projects } = useWorkspace();
  const { projectId } = useParams<{ projectId?: string }>();

  return (
    <>
      <Link href="/dashboard" className="brand">
        <Image src="/keynest-logo.png" alt="" width={28} height={28} />
        Keynest
      </Link>

      <nav aria-label="Main">
        <Nav items={mainItems} />
      </nav>
      {projects.length > 0 && (
        <nav aria-label="Your projects">
          <p className="nav-title">Your projects</p>
          <ul>
            {projects.map((project) => (
              <li key={project.id}>
                <Link
                  href={`/projects/${project.id}`}
                  aria-current={project.id === projectId ? "page" : undefined}
                >
                  <span className="truncate">{project.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <details className="user-menu">
        <summary>
          <span className="avatar">{user.email.charAt(0).toUpperCase()}</span>
          <span className="truncate">{user.email}</span>
        </summary>
        <div>
          <Link href="/settings">Account settings</Link>
          <form method="post" action={logoutUrl}>
            <button>Sign out</button>
          </form>
        </div>
      </details>
    </>
  );
}
