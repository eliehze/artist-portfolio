import { db } from "@/db";
import { sql } from "drizzle-orm";
import { Suspense } from "react";

async function DatabaseTest() {
  const result = await db.execute(
    sql`SELECT current_database() AS database`
  );

  return (
    <div>
      <p>Database connected successfully!</p>

      <pre>{JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}

export default function DatabaseTestPage() {
  return (
    <main>
      <h1>Database Connection Test</h1>

      <Suspense fallback={<p>Connecting to database...</p>}>
        <DatabaseTest />
      </Suspense>
    </main>
  );
}