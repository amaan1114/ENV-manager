import process from "node:process";
import { getAccessToken } from "./auth.js";
import { decryptSecrets } from "./decrypt.js";
import { getSecrets } from "./secrets.js";

type LoadEnvOptions = {
  clientId: string;
  clientSecret: string;
  privateKey: string;
  apiUrl?: string;
};

// Loads your secrets into process.env. Existing variables are overwritten.
export async function loadEnv(options: LoadEnvOptions) {
  for (const name of ["clientId", "clientSecret", "privateKey"] as const) {
    if (!options[name]) {
      throw new Error(`loadEnv: ${name} is missing. Is your .env loaded?`);
    }
  }

  const {
    clientId,
    clientSecret,
    privateKey,
    apiUrl = "http://localhost:4000",
  } = options;
  const baseUrl = apiUrl.replace(/\/+$/, "");

  const token = await getAccessToken(baseUrl, clientId, clientSecret);
  const secrets = await getSecrets(baseUrl, token);
  // Some hosting dashboards store the key on one line with "\n" in it.
  const key = privateKey.replaceAll("\\n", "\n");
  Object.assign(process.env, decryptSecrets(key, secrets));
}
