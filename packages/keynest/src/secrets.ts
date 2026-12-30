import { requestData } from "./request.js";

// Fetches the secrets of the machine's environment as { KEY: encryptedValue }.
export function getSecrets(apiUrl: string, token: string) {
  return requestData<Record<string, string>>(
    `${apiUrl}/secrets/machine`,
    { headers: { Authorization: `Bearer ${token}` } },
    "Could not get secrets",
  );
}
