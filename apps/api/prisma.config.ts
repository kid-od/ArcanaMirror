import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "prisma/config";

const envFile = [
  resolve(process.cwd(), "apps/api/.env"),
  resolve(process.cwd(), ".env"),
].find((candidate) => existsSync(candidate));

if (envFile) {
  process.loadEnvFile(envFile);
}

const datasourceUrl =
  process.env.DATABASE_URL?.trim() ||
  "postgresql://placeholder:placeholder@localhost:5432/placeholder";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: datasourceUrl,
  },
});
