import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  // drizzle-kit can't follow ".js" imports in TS sources, so read the build.
  schema: "./dist/schema/*.schema.js",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL! },
});
