"use client";

import { logoutUrl } from "../../../api/auth.service";
import { CopyButton } from "../../../components/ui/CopyButton";
import { PageHeader } from "../../../components/ui/PageHeader";
import { formatDate } from "../../../lib/format";
import { useWorkspace } from "../../../lib/workspace";

export default function SettingsPage() {
  const { user } = useWorkspace();

  return (
    <>
      <PageHeader title="Settings" description="Your account." />
      <section className="panel">
        <h2>Profile</h2>
        <dl>
          <dt>Email</dt>
          <dd>{user.email}</dd>
          <dt>User ID</dt>
          <dd className="inline">
            <code>{user.id}</code>
            <CopyButton text={user.id} />
          </dd>
          <dt>Member since</dt>
          <dd>{formatDate(user.createdAt)}</dd>
        </dl>
        <p className="muted">
          Your email and password are managed by Kael, your sign-in provider.
        </p>
      </section>
      <section className="panel">
        <h2>Session</h2>
        <p className="muted">Sessions last one hour.</p>
        <form method="post" action={logoutUrl}>
          <button className="button">Sign out</button>
        </form>
      </section>
    </>
  );
}
