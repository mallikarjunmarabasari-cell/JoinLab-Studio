const DOCS_BASE = "https://www.postgresql.org/docs/18/";

export const POSTGRESQL_DOCS_VERSION = "18";

const doc = (title, path) => ({
  title,
  url: `${DOCS_BASE}${path}`,
});

const docsByTopic = {
  "data-types-overview": [doc("PostgreSQL Data Types", "datatype.html")],

  "character-data-types": [doc("Character Types", "datatype-character.html")],

  "numeric-data-types": [doc("Numeric Types", "datatype-numeric.html")],

  "date-data-types": [doc("Date/Time Types", "datatype-datetime.html")],

  "null-values": [
    doc("Data Types", "datatype.html"),
    doc("Constraints", "ddl-constraints.html"),
  ],

  "constraints-overview": [
    doc("Constraints", "ddl-constraints.html"),
    doc("CREATE TABLE", "sql-createtable.html"),
  ],

  "not-null-constraint": [doc("Constraints", "ddl-constraints.html")],

  "unique-constraint": [doc("Unique Constraints", "ddl-constraints.html")],

  "check-constraint": [doc("Check Constraints", "ddl-constraints.html")],

  "primary-key": [doc("Primary Keys", "ddl-constraints.html")],

  "candidate-and-alternate-keys": [doc("Constraints", "ddl-constraints.html")],

  "foreign-key": [doc("Foreign Keys", "ddl-constraints.html")],

  "referential-integrity": [
    doc("Foreign Keys and Referential Integrity", "ddl-constraints.html"),
  ],

  "composite-keys": [
    doc("Constraints", "ddl-constraints.html"),
    doc("CREATE TABLE", "sql-createtable.html"),
  ],

  "primary-key-vs-unique": [
    doc("Primary Keys and Unique Constraints", "ddl-constraints.html"),
  ],

  "sql-sublanguages-overview": [
    doc("PostgreSQL SQL Commands", "sql-commands.html"),
    doc("SQL Standard Feature Support", "features-sql-standard.html"),
  ],

  dql: [
    doc("SELECT Command", "sql-select.html"),
    doc("Queries", "queries.html"),
  ],

  ddl: [
    doc("Data Definition", "ddl.html"),
    doc("CREATE TABLE", "sql-createtable.html"),
    doc("ALTER TABLE", "sql-altertable.html"),
    doc("TRUNCATE", "sql-truncate.html"),
    doc("DROP TABLE", "sql-droptable.html"),
  ],

  dml: [
    doc("INSERT", "sql-insert.html"),
    doc("UPDATE", "sql-update.html"),
    doc("DELETE", "sql-delete.html"),
  ],

  tcl: [
    doc("BEGIN", "sql-begin.html"),
    doc("COMMIT", "sql-commit.html"),
    doc("ROLLBACK", "sql-rollback.html"),
    doc("SAVEPOINT", "sql-savepoint.html"),
  ],

  dcl: [doc("GRANT", "sql-grant.html"), doc("REVOKE", "sql-revoke.html")],
    'sql-query-structure': [
    doc('SELECT Command', 'sql-select.html'),
    doc('Queries', 'queries.html'),
  ],
  'select-and-from': [
    doc('SELECT Command', 'sql-select.html'),
    doc('Table Expressions', 'queries-table-expressions.html'),
  ],
  projection: [
    doc('Select Lists', 'queries-select-lists.html'),
  ],
  'select-all-columns': [
    doc('Select Lists', 'queries-select-lists.html'),
  ],
  'select-specific-columns': [
    doc('Select Lists', 'queries-select-lists.html'),
  ],
  distinct: [
    doc('DISTINCT', 'queries-select-lists.html'),
  ],
  expressions: [
    doc('Value Expressions', 'sql-expressions.html'),
  ],
  'column-aliases': [
    doc('Column Labels', 'queries-select-lists.html'),
  ],
  selection: [
    doc('Table Expressions', 'queries-table-expressions.html'),
  ],
  'where-clause': [
    doc('WHERE Clause', 'queries-table-expressions.html'),
  ],
  'comparison-conditions': [
    doc('Comparison Functions and Operators', 'functions-comparison.html'),
  ],
  'order-by': [
    doc('Sorting Rows (ORDER BY)', 'queries-order.html'),
  ],
  'limit-and-offset': [
    doc('LIMIT and OFFSET', 'queries-limit.html'),
  ],
    'operators-overview': [
    doc('Functions and Operators', 'functions.html'),
  ],
  'arithmetic-operators': [
    doc('Mathematical Functions and Operators', 'functions-math.html'),
  ],
  'comparison-operators': [
    doc('Comparison Functions and Operators', 'functions-comparison.html'),
  ],
  'logical-operators': [
    doc('Logical Operators', 'functions-logical.html'),
  ],
  'and-operator': [
    doc('Logical Operators', 'functions-logical.html'),
  ],
  'or-operator': [
    doc('Logical Operators', 'functions-logical.html'),
  ],
  'not-operator': [
    doc('Logical Operators', 'functions-logical.html'),
  ],
  'in-operator': [
    doc('Comparison Functions and Operators', 'functions-comparison.html'),
  ],
  'not-in-operator': [
    doc('Comparison Functions and Operators', 'functions-comparison.html'),
  ],
  'between-operator': [
    doc('Comparison Functions and Operators', 'functions-comparison.html'),
  ],
  'not-between-operator': [
    doc('Comparison Functions and Operators', 'functions-comparison.html'),
  ],
  'like-operator': [
    doc('Pattern Matching', 'functions-matching.html'),
  ],
  'pattern-matching': [
    doc('Pattern Matching', 'functions-matching.html'),
  ],
  'is-null': [
    doc('Comparison Functions and Operators', 'functions-comparison.html'),
  ],
  'is-not-null': [
    doc('Comparison Functions and Operators', 'functions-comparison.html'),
  ],
  union: [
    doc('Combining Queries', 'queries-union.html'),
  ],
  'union-all': [
    doc('Combining Queries', 'queries-union.html'),
  ],
  intersect: [
    doc('Combining Queries', 'queries-union.html'),
  ],
  except: [
    doc('Combining Queries', 'queries-union.html'),
  ],
    'functions-overview': [
    doc('Functions and Operators', 'functions.html'),
  ],
  'single-row-functions': [
    doc('Functions and Operators', 'functions.html'),
  ],
  'multi-row-functions': [
    doc('Aggregate Functions', 'functions-aggregate.html'),
  ],
  'aggregate-functions': [
    doc('Aggregate Functions', 'functions-aggregate.html'),
    doc('Aggregate Tutorial', 'tutorial-agg.html'),
  ],
  'count-function': [
    doc('Aggregate Functions', 'functions-aggregate.html'),
  ],
  'sum-function': [
    doc('Aggregate Functions', 'functions-aggregate.html'),
  ],
  'avg-function': [
    doc('Aggregate Functions', 'functions-aggregate.html'),
  ],
  'min-function': [
    doc('Aggregate Functions', 'functions-aggregate.html'),
  ],
  'max-function': [
    doc('Aggregate Functions', 'functions-aggregate.html'),
  ],
  'group-by': [
    doc('GROUP BY and Table Expressions', 'queries-table-expressions.html'),
    doc('Aggregate Tutorial', 'tutorial-agg.html'),
  ],
  'having-clause': [
    doc('HAVING Clause', 'queries-table-expressions.html'),
    doc('Aggregate Tutorial', 'tutorial-agg.html'),
  ],
  'where-vs-having': [
    doc('SELECT and HAVING', 'sql-select.html'),
    doc('Aggregate Tutorial', 'tutorial-agg.html'),
  ],
  'string-functions': [
    doc('String Functions and Operators', 'functions-string.html'),
  ],
  'upper-lower-initcap': [
    doc('String Functions and Operators', 'functions-string.html'),
  ],
  'substr-function': [
    doc('String Functions and Operators', 'functions-string.html'),
  ],
  'concat-function': [
    doc('String Functions and Operators', 'functions-string.html'),
  ],
  'length-function': [
    doc('String Functions and Operators', 'functions-string.html'),
  ],
  'replace-function': [
    doc('String Functions and Operators', 'functions-string.html'),
  ],
  'numeric-functions': [
    doc('Mathematical Functions and Operators', 'functions-math.html'),
  ],
  'mod-function': [
    doc('Mathematical Functions and Operators', 'functions-math.html'),
  ],
  'date-time-functions': [
    doc('Date and Time Functions', 'functions-datetime.html'),
  ],
  'extract-function': [
    doc('EXTRACT Function', 'functions-datetime.html'),
  ],
  'to-char-function': [
    doc('Data Type Formatting Functions', 'functions-formatting.html'),
  ],
  'null-functions': [
    doc('Conditional Expressions', 'functions-conditional.html'),
  ],
  'nvl-and-coalesce': [
    doc('COALESCE and NULLIF', 'functions-conditional.html'),
  ],
  'sysdate-and-current-date': [
    doc('Current Date and Time', 'functions-datetime.html'),
  ],
  'dual-table': [
    doc('SELECT Command', 'sql-select.html'),
  ],
    'subquery-introduction': [
    doc('Subquery Expressions', 'functions-subquery.html'),
    doc('Scalar Subqueries', 'sql-expressions.html'),
  ],
  'subquery-execution': [
    doc('Value Expressions and Scalar Subqueries', 'sql-expressions.html'),
  ],
  'single-row-subqueries': [
    doc('Scalar Subqueries', 'sql-expressions.html'),
  ],
  'multiple-row-subqueries': [
    doc('Subquery Expressions', 'functions-subquery.html'),
  ],
  'nested-subqueries': [
    doc('Subquery Expressions', 'functions-subquery.html'),
    doc('Value Expressions', 'sql-expressions.html'),
  ],
  'any-and-all': [
    doc('ANY and ALL Subquery Expressions', 'functions-subquery.html'),
  ],
  'subquery-max-min': [
    doc('Aggregate Functions', 'functions-aggregate.html'),
    doc('Subquery Expressions', 'functions-subquery.html'),
  ],
  'nth-highest-lowest': [
    doc('Aggregate Functions', 'functions-aggregate.html'),
    doc('Sorting Rows', 'queries-order.html'),
    doc('LIMIT and OFFSET', 'queries-limit.html'),
  ],
  'correlated-subqueries': [
    doc('Correlated Subquery Expressions', 'functions-subquery.html'),
    doc('Scalar Subqueries', 'sql-expressions.html'),
  ],
  'exists-and-not-exists': [
    doc('EXISTS and NOT EXISTS', 'functions-subquery.html'),
  ],
    'joins-overview': [
    doc('Joins Between Tables', 'tutorial-join.html'),
    doc('Table Expressions', 'queries-table-expressions.html'),
  ],
  'cartesian-product': [
    doc('Joined Tables and Cartesian Products', 'queries-table-expressions.html'),
  ],
  'cross-join': [
    doc('CROSS JOIN', 'queries-table-expressions.html'),
  ],
  'inner-join': [
    doc('INNER JOIN', 'queries-table-expressions.html'),
    doc('Joins Between Tables', 'tutorial-join.html'),
  ],
  'join-condition': [
    doc('ON and USING Join Conditions', 'queries-table-expressions.html'),
  ],
  'joining-two-tables': [
    doc('Joins Between Tables', 'tutorial-join.html'),
  ],
  'joining-three-or-more-tables': [
    doc('Joined Tables', 'queries-table-expressions.html'),
  ],
  'outer-joins': [
    doc('Outer Joins', 'queries-table-expressions.html'),
  ],
  'left-join': [
    doc('LEFT OUTER JOIN', 'queries-table-expressions.html'),
  ],
  'right-join': [
    doc('RIGHT OUTER JOIN', 'queries-table-expressions.html'),
  ],
  'full-join': [
    doc('FULL OUTER JOIN', 'queries-table-expressions.html'),
  ],
  'self-join': [
    doc('Table and Column Aliases', 'queries-table-expressions.html'),
    doc('Joins Between Tables', 'tutorial-join.html'),
  ],
    pseudocolumns: [
    doc('PostgreSQL System Columns', 'ddl-system-columns.html'),
  ],
  rowid: [
    doc('PostgreSQL System Columns and ctid', 'ddl-system-columns.html'),
  ],
  rownum: [
    doc('PostgreSQL System Columns', 'ddl-system-columns.html'),
    doc('LIMIT and OFFSET', 'queries-limit.html'),
  ],
  'row-number-function': [
    doc('Window Functions', 'functions-window.html'),
  ],
  normalization: [
    doc('Constraints and Keys', 'ddl-constraints.html'),
    doc('CREATE TABLE', 'sql-createtable.html'),
  ],
  'functional-dependency': [
    doc('Constraints and Keys', 'ddl-constraints.html'),
  ],
  'first-normal-form': [
    doc('CREATE TABLE', 'sql-createtable.html'),
  ],
  'second-normal-form': [
    doc('Constraints and Keys', 'ddl-constraints.html'),
  ],
  'partial-dependency': [
    doc('Constraints and Keys', 'ddl-constraints.html'),
  ],
  'third-normal-form': [
    doc('Constraints and Keys', 'ddl-constraints.html'),
  ],
  'transitive-dependency': [
    doc('Constraints and Keys', 'ddl-constraints.html'),
  ],
  bcnf: [
    doc('Constraints and Keys', 'ddl-constraints.html'),
  ],
  'fourth-and-fifth-normal-forms': [
    doc('Constraints and Keys', 'ddl-constraints.html'),
  ],
  'common-table-expressions': [
    doc('WITH Queries (CTEs)', 'queries-with.html'),
  ],
  'recursive-ctes': [
    doc('Recursive Queries', 'queries-with.html'),
  ],
  'window-functions': [
    doc('Window Functions', 'functions-window.html'),
  ],
  'explain-query-plan': [
    doc('Using EXPLAIN', 'using-explain.html'),
    doc('EXPLAIN Command', 'sql-explain.html'),
  ],
    'create-statement': [
    doc('SQL Commands', 'sql-commands.html'),
    doc('CREATE TABLE', 'sql-createtable.html'),
  ],
  'create-table': [
    doc('CREATE TABLE', 'sql-createtable.html'),
  ],
  'create-table-as-select': [
    doc('CREATE TABLE AS', 'sql-createtableas.html'),
  ],
  'alter-table': [
    doc('ALTER TABLE', 'sql-altertable.html'),
  ],
  'add-column': [
    doc('ALTER TABLE ADD COLUMN', 'sql-altertable.html'),
  ],
  'rename-column': [
    doc('ALTER TABLE RENAME COLUMN', 'sql-altertable.html'),
  ],
  'drop-column': [
    doc('ALTER TABLE DROP COLUMN', 'sql-altertable.html'),
  ],
  'rename-table': [
    doc('ALTER TABLE RENAME', 'sql-altertable.html'),
  ],
  'truncate-table': [
    doc('TRUNCATE TABLE', 'sql-truncate.html'),
  ],
  'drop-table': [
    doc('DROP TABLE', 'sql-droptable.html'),
    doc('Dependency Tracking', 'ddl-depend.html'),
  ],
  'insert-statement': [
    doc('INSERT', 'sql-insert.html'),
    doc('Returning Data from Modified Rows', 'dml-returning.html'),
  ],
  'update-statement': [
    doc('UPDATE', 'sql-update.html'),
    doc('Returning Data from Modified Rows', 'dml-returning.html'),
  ],
  'delete-statement': [
    doc('DELETE', 'sql-delete.html'),
    doc('Returning Data from Modified Rows', 'dml-returning.html'),
  ],
  'delete-truncate-drop': [
    doc('DELETE', 'sql-delete.html'),
    doc('TRUNCATE', 'sql-truncate.html'),
    doc('DROP TABLE', 'sql-droptable.html'),
  ],
  transactions: [
    doc('Transactions', 'tutorial-transactions.html'),
    doc('BEGIN', 'sql-begin.html'),
  ],
  commit: [
    doc('COMMIT', 'sql-commit.html'),
  ],
  rollback: [
    doc('ROLLBACK', 'sql-rollback.html'),
  ],
  savepoint: [
    doc('SAVEPOINT', 'sql-savepoint.html'),
    doc('ROLLBACK TO SAVEPOINT', 'sql-rollback-to.html'),
    doc('RELEASE SAVEPOINT', 'sql-release-savepoint.html'),
  ],
  'grant-statement': [
    doc('GRANT', 'sql-grant.html'),
  ],
  'revoke-statement': [
    doc('REVOKE', 'sql-revoke.html'),
  ],
  views: [
    doc('CREATE VIEW', 'sql-createview.html'),
  ],
  'simple-and-complex-views': [
    doc('CREATE VIEW and Updatable Views', 'sql-createview.html'),
  ],
  indexes: [
    doc('Indexes', 'indexes.html'),
    doc('CREATE INDEX', 'sql-createindex.html'),
  ],
  'sqlplus-utilities': [
    doc('psql Interactive Terminal', 'app-psql.html'),
  ],
    'postgresql-overview': [
    doc('What Is PostgreSQL?', 'intro-whatis.html'),
    doc('PostgreSQL Documentation', 'index.html'),
  ],
  'postgresql-schemas': [
    doc('Schemas', 'ddl-schemas.html'),
    doc('CREATE SCHEMA', 'sql-createschema.html'),
  ],
  'postgresql-data-types': [
    doc('Data Types', 'datatype.html'),
  ],
  'postgresql-dates-and-intervals': [
    doc('Date/Time Types', 'datatype-datetime.html'),
    doc('Date/Time Functions and Operators', 'functions-datetime.html'),
  ],
  'identity-columns-and-sequences': [
    doc('Identity Columns', 'ddl-identity-columns.html'),
    doc('CREATE SEQUENCE', 'sql-createsequence.html'),
    doc('Sequence Manipulation Functions', 'functions-sequence.html'),
  ],
  'postgresql-arrays': [
    doc('Arrays', 'arrays.html'),
    doc('Array Functions and Operators', 'functions-array.html'),
  ],
  'json-and-jsonb': [
    doc('JSON Types', 'datatype-json.html'),
    doc('JSON Functions and Operators', 'functions-json.html'),
  ],
  'coalesce-function': [
    doc('Conditional Expressions and COALESCE', 'functions-conditional.html'),
  ],
  'insert-returning': [
    doc('Returning Data from Modified Rows', 'dml-returning.html'),
    doc('INSERT', 'sql-insert.html'),
  ],
  'on-conflict': [
    doc('INSERT and ON CONFLICT', 'sql-insert.html'),
  ],
  'copy-command': [
    doc('COPY', 'sql-copy.html'),
    doc('psql and Client-Side COPY', 'app-psql.html'),
  ],
  'plpgsql-functions': [
    doc('PL/pgSQL Overview', 'plpgsql-overview.html'),
    doc('PL/pgSQL Structure', 'plpgsql-structure.html'),
    doc('PL/pgSQL Control Structures', 'plpgsql-control-structures.html'),
  ],
  'postgresql-triggers': [
    doc('CREATE TRIGGER', 'sql-createtrigger.html'),
    doc('PL/pgSQL Trigger Functions', 'plpgsql-trigger.html'),
  ],
  'postgresql-roles': [
    doc('Database Roles', 'user-manag.html'),
    doc('Role Attributes', 'role-attributes.html'),
    doc('Role Membership', 'role-membership.html'),
    doc('CREATE ROLE', 'sql-createrole.html'),
    doc('GRANT', 'sql-grant.html'),
    doc('REVOKE', 'sql-revoke.html'),
    doc('Privileges', 'ddl-priv.html'),
  ],
};

