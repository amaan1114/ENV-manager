import { db, users } from "@repo/db";

export function findUserByKaelId(kaelId: string) {
  return db.query.users.findFirst({
    where: (user, { eq }) => eq(user.kaelId, kaelId),
  });
}

// Creates the user on first login, and keeps the email fresh after that.
export async function saveUser(kaelId: string, email: string) {
  await db
    .insert(users)
    .values({ kaelId, email })
    .onConflictDoUpdate({ target: users.kaelId, set: { email } });
}
