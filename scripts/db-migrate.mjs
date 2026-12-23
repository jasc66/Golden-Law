// Aplica las migraciones de db/migrations en orden. Uso: DATABASE_URL=... npm run db:migrate
import { readdir, readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Falta DATABASE_URL.");
  process.exit(1);
}
const sql = neon(url);
const dir = new URL("../db/migrations/", import.meta.url);
const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
for (const file of files) {
  const text = await readFile(new URL(file, dir), "utf8");
  const statements = text.split(/;\s*$/m).map((s) => s.replace(/^\s*--.*$/gm, "").trim()).filter(Boolean);
  for (const statement of statements) await sql.query(statement);
  console.log(`✓ ${file}`);
}
