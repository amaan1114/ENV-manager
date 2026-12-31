import type { Metadata } from "next";
import { AppShell } from "../../components/layout/AppShell";
import { WorkspaceProvider } from "../../lib/workspace";

// Signed-in pages stay out of search results.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function SignedInLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <WorkspaceProvider>
      <AppShell>{children}</AppShell>
    </WorkspaceProvider>
  );
}
