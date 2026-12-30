import { request } from "./client";
import type { Secret } from "./types";

export const listSecrets = () => request<Secret[]>({ url: "/secrets" });

export const getEncryptedSecret = (id: string) =>
  request<Secret & { encryptedValue: string }>({ url: `/secrets/${id}` });

export const createSecret = (
  environmentId: string,
  key: string,
  value: string,
) =>
  request<Secret>({
    method: "post",
    url: "/secrets",
    data: { environmentId, key, value },
  });

export const updateSecret = (id: string, value: string) =>
  request<Secret>({ method: "patch", url: `/secrets/${id}`, data: { value } });

export const deleteSecret = (id: string) =>
  request<null>({ method: "delete", url: `/secrets/${id}` });
