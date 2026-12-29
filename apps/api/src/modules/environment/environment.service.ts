import { createKeyPair } from "../../utils/encryption.js";
import { findProject } from "../project/project.service.js";
import {
  deleteEnvironmentRow,
  insertEnvironment,
  selectEnvironment,
  selectEnvironments,
  updateEnvironmentName,
} from "./environment.repo.js";

export async function createEnvironment(
  userId: string,
  projectId: string,
  name: string,
) {
  const project = await findProject(userId, projectId);
  if (!project) return undefined;

  const { publicKey, privateKey } = await createKeyPair();
  const environment = await insertEnvironment(project.id, name, publicKey);

  // The only time the private key is returned. We never store it.
  return { ...environment, privateKey };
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
