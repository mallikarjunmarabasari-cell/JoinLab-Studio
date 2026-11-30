const DOCS_BASE = 'https://www.postgresql.org/docs/18/'

export const POSTGRESQL_DOCS_VERSION = '18'

const doc = (title, path) => ({
  title,
  url: `${DOCS_BASE}${path}`,
})

const docsByChapter = {
  'introduction-to-sql': [
    doc('PostgreSQL Tutorial', 'tutorial.html'),
    doc('The SQL Language', 'sql.html'),
  ],

  'data-types-and-constraints': [
    doc('Data Types', 'datatype.html'),
    doc('Constraints', 'ddl-constraints.html'),
  ],

  'sql-sublanguages': [
    doc('SQL Commands', 'sql-commands.html'),
    doc('Data Definition', 'ddl.html'),
  ],

  'dql-and-query-fundamentals': [
    doc('Queries', 'queries.html'),
    doc('SELECT Command', 'sql-select.html'),
  ],

  'sql-operators': [
    doc('Functions and Operators', 'functions.html'),
    doc('SQL Expressions', 'sql-expressions.html'),
  ],

  'sql-functions-and-grouping': [
    doc('Functions and Operators', 'functions.html'),
    doc('Aggregate Functions', 'functions-aggregate.html'),
  ],

  subqueries: [
    doc('Subquery Expressions', 'functions-subquery.html'),
    doc('SQL Queries', 'queries.html'),
  ],

  'sql-joins': [
    doc('Queries and Table Expressions', 'queries.html'),
    doc('SQL SELECT Command', 'sql-select.html'),
  ],

  'advanced-sql-and-database-concepts': [
    doc('Common Table Expressions', 'queries-with.html'),
    doc('Window Functions', 'functions-window.html'),
    doc('Indexes', 'indexes.html'),
  ],

  'sql-command-details': [
    doc('SQL Commands', 'sql-commands.html'),
    doc('Data Definition', 'ddl.html'),
  ],

  'postgresql-essentials': [
    doc('PostgreSQL Data Types', 'datatype.html'),
    doc('Functions and Operators', 'functions.html'),
    doc('PL/pgSQL', 'plpgsql.html'),
  ],
}

export function getPostgreSQLDocsForTopic(topic) {
  if (!topic || topic.dialect === 'oracle') {
    return []
  }

  return docsByChapter[topic.chapterSlug] ?? []
}