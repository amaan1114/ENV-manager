export const apiUrl =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export const exampleCode = `import { loadEnv } from "@devclub/keynest";
import dotenv from "dotenv";
dotenv.config();

await loadEnv({
  apiUrl: "${apiUrl}",
  clientId: process.env.KEYNEST_CLIENT_ID,
  clientSecret: process.env.KEYNEST_CLIENT_SECRET,
  privateKey: process.env.PRIVATE_KEY,
});

// Import code that reads your secrets only after loadEnv has finished.
await import("./server.js");`;
