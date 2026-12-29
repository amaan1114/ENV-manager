import {
  deleteProjectRow,
  insertProject,
  selectProject,
  selectProjects,
  updateProjectName,
} from "./project.repo.js";

export function createProject(userId: string, name: string) {
  return insertProject(userId, name);
}

export function listProjects(userId: string) {
  return selectProjects(userId);
}

export function findProject(userId: string, id: string) {
  return selectProject(userId, id);
}

export function renameProject(userId: string, id: string, name: string) {
  return updateProjectName(userId, id, name);
}

export function removeProject(userId: string, id: string) {
  return deleteProjectRow(userId, id);
}
