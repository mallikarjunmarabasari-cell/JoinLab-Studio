import { executeQuery, getDatabase } from "./pglite.js";

function extractRootPlan(result) {
  const row = result?.rows?.[0];

  if (!row) {
    throw new Error("PostgreSQL returned no query plan.");
  }

  const rawValue =
    row["QUERY PLAN"] ?? row["query plan"] ?? Object.values(row)[0];

  if (rawValue === undefined || rawValue === null) {
    throw new Error("The query plan result is empty.");
  }

  const document =
    typeof rawValue === "string" ? JSON.parse(rawValue) : rawValue;

  const envelope = Array.isArray(document) ? document[0] : document;

  const plan = envelope?.Plan;

  if (!plan || typeof plan !== "object" || !plan["Node Type"]) {
    throw new Error("Invalid PostgreSQL execution plan format.");
  }

  return {
    plan,
    raw: document,
  };
}

/**
 * Generate an estimated PostgreSQL execution plan.
 * Does not execute the underlying query.
 */
export async function explainQuery(userId, sql) {
  if (typeof sql !== "string" || !sql.trim()) {
    throw new Error("Enter a SQL query to explain.");
  }

  const result = await executeQuery(
    userId,
    `EXPLAIN (FORMAT JSON, ANALYZE FALSE, COSTS TRUE)\n${sql.trim()}`,
  );

  return extractRootPlan(result);
}

const ANALYSIS_ROLLBACK_SIGNAL = new Error("ROLLBACK_AFTER_QUERY_ANALYSIS");

/**
 * Executes EXPLAIN ANALYZE against a disposable PGlite clone.
 * The user's persistent database is never used for execution.
 */
export async function analyzeQuery(userId, sql) {
  if (typeof sql !== "string" || !sql.trim()) {
    throw new Error("Enter a SQL query to analyze.");
  }

  const sourceDatabase = await getDatabase(userId);

  // Create an isolated snapshot of the user's database.
  const analysisDatabase = await sourceDatabase.clone();

  let result = null;

  try {
    try {
      await analysisDatabase.transaction(async (tx) => {
        // Reject ordinary database modifications.
        await tx.query("SET TRANSACTION READ ONLY");

        result = await tx.query(`
          EXPLAIN (
            ANALYZE TRUE,
            FORMAT JSON,
            TIMING TRUE,
            SUMMARY TRUE
          )
          ${sql.trim()}
        `);

        // Force rollback even after a successful analysis.
        throw ANALYSIS_ROLLBACK_SIGNAL;
      });
    } catch (error) {
      if (error !== ANALYSIS_ROLLBACK_SIGNAL) {
        throw error;
      }
    }
  } finally {
    // Discard the isolated database.
    await analysisDatabase.close();
  }

  if (!result) {
    throw new Error("PostgreSQL returned no execution analysis.");
  }

  const parsed = extractRootPlan(result);

  const envelope = Array.isArray(parsed.raw) ? parsed.raw[0] : parsed.raw;

  return {
    ...parsed,
    summary: {
      planningTimeMs: envelope?.["Planning Time"] ?? null,
      executionTimeMs: envelope?.["Execution Time"] ?? null,
    },
  };
}
