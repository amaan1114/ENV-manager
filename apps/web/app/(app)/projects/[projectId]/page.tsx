"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { EnvironmentList } from "../../../../components/features/EnvironmentList";
import { EmptyState } from "../../../../components/ui/EmptyState";
import { PageHeader } from "../../../../components/ui/PageHeader";
import { Counts } from "../../../../components/ui/Counts";
import { formatDate } from "../../../../lib/format";
import { useWorkspace } from "../../../../lib/workspace";

export default function ProjectOverviewPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const workspace = useWorkspace();
  const project = workspace.projects.find((p) => p.id === projectId)!;
  const environments = workspace.environments.filter(
    (e) => e.projectId === projectId,
  );
  const machines = workspace.machines.filter((m) => m.projectId === projectId);
  const secrets = workspace.secrets.filter((s) =>
    environments.some((e) => e.id === s.environmentId),
  );
  const base = `/projects/${projectId}`;

  return (
    <>
      <PageHeader
        title={project.name}
        description={`Created ${formatDate(project.createdAt)} · ID ${project.id}`}
      />

      <Counts
        items={[
          {
            one: "environment",
            value: environments.length,
            href: `${base}/environments`,
          },
          {
            one: "secret",
            value: secrets.length,
          },
          {
            one: "machine identity",
            value: machines.length,
            href: `${base}/machines`,
          },
        ]}
      />

      {environments.length === 0 ? (
        <EmptyState
          title="No environments"
          message="Add one, such as development, to start storing secrets."
        >
          <Link className="button primary" href={`${base}/environments`}>
            Add environment
          </Link>
        </EmptyState>
      ) : (
        <EnvironmentList
          environments={environments}
          secrets={secrets}
          machines={machines}
        />
      )}
    </>
  );
}
