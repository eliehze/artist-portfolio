import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres"; //Imports the PostgreSQL driver.

const client = postgres(process.env.DATABASE_URL!); //Configures the connection to your PostgreSQL database.

export const db = drizzle(client); //Creates the Drizzle ORM instance that you will use throughout your application.
                                    //so we can write later : await db.select().from(artworks);