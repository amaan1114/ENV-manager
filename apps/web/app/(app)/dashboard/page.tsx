"use client";

import Link from "next/link";
import { useState } from "react";
import { ActivityList } from "../../../components/features/ActivityList";
import { NewProjectDialog } from "../../../components/features/NewProjectDialog";
import { EnvironmentList } from "../../../components/features/EnvironmentList";
import { EmptyState } from "../../../components/ui/EmptyState";
import { PageHeader } from "../../../components/ui/PageHeader";
import { Counts } from "../../../components/ui/Counts";
import { buildActivity } from "../../../lib/activity";
import { formatDate, plural } from "../../../lib/format";
import { useWorkspace } from "../../../lib/workspace";

export default function DashboardPage() {
  const { user, projects, environments, secrets, machines } = useWorkspace();
  const [creating, setCreating] = useState(false);
  const activity = buildActivity(projects, environments, secrets, machines);

  return (
    <>
      <PageHeader title="Dashboard" description="Your workspace at a glance.">
        <button className="button primary" onClick={() => setCreating(true)}>
          New project
        </button>
      </PageHeader>

      <Counts
        items={[
          { one: "project", value: projects.length, href: "/projects" },
          { one: "environment", value: environments.length },
          { one: "secret", value: secrets.length },
          { one: "machine identity", value: machines.length },
        ]}
      />

      {environments.length === 0 ? (
        <EmptyState
          title="Nothing here yet"
          message="Create a project, add an environment and its secrets, then connect a machine identity."
        >
          <Link className="button" href="/docs">
            Read the documentation
          </Link>
        </EmptyState>
      ) : (
        <EnvironmentList
          environments={environments}
          secrets={secrets}
          machines={machines}
          projectName={(id) => projects.find((p) => p.id === id)?.name}
        />
      )}

      <div className="columns">
        <section>
          <h2>Recent projects</h2>
          {projects.length === 0 ? (
            <EmptyState
              title="No projects yet"
              message="Create a project to start storing secrets."
            />
          ) : (
            <ul className="list">
              {projects.slice(0, 5).map((project) => (
                <li key={project.id}>
                  <Link href={`/projects/${project.id}`}>
                    <strong>{project.name}</strong>
                    <span className="muted">
                      {plural(
                        environments.filter((e) => e.projectId === project.id)
                          .length,
                        "environment",
                      )}
                      {" · "}
                      {formatDate(project.createdAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section>
          <h2>Recently created</h2>
          {activity.length === 0 ? (
            <EmptyState title="Nothing yet" message="New items appear here." />
          ) : (
            <ActivityList events={activity.slice(0, 6)} actor={user.email} />
          )}
        </section>
      </div>
      {creating && <NewProjectDialog onClose={() => setCreating(false)} />}
    </>
  );
}
