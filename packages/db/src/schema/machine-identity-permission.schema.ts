import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { environments } from "./environment.schema.js";
import { machineIdentities } from "./machine-identity.schema.js";

export const machineIdentityPermissions = pgTable(
  "machine_identity_permissions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    identityId: uuid("identity_id")
      .notNull()
      .references(() => machineIdentities.id, { onDelete: "cascade" }),
    environmentId: uuid("environment_id")
      .notNull()
      .references(() => environments.id, { onDelete: "cascade" }),
    permissions: text("permissions").array().notNull().default([]),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
);
