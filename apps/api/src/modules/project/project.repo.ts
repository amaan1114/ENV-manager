import { and, db, desc, eq, projects } from "@repo/db";

// Matches a project only if it belongs to this user.
const ownedBy = (userId: string, id: string) =>
  and(eq(projects.id, id), eq(projects.userId, userId));

export async function insertProject(userId: string, name: string) {
  const [project] = await db
    .insert(projects)
    .values({ userId, name })
    .returning();
  return project;
}

export function selectProjects(userId: string) {
  return db
    .select()
    .from(projects)
    .where(eq(projects.userId, userId))
    .orderBy(desc(projects.createdAt));
}

export async function selectProject(userId: string, id: string) {
  const [project] = await db
    .select()
    .from(projects)
    .where(ownedBy(userId, id));
  return project;
}

export async function updateProjectName(
  userId: string,
  id: string,
  name: string,
) {
  const [project] = await db
    .update(projects)
    .set({ name })
    .where(ownedBy(userId, id))
    .returning();
  return project;
}

export async function deleteProjectRow(userId: string, id: string) {
  const [project] = await db
    .delete(projects)
    .where(ownedBy(userId, id))
    .returning();
  return project;
}
