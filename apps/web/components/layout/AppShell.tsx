"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "../ui/Icon";
import { Sidebar } from "./Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Remembers which page the menu was opened on, so navigating closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;

  return (
    <div className="shell">
      <header className="topbar">
        <button
          className="button small"
          onClick={() => setOpenedOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="sidebar"
        >
          <Icon name="menu" /> Menu
        </button>
        <strong>Keynest</strong>
      </header>
      {open && <div className="backdrop" onClick={() => setOpenedOn(null)} />}
      <aside id="sidebar" className={open ? "sidebar open" : "sidebar"}>
        <Sidebar />
      </aside>
      <main>{children}</main>
    </div>
  );
}
