import { AppShell } from "../../components/layout/AppShell";
import { WorkspaceProvider } from "../../lib/workspace";

export default function SignedInLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <WorkspaceProvider>
      <AppShell>{children}</AppShell>
    </WorkspaceProvider>
  );
}
