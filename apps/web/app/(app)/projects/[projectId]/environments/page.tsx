"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import {
  createEnvironment,
  deleteEnvironment,
  renameEnvironment,
} from "../../../../../api/environment.service";
import type { Environment } from "../../../../../api/types";
import { PrivateKeyDialog } from "../../../../../components/features/PrivateKeyDialog";
import { ConfirmDialog } from "../../../../../components/ui/ConfirmDialog";
import { EmptyState } from "../../../../../components/ui/EmptyState";
import { NameDialog } from "../../../../../components/ui/NameDialog";
import { PageHeader } from "../../../../../components/ui/PageHeader";
import { formatDate } from "../../../../../lib/format";
import { useWorkspace } from "../../../../../lib/workspace";

const suggestions = ["development", "staging", "production"];

export default function EnvironmentsPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const workspace = useWorkspace();
  const { reload } = workspace;
  const environments = workspace.environments.filter(
    (e) => e.projectId === projectId,
  );
  const [creating, setCreating] = useState(false);
  const [newKey, setNewKey] = useState<{ name: string; privateKey: string }>();
  const [editing, setEditing] = useState<Environment>();
  const [deleting, setDeleting] = useState<Environment>();

  return (
    <>
      <PageHeader
        title="Environments"
        description="Each environment has its own secrets and encryption key."
      >
        <button className="button primary" onClick={() => setCreating(true)}>
          New environment
        </button>
      </PageHeader>

      {environments.length === 0 ? (
        <EmptyState
          title="No environments yet"
          message="Create development, staging, production or your own."
        />
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Secrets</th>
              <th>Machines</th>
              <th>Created</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {environments.map((environment) => (
              <tr key={environment.id}>
                <td data-label="Name">
                  <Link
                    className="strong"
                    href={`/projects/${projectId}/environments/${environment.id}`}
                  >
                    {environment.name}
                  </Link>
                </td>
                <td data-label="Secrets">
                  {
                    workspace.secrets.filter(
                      (s) => s.environmentId === environment.id,
                    ).length
                  }
                </td>
                <td data-label="Machines">
                  {
                    workspace.machines.filter(
                      (m) => m.environmentId === environment.id,
                    ).length
                  }
                </td>
                <td data-label="Created">
                  {formatDate(environment.createdAt)}
                </td>
                <td className="actions">
                  <button
                    className="button small"
                    onClick={() => setEditing(environment)}
                  >
                    Rename
                  </button>
                  <button
                    className="button small danger"
                    onClick={() => setDeleting(environment)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {creating && (
        <NameDialog
          title="New environment"
          label="Environment name"
          submitLabel="Create environment"
          suggestions={suggestions}
          onClose={() => setCreating(false)}
          onSubmit={async (name) => {
            const { privateKey } = await createEnvironment(projectId, name);
            // Show the key before anything else can fail.
            setNewKey({ name, privateKey });
            setCreating(false);
            await reload();
          }}
        />
      )}
      {newKey && (
        <PrivateKeyDialog
          environmentName={newKey.name}
          privateKey={newKey.privateKey}
          onClose={() => setNewKey(undefined)}
        />
      )}
      {editing && (
        <NameDialog
          title="Rename environment"
          label="Environment name"
          submitLabel="Save"
          initialName={editing.name}
          suggestions={suggestions}
          onClose={() => setEditing(undefined)}
          onSubmit={async (name) => {
            await renameEnvironment(editing.id, name);
            await reload();
            setEditing(undefined);
          }}
        />
      )}
      {deleting && (
        <ConfirmDialog
          title={`Delete ${deleting.name}?`}
          message="This permanently deletes its secrets and machine identities."
          confirmLabel="Delete environment"
          onClose={() => setDeleting(undefined)}
          onConfirm={async () => {
            await deleteEnvironment(deleting.id);
            await reload();
          }}
        />
      )}
    </>
  );
}
