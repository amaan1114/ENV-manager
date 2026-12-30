"use client";

import { useState } from "react";
import { createMachine } from "../../api/machine.service";
import type { Environment } from "../../api/types";
import { useAction } from "../../lib/useAction";
import { useWorkspace } from "../../lib/workspace";
import { Dialog } from "../ui/Dialog";

export type Credentials = { clientId: string; clientSecret: string };

type Props = {
  environments: Environment[];
  onCreated: (credentials: Credentials) => void;
  onClose: () => void;
};

export function MachineDialog({ environments, onCreated, onClose }: Props) {
  const { reload } = useWorkspace();
  const [name, setName] = useState("");
  const [environmentId, setEnvironmentId] = useState(environments[0]?.id ?? "");
  const { pending, error, run } = useAction();

  return (
    <Dialog title="New machine identity" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void run(async () => {
            const machine = await createMachine(environmentId, name.trim());
            onCreated(machine);
            await reload();
          });
        }}
      >
        <label>
          Name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="production-server"
            maxLength={64}
            autoFocus
            required
          />
        </label>
        <label>
          Environment
          <select
            value={environmentId}
            onChange={(event) => setEnvironmentId(event.target.value)}
          >
            {environments.map((environment) => (
              <option key={environment.id} value={environment.id}>
                {environment.name}
              </option>
            ))}
          </select>
        </label>
        {error && <p className="error">{error}</p>}
        <footer>
          <button type="button" className="button" onClick={onClose}>
            Cancel
          </button>
          <button className="button primary" disabled={pending || !name.trim()}>
            {pending ? "Creating…" : "Create identity"}
          </button>
        </footer>
      </form>
    </Dialog>
  );
}
