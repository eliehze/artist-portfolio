import "dotenv/config";
import { defineConfig } from "drizzle-kit";

//This configuration tells Drizzle Kit where your schemas are located and which database to use.
export default defineConfig({
  schema: "./src/db/schema/*.ts",
  out: "./drizzle",
  dialect: "postgresql",

  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
