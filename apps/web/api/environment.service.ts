import { request } from "./client";
import type { Environment } from "./types";

export const listEnvironments = () =>
  request<Environment[]>({ url: "/environments" });

// The private key is only ever returned by this call.
export const createEnvironment = (projectId: string, name: string) =>
  request<Environment & { privateKey: string }>({
    method: "post",
    url: "/environments",
    data: { projectId, name },
  });

export const renameEnvironment = (id: string, name: string) =>
  request<Environment>({
    method: "patch",
    url: `/environments/${id}`,
    data: { name },
  });

export const deleteEnvironment = (id: string) =>
  request<null>({ method: "delete", url: `/environments/${id}` });
