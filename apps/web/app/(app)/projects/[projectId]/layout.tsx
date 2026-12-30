"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ProjectTabs } from "../../../../components/layout/ProjectTabs";
import { EmptyState } from "../../../../components/ui/EmptyState";
import { useWorkspace } from "../../../../lib/workspace";

export default function ProjectLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { projectId } = useParams<{ projectId: string }>();
  const { projects } = useWorkspace();

  if (!projects.some((project) => project.id === projectId)) {
    return (
      <EmptyState
        title="Project not found"
        message="It may have been deleted, or belong to another account."
      >
        <Link className="button" href="/projects">
          Back to projects
        </Link>
      </EmptyState>
    );
  }
  return (
    <>
      <ProjectTabs projectId={projectId} />
      {children}
    </>
  );
}
