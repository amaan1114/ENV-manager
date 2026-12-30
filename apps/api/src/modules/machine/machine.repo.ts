import {
  and,
  db,
  desc,
  environments,
  eq,
  machineIdentities,
  projects,
} from "@repo/db";

// Every column except the secret hash, which never leaves the server.
const publicColumns = {
  id: machineIdentities.id,
  projectId: machineIdentities.projectId,
  environmentId: machineIdentities.environmentId,
  name: machineIdentities.name,
  clientId: machineIdentities.clientId,
  createdAt: machineIdentities.createdAt,
};

// Finds an environment only if it is in one of this user's projects.
export async function selectUserEnvironment(userId: string, id: string) {
  const [environment] = await db
    .select({ id: environments.id, projectId: environments.projectId })
    .from(environments)
    .innerJoin(projects, eq(environments.projectId, projects.id))
    .where(and(eq(environments.id, id), eq(projects.userId, userId)));
  return environment;
}

export async function insertMachine(
  values: typeof machineIdentities.$inferInsert,
) {
  const [machine] = await db
    .insert(machineIdentities)
    .values(values)
    .returning(publicColumns);
  return machine;
}

export function selectMachines(userId: string) {
  return db
    .select(publicColumns)
    .from(machineIdentities)
    .innerJoin(projects, eq(machineIdentities.projectId, projects.id))
    .where(eq(projects.userId, userId))
    .orderBy(desc(machineIdentities.createdAt));
}

export async function selectMachine(userId: string, id: string) {
  const [machine] = await db
    .select(publicColumns)
    .from(machineIdentities)
    .innerJoin(projects, eq(machineIdentities.projectId, projects.id))
    .where(and(eq(machineIdentities.id, id), eq(projects.userId, userId)));
  return machine;
}

export async function deleteMachineRow(id: string) {
  await db.delete(machineIdentities).where(eq(machineIdentities.id, id));
}

export async function selectMachineByClientId(clientId: string) {
  const [machine] = await db
    .select({
      id: machineIdentities.id,
      environmentId: machineIdentities.environmentId,
      clientSecretHash: machineIdentities.clientSecretHash,
    })
    .from(machineIdentities)
    .where(eq(machineIdentities.clientId, clientId));
  return machine;
}
