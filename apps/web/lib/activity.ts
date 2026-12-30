import type { Environment, Machine, Project, Secret } from "../api/types";

export type ActivityEvent = {
  id: string;
  action: string;
  resource: string;
  projectId: string;
  createdAt: string;
};

// The backend doesn't record activity yet. What we can show truthfully is when
// each resource that still exists was created.
export function buildActivity(
  projects: Project[],
  environments: Environment[],
  secrets: Secret[],
  machines: Machine[],
): ActivityEvent[] {
  const projectOf = new Map(environments.map((e) => [e.id, e.projectId]));
  const event = (
    action: string,
    item: { id: string; createdAt: string },
    resource: string,
    projectId: string,
  ) => ({
    id: item.id,
    action,
    resource,
    projectId,
    createdAt: item.createdAt,
  });

  return [
    ...projects.map((p) => event("Created project", p, p.name, p.id)),
    ...environments.map((e) =>
      event("Created environment", e, e.name, e.projectId),
    ),
    ...secrets.map((s) =>
      event("Added secret", s, s.key, projectOf.get(s.environmentId) ?? ""),
    ),
    ...machines.map((m) =>
      event("Created machine identity", m, m.name, m.projectId),
    ),
  ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
