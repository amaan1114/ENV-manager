import { request } from "./client";
import type { Project } from "./types";

export const listProjects = () => request<Project[]>({ url: "/projects" });

export const createProject = (name: string) =>
  request<Project>({ method: "post", url: "/projects", data: { name } });

export const renameProject = (id: string, name: string) =>
  request<Project>({ method: "patch", url: `/projects/${id}`, data: { name } });

export const deleteProject = (id: string) =>
  request<null>({ method: "delete", url: `/projects/${id}` });
