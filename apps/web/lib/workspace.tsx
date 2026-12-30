"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { getCurrentUser } from "../api/auth.service";
import { listEnvironments } from "../api/environment.service";
import { listMachines } from "../api/machine.service";
import { listProjects } from "../api/project.service";
import { listSecrets } from "../api/secret.service";
import type { Environment, Machine, Project, Secret, User } from "../api/types";

type Data = {
  user: User;
  projects: Project[];
  environments: Environment[];
  secrets: Secret[];
  machines: Machine[];
};

// The backend's list endpoints return everything the user owns, so we load it
// once and each page filters what it needs. Call reload() after any change.
async function loadData(): Promise<Data> {
  // Checked first, so a signed-out visitor makes only one request.
  const user = await getCurrentUser();
  const [projects, environments, secrets, machines] = await Promise.all([
    listProjects(),
    listEnvironments(),
    listSecrets(),
    listMachines(),
  ]);
  return { user, projects, environments, secrets, machines };
}

const WorkspaceContext = createContext<
  (Data & { reload: () => Promise<void> }) | null
>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<Data>();
  const [error, setError] = useState("");

  const reload = useCallback(
    () =>
      loadData().then(
        (next) => {
          setData(next);
          setError("");
        },
        (reason: Error) => setError(reason.message),
      ),
    [],
  );

  useEffect(() => {
    void reload();
  }, [reload]);

  if (!data) {
    return (
      <div className="splash">
        {error ? (
          <>
            <p role="alert">{error}</p>
            <button className="button" onClick={() => void reload()}>
              Try again
            </button>
          </>
        ) : (
          <div className="spinner" role="status" aria-label="Loading" />
        )}
      </div>
    );
  }

  return (
    <WorkspaceContext.Provider value={{ ...data, reload }}>
      {error && (
        <p className="banner danger" role="alert">
          Could not refresh: {error}
        </p>
      )}
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const workspace = useContext(WorkspaceContext);
  if (!workspace) throw new Error("useWorkspace needs a WorkspaceProvider");
  return workspace;
}
