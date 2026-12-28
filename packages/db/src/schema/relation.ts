import { relations } from "drizzle-orm";
import { auditLogs } from "./audit-log.schema.js";
import { environments } from "./environment.schema.js";
import { machineIdentityPermissions } from "./machine-identity-permission.schema.js";
import { machineIdentities } from "./machine-identity.schema.js";
import { projects } from "./project.schema.js";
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
    permissions: many(machineIdentityPermissions),
  }),
);

export const secretsRelations = relations(secrets, ({ one }) => ({
  environment: one(environments, {
    fields: [secrets.environmentId],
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
    permissions: many(machineIdentityPermissions),
    auditLogs: many(auditLogs),
  }),
);

export const machineIdentityPermissionsRelations = relations(
  machineIdentityPermissions,
  ({ one }) => ({
    identity: one(machineIdentities, {
      fields: [machineIdentityPermissions.identityId],
      references: [machineIdentities.id],
    }),
    environment: one(environments, {
      fields: [machineIdentityPermissions.environmentId],
      references: [environments.id],
    }),
  }),
);

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  user: one(users, { fields: [auditLogs.userId], references: [users.id] }),
  identity: one(machineIdentities, {
    fields: [auditLogs.identityId],
    references: [machineIdentities.id],
  }),
}));
