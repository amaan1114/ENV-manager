"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import {
  deleteSecret,
  getEncryptedSecret,
} from "../../../../../../api/secret.service";
import type { Secret } from "../../../../../../api/types";
import { AddSecretsDialog } from "../../../../../../components/features/AddSecretsDialog";
import { SecretDialog } from "../../../../../../components/features/SecretDialog";
import { ConfirmDialog } from "../../../../../../components/ui/ConfirmDialog";
import { CopyButton } from "../../../../../../components/ui/CopyButton";
import { EmptyState } from "../../../../../../components/ui/EmptyState";
import { PageHeader } from "../../../../../../components/ui/PageHeader";
import { formatDateTime } from "../../../../../../lib/format";
import { useWorkspace } from "../../../../../../lib/workspace";

export default function SecretsPage() {
  const { projectId, environmentId } = useParams<{
    projectId: string;
    environmentId: string;
  }>();
  const workspace = useWorkspace();
  const environment = workspace.environments.find(
    (e) => e.id === environmentId && e.projectId === projectId,
  );
  const secrets = workspace.secrets.filter(
    (s) => s.environmentId === environmentId,
  );
  const [search, setSearch] = useState("");
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Secret>();
  const [deleting, setDeleting] = useState<Secret>();

  if (!environment) {
    return (
      <EmptyState
        title="Environment not found"
        message="It may have been deleted."
      >
        <Link className="button" href={`/projects/${projectId}/environments`}>
          Back to environments
        </Link>
      </EmptyState>
    );
  }

  const shown = secrets.filter((s) =>
    s.key.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <PageHeader
        title={`${environment.name} secrets`}
        description="Values are encrypted in your browser. Only your private key can read them."
      >
        <button className="button primary" onClick={() => setAdding(true)}>
          Add secrets
        </button>
      </PageHeader>

      {secrets.length > 0 && (
        <div className="toolbar">
          <input
            type="search"
            placeholder="Search by key"
            aria-label="Search secrets by key"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      )}

      {shown.length === 0 ? (
        <EmptyState
          title={secrets.length ? "No matches" : "No secrets yet"}
          message={
            secrets.length
              ? "Try a different search."
              : "Add them one by one, or paste your whole .env file."
          }
        />
      ) : (
        <table>
          <thead>
            <tr>
              <th>Key</th>
              <th>Value</th>
              <th>Created</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {shown.map((secret) => (
              <tr key={secret.id}>
                <td data-label="Key">
                  <code className="key">{secret.key}</code>
                </td>
                <td data-label="Value">
                  <span className="muted" aria-label="Hidden value">
                    ••••••••••••
                  </span>
                </td>
                <td data-label="Created">{formatDateTime(secret.createdAt)}</td>
                <td className="actions">
                  <CopyButton text={secret.key} label="Key" />
                  <CopyButton
                    label="Encrypted"
                    text={async () =>
                      (await getEncryptedSecret(secret.id)).encryptedValue
                    }
                  />
                  <button
                    className="button small"
                    onClick={() => setEditing(secret)}
                  >
                    Edit
                  </button>
                  <button
                    className="button small danger"
                    onClick={() => setDeleting(secret)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {adding && (
        <AddSecretsDialog
          environmentId={environmentId}
          onClose={() => setAdding(false)}
        />
      )}
      {editing && (
        <SecretDialog secret={editing} onClose={() => setEditing(undefined)} />
      )}
      {deleting && (
        <ConfirmDialog
          title={`Delete ${deleting.key}?`}
          message="Applications will no longer receive this secret."
          confirmLabel="Delete secret"
          onClose={() => setDeleting(undefined)}
          onConfirm={async () => {
            await deleteSecret(deleting.id);
            await workspace.reload();
          }}
        />
      )}
    </>
  );
}
