import {
  and,
  db,
  desc,
  environments,
  eq,
  projects,
  publicKeys,
  secrets,
} from "@repo/db";

// The encrypted value is left out, so it's only returned where we ask for it.
const columns = {
  id: secrets.id,
  environmentId: secrets.environmentId,
  key: secrets.key,
  createdAt: secrets.createdAt,
};

// Finds the public key only if the environment belongs to this user.
export async function selectPublicKey(userId: string, environmentId: string) {
  const [row] = await db
    .select({ publicKey: publicKeys.publicKey })
    .from(publicKeys)
    .innerJoin(environments, eq(publicKeys.environmentId, environments.id))
    .innerJoin(projects, eq(environments.projectId, projects.id))
    .where(
      and(eq(environments.id, environmentId), eq(projects.userId, userId)),
    );
  return row?.publicKey;
}

export async function insertSecret(values: typeof secrets.$inferInsert) {
  const [secret] = await db.insert(secrets).values(values).returning(columns);
  return secret;
}

export function selectSecrets(userId: string) {
  return db
    .select(columns)
    .from(secrets)
    .innerJoin(environments, eq(secrets.environmentId, environments.id))
    .innerJoin(projects, eq(environments.projectId, projects.id))
    .where(eq(projects.userId, userId))
    .orderBy(desc(secrets.createdAt));
}

export async function selectSecret(userId: string, id: string) {
  const [secret] = await db
    .select({ ...columns, encryptedValue: secrets.encryptedValue })
    .from(secrets)
    .innerJoin(environments, eq(secrets.environmentId, environments.id))
    .innerJoin(projects, eq(environments.projectId, projects.id))
    .where(and(eq(secrets.id, id), eq(projects.userId, userId)));
  return secret;
}

export async function updateSecretValue(id: string, encryptedValue: string) {
  const [secret] = await db
    .update(secrets)
    .set({ encryptedValue })
    .where(eq(secrets.id, id))
    .returning(columns);
  return secret;
}

export async function deleteSecretRow(id: string) {
  await db.delete(secrets).where(eq(secrets.id, id));
}

export function selectEnvironmentSecrets(environmentId: string) {
  return db
    .select({ key: secrets.key, encryptedValue: secrets.encryptedValue })
    .from(secrets)
    .where(eq(secrets.environmentId, environmentId))
    .orderBy(secrets.createdAt);
}
