import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url:
      process.env.DATABASE_URL ||
      "mysql://USER:PASSWORD@127.0.0.1:3306/pdv-starter-kit-2026",
  },
});
