/**
 * Seeds the database ONCE. Safe to run on every deploy (`--if-empty`).
 * Runs automatically when the app starts (see scripts/db-setup.ts).
 */
import { config } from "dotenv";
config({ path: ".env.local" });
config();

import { eq, sql } from "drizzle-orm";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { getDb, schema } from "../lib/db";

type Seed = {
  jobs: (typeof schema.jobs.$inferInsert & { postedAt: string })[];
  candidates: (typeof schema.candidates.$inferInsert & { createdAt: string })[];
  applications: (typeof schema.applications.$inferInsert & { appliedAt: string })[];
};

async function main() {
  const db = getDb();
  const onlyIfEmpty = process.argv.includes("--if-empty");
  const [seeded] = await db.select().from(schema.meta).where(eq(schema.meta.key, "seeded"));
  if (seeded && onlyIfEmpty) {
    console.log("✓ Database already seeded, skipping");
    return;
  }
  if (seeded && process.env.CONFIRM_WIPE !== "yes") {
    console.error(
      "\n✋ Refusing to seed: this database already has data, and seeding DELETES ALL OF IT.\n" +
        "   Your laptop and your live site share this database, so this would wipe your live app too.\n" +
        "   If you really want to start over: CONFIRM_WIPE=yes npm run db:reset\n"
    );
    process.exit(1);
  }

  const data = JSON.parse(readFileSync(join(process.cwd(), "seed/data.json"), "utf8")) as Seed;
  await db.transaction(async (tx) => {
    await tx.delete(schema.applications);
    await tx.delete(schema.candidates);
    await tx.delete(schema.jobs);
    await tx.insert(schema.jobs).values(data.jobs.map((j) => ({ ...j, postedAt: new Date(j.postedAt) })));
    await tx.insert(schema.candidates).values(data.candidates.map((c) => ({ ...c, createdAt: new Date(c.createdAt) })));
    await tx.insert(schema.applications).values(data.applications.map((a) => ({ ...a, appliedAt: new Date(a.appliedAt) })));
    for (const t of ["jobs", "candidates", "applications"]) {
      await tx.execute(sql.raw(`select setval(pg_get_serial_sequence('${t}', 'id'), coalesce((select max(id) from ${t}), 1))`));
    }
    await tx
      .insert(schema.meta)
      .values({ key: "seeded", value: new Date().toISOString() })
      .onConflictDoUpdate({ target: schema.meta.key, set: { value: new Date().toISOString() } });
  });
  console.log(`✓ Seeded ${data.jobs.length} jobs, ${data.candidates.length} candidates, ${data.applications.length} applications`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("✗ Seeding failed:", err);
    process.exit(1);
  });
