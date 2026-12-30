"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { revokeMachine } from "../../../../../api/machine.service";
import type { Machine } from "../../../../../api/types";
import { CredentialsDialog } from "../../../../../components/features/CredentialsDialog";
import {
  MachineDialog,
  type Credentials,
} from "../../../../../components/features/MachineDialog";
import { ConfirmDialog } from "../../../../../components/ui/ConfirmDialog";
import { CopyButton } from "../../../../../components/ui/CopyButton";
import { EmptyState } from "../../../../../components/ui/EmptyState";
import { PageHeader } from "../../../../../components/ui/PageHeader";
import { formatDate } from "../../../../../lib/format";
import { useWorkspace } from "../../../../../lib/workspace";

export default function MachinesPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const workspace = useWorkspace();
  const environments = workspace.environments.filter(
    (e) => e.projectId === projectId,
  );
  const machines = workspace.machines.filter((m) => m.projectId === projectId);
  const [creating, setCreating] = useState(false);
  const [credentials, setCredentials] = useState<Credentials>();
  const [revoking, setRevoking] = useState<Machine>();

  return (
    <>
      <PageHeader
        title="Machine Identities"
        description="Credentials your servers and CI use to load secrets."
      >
        <button
          className="button primary"
          onClick={() => setCreating(true)}
          disabled={environments.length === 0}
        >
          New machine identity
        </button>
      </PageHeader>

      {machines.length === 0 ? (
        <EmptyState
          title="No machine identities"
          message={
            environments.length
              ? "Create one for each app or server that needs secrets."
              : "Create an environment first. Each identity belongs to one."
          }
        >
          {environments.length === 0 && (
            <Link
              className="button"
              href={`/projects/${projectId}/environments`}
            >
              Go to environments
            </Link>
          )}
        </EmptyState>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Client ID</th>
              <th>Environment</th>
              <th>Status</th>
              <th>Created</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {machines.map((machine) => (
              <tr key={machine.id}>
                <td data-label="Name" className="strong">
                  {machine.name}
                </td>
                <td data-label="Client ID">
                  <div className="inline">
                    <code title={machine.clientId}>
                      {machine.clientId.slice(0, 12)}…
                    </code>
                    <CopyButton text={machine.clientId} />
                  </div>
                </td>
                <td data-label="Environment">
                  {
                    environments.find((e) => e.id === machine.environmentId)
                      ?.name
                  }
                </td>
                <td data-label="Status">
                  <span className="status">Active</span>
                </td>
                <td data-label="Created">{formatDate(machine.createdAt)}</td>
                <td className="actions">
                  <button
                    className="button small danger"
                    onClick={() => setRevoking(machine)}
                  >
                    Revoke
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="muted footnote">
        Revoking an identity removes it from this list permanently.
      </p>

      {creating && (
        <MachineDialog
          environments={environments}
          onClose={() => setCreating(false)}
          onCreated={(created) => {
            setCredentials(created);
            setCreating(false);
          }}
        />
      )}
      {credentials && (
        <CredentialsDialog
          clientId={credentials.clientId}
          clientSecret={credentials.clientSecret}
          onClose={() => setCredentials(undefined)}
        />
      )}
      {revoking && (
        <ConfirmDialog
          title={`Revoke ${revoking.name}?`}
          message="It can no longer sign in. A token it already holds keeps working for up to 15 minutes."
          confirmLabel="Revoke identity"
          onClose={() => setRevoking(undefined)}
          onConfirm={async () => {
            await revokeMachine(revoking.id);
            await workspace.reload();
          }}
        />
      )}
    </>
  );
}
