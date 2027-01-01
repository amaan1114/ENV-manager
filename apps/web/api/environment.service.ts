import { createKeyPair } from "../lib/encryption";
import { request } from "./client";
import type { Environment } from "./types";

export const listEnvironments = () =>
  request<Environment[]>({ url: "/environments" });

// The key pair is made here in the browser. Only the public key is sent.
export async function createEnvironment(projectId: string, name: string) {
  const { publicKey, privateKey } = await createKeyPair();
  const environment = await request<Environment>({
    method: "post",
    url: "/environments",
    data: { projectId, name, publicKey },
  });
  return { ...environment, privateKey };
}

export async function getPublicKey(environmentId: string) {
  const { publicKey } = await request<{ publicKey: string }>({
    url: `/environments/${environmentId}/public-key`,
  });
  return publicKey;
}

export const renameEnvironment = (id: string, name: string) =>
  request<Environment>({
    method: "patch",
    url: `/environments/${id}`,
    data: { name },
  });

export const deleteEnvironment = (id: string) =>
  request<null>({ method: "delete", url: `/environments/${id}` });
