import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import * as schema from "./schema/index.js";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");

export const db: NodePgDatabase<typeof schema> = drizzle(url, { schema });
export * from "./schema/index.js";
export { and, desc, eq } from "drizzle-orm";
