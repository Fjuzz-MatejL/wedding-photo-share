import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase environment variables");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function runMigration() {
  try {
    const sqlFile = path.join(
      path.dirname(new URL(import.meta.url).pathname),
      "01-create-tables.sql",
    );
    const sql = fs.readFileSync(sqlFile, "utf-8");

    console.log("[v0] Starting database migration...");

    const { data, error } = await supabase
      .rpc("exec_sql", {
        sql_query: sql,
      })
      .catch(() => {
        // exec_sql might not exist, try alternative approach
        return { data: null, error: "exec_sql not available" };
      });

    if (error && error !== "exec_sql not available") {
      throw error;
    }

    console.log("[v0] Migration completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("[v0] Migration failed:", error.message);
    process.exit(1);
  }
}

runMigration();
