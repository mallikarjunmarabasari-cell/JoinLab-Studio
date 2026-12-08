import { executeQuery } from "./pglite.js";

function extractRootPlan(result) {
  const row = result?.rows?.[0];

  if (!row) {
    throw new Error("PostgreSQL returned no query plan.");
  }

  const rawValue =
    row["QUERY PLAN"] ??
    row["query plan"] ??
    Object.values(row)[0];

  if (rawValue === undefined || rawValue === null) {
    throw new Error("The query plan result is empty.");
  }

  const document =
    typeof rawValue === "string"
      ? JSON.parse(rawValue)
      : rawValue;

  const envelope = Array.isArray(document)
    ? document[0]
    : document;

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
    `EXPLAIN (FORMAT JSON, ANALYZE FALSE, COSTS TRUE)\n${sql.trim()}`
  );

  return extractRootPlan(result);
}