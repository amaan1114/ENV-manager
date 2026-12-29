import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { environments } from "./environment.schema.js";

export const publicKeys = pgTable("public_keys", {
  id: uuid("id").primaryKey().defaultRandom(),
  environmentId: uuid("environment_id")
    .notNull()
    .references(() => environments.id, { onDelete: "cascade" }),
  publicKey: text("public_key").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
