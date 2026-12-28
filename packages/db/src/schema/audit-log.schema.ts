import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

// No foreign keys on purpose: a log entry must survive, with its ids intact,
// after the user, identity or resource it refers to is deleted.
export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id"),
  identityId: uuid("identity_id"),
  action: text("action").notNull(),
  resourceId: uuid("resource_id"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
