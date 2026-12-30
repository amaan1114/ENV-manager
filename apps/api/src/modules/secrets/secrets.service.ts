import { encryptValue } from "../../utils/encryption.js";
import {
  deleteSecretRow,
  insertSecret,
  selectEnvironmentSecrets,
  selectPublicKey,
  selectSecret,
  selectSecrets,
  updateSecretValue,
} from "./secrets.repo.js";

export async function createSecret(
  userId: string,
  environmentId: string,
  key: string,
  value: string,
) {
  const publicKey = await selectPublicKey(userId, environmentId);
  if (!publicKey) return undefined;

  const encryptedValue = encryptValue(publicKey, value);
  return insertSecret({ environmentId, key, encryptedValue });
}

export function listSecrets(userId: string) {
  return selectSecrets(userId);
}

export function findSecret(userId: string, id: string) {
  return selectSecret(userId, id);
}

// The old value is simply overwritten.
export async function changeSecret(userId: string, id: string, value: string) {
  const secret = await selectSecret(userId, id);
  if (!secret) return undefined;

  const publicKey = await selectPublicKey(userId, secret.environmentId);
  if (!publicKey) return undefined;

  return updateSecretValue(secret.id, encryptValue(publicKey, value));
}

export async function removeSecret(userId: string, id: string) {
  const secret = await selectSecret(userId, id);
  if (secret) await deleteSecretRow(secret.id);
  return secret;
}

// Returns { KEY: encryptedValue }. If a key is repeated, the newest one wins.
export async function getMachineSecrets(environmentId: string) {
  const rows = await selectEnvironmentSecrets(environmentId);
  return Object.fromEntries(rows.map((row) => [row.key, row.encryptedValue]));
}
