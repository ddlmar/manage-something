import { db } from "db";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const files = readdirSync(resolve("./src/db/migrations")).sort();

console.log("🚀 Running migrations...", files);

for (const file of files) {
  const sql = readFileSync(resolve("./src/db/migrations", file), "utf8");
  db.run(sql);
  console.log(`✅ ${file} applied.`);
}

console.log("✨ Database ready!");
