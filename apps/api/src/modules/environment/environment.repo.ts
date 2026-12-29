import {
  and,
  db,
  desc,
  environments,
  eq,
  projects,
  publicKeys,
} from "@repo/db";

const columns = {
  id: environments.id,
  projectId: environments.projectId,
  name: environments.name,
  createdAt: environments.createdAt,
};

// A transaction, so we never save an environment without its public key.
export function insertEnvironment(
  projectId: string,
  name: string,
  publicKey: string,
) {
  return db.transaction(async (tx) => {
    const [environment] = await tx
      .insert(environments)
      .values({ projectId, name })
      .returning();
    await tx
      .insert(publicKeys)
      .values({ environmentId: environment!.id, publicKey });
    return environment;
  });
}

// Joining projects lets us return only this user's environments.
export function selectEnvironments(userId: string) {
  return db
    .select(columns)
    .from(environments)
    .innerJoin(projects, eq(environments.projectId, projects.id))
    .where(eq(projects.userId, userId))
    .orderBy(desc(environments.createdAt));
}

export async function selectEnvironment(userId: string, id: string) {
  const [environment] = await db
    .select(columns)
    .from(environments)
    .innerJoin(projects, eq(environments.projectId, projects.id))
    .where(and(eq(environments.id, id), eq(projects.userId, userId)));
  return environment;
}

export async function updateEnvironmentName(id: string, name: string) {
  const [environment] = await db
    .update(environments)
    .set({ name })
    .where(eq(environments.id, id))
    .returning();
  return environment;
}

export async function deleteEnvironmentRow(id: string) {
  await db.delete(environments).where(eq(environments.id, id));
}
