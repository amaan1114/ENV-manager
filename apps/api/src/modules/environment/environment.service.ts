import { findProject } from "../project/project.service.js";
import {
  deleteEnvironmentRow,
  insertEnvironment,
  selectEnvironment,
  selectEnvironments,
  selectPublicKey,
  updateEnvironmentName,
} from "./environment.repo.js";

export async function createEnvironment(
  userId: string,
  projectId: string,
  name: string,
  publicKey: string,
) {
  const project = await findProject(userId, projectId);
  if (!project) return undefined;

  return insertEnvironment(project.id, name, publicKey);
}

export function findPublicKey(userId: string, environmentId: string) {
  return selectPublicKey(userId, environmentId);
}

export function listEnvironments(userId: string) {
  return selectEnvironments(userId);
}

export function findEnvironment(userId: string, id: string) {
  return selectEnvironment(userId, id);
}

export async function renameEnvironment(
  userId: string,
  id: string,
  name: string,
) {
  const environment = await findEnvironment(userId, id);
  return environment ? updateEnvironmentName(environment.id, name) : undefined;
}

export async function removeEnvironment(userId: string, id: string) {
  const environment = await findEnvironment(userId, id);
  if (environment) await deleteEnvironmentRow(environment.id);
  return environment;
}
