import { requestData } from "./request.js";

// Fetches the secrets of the machine's environment as { KEY: encryptedValue }.
export function getSecrets(token: string) {
  return requestData<Record<string, string>>(
    "/secrets/machine",
    { headers: { Authorization: `Bearer ${token}` } },
    "Could not get secrets",
  );
}
