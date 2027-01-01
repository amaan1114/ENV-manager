import { encryptValue } from "../lib/encryption";
import { request } from "./client";
import type { Secret } from "./types";

export const listSecrets = () => request<Secret[]>({ url: "/secrets" });

export const getEncryptedSecret = (id: string) =>
  request<Secret & { encryptedValue: string }>({ url: `/secrets/${id}` });

// Values are encrypted before they leave the browser.
export async function createSecret(
  environmentId: string,
  publicKey: string,
  key: string,
  value: string,
) {
  const encryptedValue = await encryptValue(publicKey, value);
  return request<Secret>({
    method: "post",
    url: "/secrets",
    data: { environmentId, key, encryptedValue },
  });
}

export async function updateSecret(
  id: string,
  publicKey: string,
  value: string,
) {
  const encryptedValue = await encryptValue(publicKey, value);
  return request<Secret>({
    method: "patch",
    url: `/secrets/${id}`,
    data: { encryptedValue },
  });
}

export const deleteSecret = (id: string) =>
  request<null>({ method: "delete", url: `/secrets/${id}` });
