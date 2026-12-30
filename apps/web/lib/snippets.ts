export const exampleCode = `import { loadEnv } from "@ghost1411/keynest";
import dotenv from "dotenv";
dotenv.config();

await loadEnv({
  clientId: process.env.KEYNEST_CLIENT_ID,
  clientSecret: process.env.KEYNEST_CLIENT_SECRET,
  privateKey: process.env.PRIVATE_KEY,
});

// Import code that reads your secrets only after loadEnv has finished.
await import("./server.js");`;
