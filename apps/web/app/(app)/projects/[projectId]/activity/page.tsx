"use client";

import { useParams } from "next/navigation";
import { ActivityList } from "../../../../../components/features/ActivityList";
import { EmptyState } from "../../../../../components/ui/EmptyState";
import { PageHeader } from "../../../../../components/ui/PageHeader";
import { buildActivity } from "../../../../../lib/activity";
import { useWorkspace } from "../../../../../lib/workspace";

export default function ActivityPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const { user, projects, environments, secrets, machines } = useWorkspace();
  const events = buildActivity(
    projects,
    environments,
    secrets,
    machines,
  ).filter((event) => event.projectId === projectId);

  return (
    <>
      <PageHeader
        title="Activity Logs"
        description="What was added to this project."
      />
      <p className="banner">
        Keynest doesn&apos;t record an audit log yet. This list shows when items
        that still exist were created. Edits and deletions are not shown.
      </p>
      {events.length === 0 ? (
        <EmptyState title="No activity" message="New items appear here." />
      ) : (
        <ActivityList events={events} actor={user.email} />
      )}
    </>
  );
}