const docsByChapter = {
  "introduction-to-sql": [
    doc("PostgreSQL Tutorial", "tutorial.html"),
    doc("The SQL Language", "sql.html"),
  ],

  "data-types-and-constraints": [
    doc("Data Types", "datatype.html"),
    doc("Constraints", "ddl-constraints.html"),
  ],

  "sql-sublanguages": [
    doc("SQL Commands", "sql-commands.html"),
    doc("Data Definition", "ddl.html"),
  ],

  "dql-and-query-fundamentals": [
    doc("Queries", "queries.html"),
    doc("SELECT Command", "sql-select.html"),
  ],

  "sql-operators": [
    doc("Functions and Operators", "functions.html"),
    doc("SQL Expressions", "sql-expressions.html"),
  ],

  "sql-functions-and-grouping": [
    doc("Functions and Operators", "functions.html"),
    doc("Aggregate Functions", "functions-aggregate.html"),
  ],

  subqueries: [
    doc("Subquery Expressions", "functions-subquery.html"),
    doc("SQL Queries", "queries.html"),
  ],

  "sql-joins": [
    doc("Queries and Table Expressions", "queries.html"),
    doc("SELECT Command", "sql-select.html"),
  ],

  "advanced-sql-and-database-concepts": [
    doc("Common Table Expressions", "queries-with.html"),
    doc("Window Functions", "functions-window.html"),
    doc("Indexes", "indexes.html"),
  ],

  "sql-command-details": [
    doc("SQL Commands", "sql-commands.html"),
    doc("Data Definition", "ddl.html"),
  ],

  "postgresql-essentials": [
    doc("PostgreSQL Data Types", "datatype.html"),
    doc("Functions and Operators", "functions.html"),
    doc("PL/pgSQL", "plpgsql.html"),
  ],
};

export function getPostgreSQLDocsForTopic(topic) {
  if (!topic) return []

  const topicDocs = docsByTopic[topic.slug]

  if (topicDocs) return topicDocs

  if (topic.dialect === 'oracle') return []

  return docsByChapter[topic.chapterSlug] ?? []
}
