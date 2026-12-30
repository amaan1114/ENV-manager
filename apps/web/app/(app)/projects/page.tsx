"use client";

import Link from "next/link";
import { useState } from "react";
import { deleteProject, renameProject } from "../../../api/project.service";
import type { Project } from "../../../api/types";
import { NewProjectDialog } from "../../../components/features/NewProjectDialog";
import { ConfirmDialog } from "../../../components/ui/ConfirmDialog";
import { EmptyState } from "../../../components/ui/EmptyState";
import { NameDialog } from "../../../components/ui/NameDialog";
import { PageHeader } from "../../../components/ui/PageHeader";
import { formatDate } from "../../../lib/format";
import { useWorkspace } from "../../../lib/workspace";

export default function ProjectsPage() {
  const { projects, environments, machines, reload } = useWorkspace();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Project>();
  const [deleting, setDeleting] = useState<Project>();

  // The API already returns newest first.
  const shown = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );
  if (sort === "name") shown.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "oldest") shown.reverse();

  return (
    <>
      <PageHeader
        title="Projects"
        description="Each project has its own environments."
      >
        <button className="button primary" onClick={() => setCreating(true)}>
          New project
        </button>
      </PageHeader>

      {projects.length > 0 && (
        <div className="toolbar">
          <input
            type="search"
            placeholder="Search projects"
            aria-label="Search projects"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            aria-label="Sort projects"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name</option>
          </select>
        </div>
      )}

      {shown.length === 0 ? (
        <EmptyState
          title={projects.length ? "No matches" : "No projects yet"}
          message={
            projects.length
              ? "Try a different search."
              : "Create your first project to get started."
          }
        />
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Environments</th>
              <th>Machines</th>
              <th>Created</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {shown.map((project) => (
              <tr key={project.id}>
                <td data-label="Name">
                  <Link href={`/projects/${project.id}`} className="strong">
                    {project.name}
                  </Link>
                </td>
                <td data-label="Environments">
                  {
                    environments.filter((e) => e.projectId === project.id)
                      .length
                  }
                </td>
                <td data-label="Machines">
                  {machines.filter((m) => m.projectId === project.id).length}
                </td>
                <td data-label="Created">{formatDate(project.createdAt)}</td>
                <td className="actions">
                  <button
                    className="button small"
                    onClick={() => setEditing(project)}
                  >
                    Rename
                  </button>
                  <button
                    className="button small danger"
                    onClick={() => setDeleting(project)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {creating && <NewProjectDialog onClose={() => setCreating(false)} />}
      {editing && (
        <NameDialog
          title="Rename project"
          label="Project name"
          submitLabel="Save"
          initialName={editing.name}
          onClose={() => setEditing(undefined)}
          onSubmit={async (name) => {
            await renameProject(editing.id, name);
            await reload();
            setEditing(undefined);
          }}
        />
      )}
      {deleting && (
        <ConfirmDialog
          title={`Delete ${deleting.name}?`}
          message="This permanently deletes its environments, secrets and machine identities."
          confirmLabel="Delete project"
          onClose={() => setDeleting(undefined)}
          onConfirm={async () => {
            await deleteProject(deleting.id);
            await reload();
          }}
        />
      )}
    </>
  );
}
