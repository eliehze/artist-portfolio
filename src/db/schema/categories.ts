import { pgTable, serial, varchar } from "drizzle-orm/pg-core";
// categories table created in typescript 
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", {
    length: 100,
  }).notNull(),

  slug: varchar("slug", {
    length: 100,
  })
    .notNull()
    .unique(),
});
