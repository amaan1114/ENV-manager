import { relations } from "drizzle-orm";
import { auditLogs } from "./audit-log.schema.js";
import { environments } from "./environment.schema.js";
import { machineIdentities } from "./machine-identity.schema.js";
import { projects } from "./project.schema.js";
import { publicKeys } from "./public-key.schema.js";
import { secrets } from "./secret.schema.js";
import { users } from "./user.schema.js";

export const usersRelations = relations(users, ({ many }) => ({
  projects: many(projects),
  auditLogs: many(auditLogs),
}));

export const projectsRelations = relations(projects, ({ one, many }) => ({
  user: one(users, { fields: [projects.userId], references: [users.id] }),
  environments: many(environments),
  machineIdentities: many(machineIdentities),
}));

export const environmentsRelations = relations(
  environments,
  ({ one, many }) => ({
    project: one(projects, {
      fields: [environments.projectId],
      references: [projects.id],
    }),
    secrets: many(secrets),
    publicKeys: many(publicKeys),
    machineIdentities: many(machineIdentities),
  }),
);

export const secretsRelations = relations(secrets, ({ one }) => ({
  environment: one(environments, {
    fields: [secrets.environmentId],
    references: [environments.id],
  }),
}));

export const publicKeysRelations = relations(publicKeys, ({ one }) => ({
  environment: one(environments, {
    fields: [publicKeys.environmentId],
    references: [environments.id],
  }),
}));

export const machineIdentitiesRelations = relations(
  machineIdentities,
  ({ one, many }) => ({
    project: one(projects, {
      fields: [machineIdentities.projectId],
      references: [projects.id],
    }),
    environment: one(environments, {
      fields: [machineIdentities.environmentId],
      references: [environments.id],
    }),
    auditLogs: many(auditLogs),
  }),
);

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  user: one(users, { fields: [auditLogs.userId], references: [users.id] }),
  identity: one(machineIdentities, {
    fields: [auditLogs.identityId],
    references: [machineIdentities.id],
  }),
}));
