const paragraph = (text) => ({ type: "paragraph", text });

const list = (items, ordered = false) => ({
  type: "list",
  ordered,
  items,
});

const code = (value, language = "sql") => ({
  type: "code",
  language,
  code: value,
});

const table = (columns, rows) => ({
  type: "table",
  columns,
  rows,
});

const section = (heading, ...blocks) => ({
  heading,
  blocks,
});

const lesson = (slug, ...sections) => ({
  slug,
  sections,
});

export const chapter10Lessons = [
  lesson(
    "create-statement",
    section(
      "CREATE statement",
      paragraph(
        "CREATE is a Data Definition Language (DDL) command used to create database objects. The object can be a table, view, index, schema, sequence, or another supported database object.",
      ),
      table(
        ["CREATE command", "Purpose"],
        [
          ["CREATE TABLE", "Creates a table with columns and constraints."],
          ["CREATE VIEW", "Creates a view using a SELECT query."],
          ["CREATE INDEX", "Creates an index to support data retrieval."],
          ["CREATE SCHEMA", "Creates a schema to organize database objects."],
        ],
      ),
    ),
    section(
      "General syntax",
      code(`CREATE object_type object_name
    object_definition;`),
    ),
    section(
      "Examples",
      code(`-- Create a table
CREATE TABLE departments (
    department_id INTEGER PRIMARY KEY,
    department_name VARCHAR(50) NOT NULL
);

-- Create a view
CREATE VIEW department_names AS
SELECT department_id, department_name
FROM departments;

-- Create an index
CREATE INDEX idx_departments_name
ON departments (department_name);`),
    ),
    section(
      "Important points",
      list([
        "CREATE defines a new database object.",
        "The syntax depends on the object type being created.",
        "The user must have the required privileges to create the object.",
        "CREATE is classified as DDL in the classroom SQL command grouping.",
        "PostgreSQL supports transactional execution for many CREATE operations, but not every CREATE command can run inside a transaction block.",
      ]),
    ),
  ),

  lesson(
    "create-table",
    section(
      "CREATE TABLE",
      paragraph(
        "CREATE TABLE is used to create a new table in a database. The statement defines the table name, columns, data types, and optional constraints.",
      ),
      code(`CREATE TABLE employees_sample (
    empid INTEGER PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    department VARCHAR(30),
    salary NUMERIC(10, 2) CHECK (salary >= 0),
    joining_date DATE
);`),
    ),
    section(
      "Basic syntax",
      code(`CREATE TABLE table_name (
    column_name data_type [column_constraint],
    column_name data_type [column_constraint],
    ...
    [table_constraint]
);`),
    ),
    section(
      "Common constraints",
      table(
        ["Constraint", "Purpose"],
        [
          ["NOT NULL", "Prevents a column from storing NULL values."],
          [
            "UNIQUE",
            "Prevents duplicate values for the constrained column or column combination.",
          ],
          [
            "PRIMARY KEY",
            "Identifies rows uniquely and does not allow NULL key values.",
          ],
          ["FOREIGN KEY", "Enforces a relationship with a referenced table."],
          ["CHECK", "Requires values to satisfy a Boolean condition."],
          ["DEFAULT", "Provides a value when an insert does not specify one."],
        ],
      ),
    ),
    section(
      "Creating a table with a foreign key",
      code(`CREATE TABLE departments_sample (
    department_id INTEGER PRIMARY KEY,
    department_name VARCHAR(50) NOT NULL
);

CREATE TABLE employees_sample (
    empid INTEGER PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    department_id INTEGER,
    CONSTRAINT fk_employee_department
        FOREIGN KEY (department_id)
        REFERENCES departments_sample (department_id)
);`),
    ),
    section(
      "Important points",
      list([
        "A table name must be unique within its schema.",
        "Each column needs a data type.",
        "Column constraints can be written beside a column.",
        "Table constraints can define relationships or rules involving multiple columns.",
        "Use explicit, meaningful constraint names when they help database maintenance.",
        "The examples use PostgreSQL data types such as INTEGER, VARCHAR, NUMERIC, and DATE.",
      ]),
    ),
  ),

  lesson(
    "create-table-as-select",
    section(
      "CREATE TABLE AS SELECT",
      paragraph(
        "CREATE TABLE AS creates a new table using the result of a SELECT query. The new table is populated with the rows returned by that query when the command runs.",
      ),
      code(`CREATE TABLE it_employees AS
SELECT empid, name, salary
FROM employees
WHERE department = 'IT';`),
    ),
    section(
      "Basic syntax",
      code(`CREATE TABLE new_table_name AS
SELECT column_list
FROM source_table
WHERE condition;`),
    ),
    section(
      "Creating a table without copying rows",
      paragraph(
        "PostgreSQL supports WITH NO DATA. It creates the table structure based on the query output but does not copy any rows.",
      ),
      code(`CREATE TABLE employees_structure AS
SELECT empid, name, department, salary
FROM employees
WITH NO DATA;`),
    ),
    section(
      "CREATE TABLE AS versus CREATE VIEW",
      table(
        ["CREATE TABLE AS", "CREATE VIEW"],
        [
          ["Creates a new table.", "Creates a named query definition."],
          [
            "Copies the query result at creation time.",
            "Runs the defining query when the view is referenced.",
          ],
          [
            "Later source-table changes do not automatically update the copied rows.",
            "Later source-table changes can be reflected in subsequent view queries.",
          ],
          [
            "The resulting table can be changed independently.",
            "The view presents data from its underlying query and tables.",
          ],
        ],
      ),
    ),
    section(
      "Important points",
      list([
        "The new table gets column names and data types from the SELECT output, unless new names are specified.",
        "CREATE TABLE AS copies the selected result rows at that time.",
        "It does not automatically copy the source table primary keys, foreign keys, indexes, or other constraints.",
        "It does not keep the new table synchronized with future changes to the source table.",
        "Use CREATE TABLE LIKE when you need to copy selected aspects of a table definition instead.",
      ]),
    ),
  ),

  lesson(
    "alter-table",
    section(
      "ALTER TABLE",
      paragraph(
        "ALTER TABLE changes the definition of an existing table. It can add, rename, or drop columns and can also modify data types, defaults, and constraints.",
      ),
      code(`ALTER TABLE employees
ADD COLUMN work_email VARCHAR(100);`),
    ),
    section(
      "Common ALTER TABLE operations",
      table(
        ["Operation", "Purpose"],
        [
          ["ADD COLUMN", "Adds a column to an existing table."],
          ["RENAME COLUMN", "Changes the name of a column."],
          ["DROP COLUMN", "Removes a column from the table definition."],
          ["ALTER COLUMN TYPE", "Changes a column data type."],
          ["SET DEFAULT", "Sets a default expression for a column."],
          ["DROP DEFAULT", "Removes a column default."],
          ["ADD CONSTRAINT", "Adds a table constraint."],
          ["DROP CONSTRAINT", "Removes a table constraint."],
          ["RENAME TO", "Changes the table name."],
        ],
      ),
    ),
    section(
      "Examples",
      code(`-- Add a column
ALTER TABLE employees
ADD COLUMN work_email VARCHAR(100);

-- Rename a column
ALTER TABLE employees
RENAME COLUMN work_email TO email;

-- Drop a column
ALTER TABLE employees
DROP COLUMN email;`),
    ),
    section(
      "Important points",
      list([
        "ALTER TABLE changes the table definition; it does not create a new table.",
        "The table must already exist.",
        "Some alterations require PostgreSQL to scan or rewrite table data.",
        "Some operations require strong table locks.",
        "Use the specific ALTER TABLE form needed for the change rather than recreating the table unnecessarily.",
      ]),
    ),
  ),

  lesson(
    "add-column",
    section(
      "Adding a column",
      paragraph(
        "The ADD COLUMN form of ALTER TABLE adds a new column to an existing table.",
      ),
      code(`ALTER TABLE employees
ADD COLUMN work_email VARCHAR(100);`),
    ),
    section(
      "Adding a column with a default",
      code(`ALTER TABLE employees
ADD COLUMN active BOOLEAN DEFAULT TRUE;`),
    ),
    section(
      "Adding a column with NOT NULL",
      paragraph(
        "When a table already contains rows, a new NOT NULL column needs a value for those existing rows. Providing a suitable DEFAULT is one way to satisfy the requirement.",
      ),
      code(`ALTER TABLE employees
ADD COLUMN employment_status VARCHAR(20)
NOT NULL DEFAULT 'Active';`),
    ),
    section(
      "Adding a constraint with a column",
      code(`ALTER TABLE employees
ADD COLUMN age INTEGER
CHECK (age >= 18);`),
    ),
    section(
      "Important points",
      list([
        "The new column is added to the table definition.",
        "Existing rows receive NULL when no default is specified and the column permits NULL.",
        "A NOT NULL column cannot be added to a populated table without ensuring every existing row receives a non-NULL value.",
        "A DEFAULT expression is used for inserts that omit the column and can also supply values when the column is added.",
        "Adding a column does not automatically populate it with values based on unrelated business logic.",
      ]),
    ),
  ),

  lesson(
    "rename-column",
    section(
      "Renaming a column",
      paragraph(
        "The RENAME COLUMN form of ALTER TABLE changes an existing column name without changing the stored values in that column.",
      ),
      code(`ALTER TABLE employees
RENAME COLUMN work_email TO email;`),
    ),
    section(
      "Syntax",
      code(`ALTER TABLE table_name
RENAME COLUMN old_column_name TO new_column_name;`),
    ),
    section(
      "Example",
      code(`-- Change the column name from phone to contact_number
ALTER TABLE employees
RENAME COLUMN phone TO contact_number;`),
    ),
    section(
      "Important points",
      list([
        "The table and old column name must exist.",
        "Renaming a column does not change the values stored in it.",
        "PostgreSQL tracks dependencies such as many views and constraints through database object dependencies.",
        "Application code, external SQL scripts, and reports that use the old column name may still need to be updated.",
        "Use the new column name in future queries.",
      ]),
    ),
  ),

  lesson(
    "drop-column",
    section(
      "Dropping a column",
      paragraph(
        "The DROP COLUMN form of ALTER TABLE removes a column from the table definition. Queries can no longer reference the dropped column.",
      ),
      code(`ALTER TABLE employees
DROP COLUMN work_email;`),
    ),
    section(
      "Using IF EXISTS",
      paragraph(
        "PostgreSQL supports IF EXISTS to avoid an error when the requested column does not exist.",
      ),
      code(`ALTER TABLE employees
DROP COLUMN IF EXISTS work_email;`),
    ),
    section(
      "Handling dependencies",
      paragraph(
        "A column may be referenced by objects such as views or constraints. PostgreSQL normally prevents dropping a column when an external object depends on it. CASCADE can remove dependent objects, so it should be used only after checking the impact.",
      ),
      code(`ALTER TABLE employees
DROP COLUMN old_department_code CASCADE;`),
    ),
    section(
      "Important points",
      list([
        "DROP COLUMN removes the column from the table definition.",
        "The values stored in the column are no longer available through normal SQL queries.",
        "The operation does not delete the entire table.",
        "PostgreSQL may retain the physical space associated with the dropped column until later table maintenance or rewriting.",
        "CASCADE can remove dependent objects and should not be used casually.",
      ]),
    ),
  ),

  lesson(
    "rename-table",
    section(
      "RENAME statement",
      paragraph(
        "The classroom notes introduce RENAME as a statement for changing a table name. The exact syntax depends on the database system.",
      ),
    ),
    section(
      "Oracle syntax",
      paragraph(
        "Oracle supports a standalone RENAME statement for renaming a table.",
      ),
      code(`-- Oracle SQL
RENAME old_table_name TO new_table_name;`),
    ),
    section(
      "PostgreSQL syntax",
      paragraph(
        "PostgreSQL does not use the standalone Oracle RENAME statement for tables. Use ALTER TABLE with RENAME TO.",
      ),
      code(`-- PostgreSQL
ALTER TABLE old_table_name
RENAME TO new_table_name;`),
    ),
    section(
      "Example",
      code(`ALTER TABLE employees_sample
RENAME TO staff_members;`),
    ),
    section(
      "Important points",
      list([
        "Renaming a table changes its name, not its stored rows.",
        "In PostgreSQL, the form is ALTER TABLE old_name RENAME TO new_name.",
        "The standalone RENAME old_name TO new_name form belongs to Oracle SQL.",
        "Application queries and external scripts using the old table name may need changes.",
        "PostgreSQL updates tracked dependencies when an object is renamed, but it cannot rewrite arbitrary SQL text stored outside the database.",
      ]),
    ),
  ),

  lesson(
    "truncate-table",
    section(
      "TRUNCATE TABLE",
      paragraph(
        "TRUNCATE TABLE removes all rows from a table in one operation. It keeps the table structure, columns, and constraints.",
      ),
      code(`TRUNCATE TABLE employees;`),
    ),
    section(
      "TRUNCATE with identity behavior",
      paragraph(
        "PostgreSQL can restart sequences owned by identity or serial columns, or continue using their current values.",
      ),
      code(`-- Remove all rows and restart owned sequences
TRUNCATE TABLE employees RESTART IDENTITY;

-- Remove all rows but keep sequence values
TRUNCATE TABLE employees CONTINUE IDENTITY;`),
    ),
    section(
      "Using CASCADE",
      paragraph(
        "If other tables contain foreign keys referencing the target table, PostgreSQL normally refuses to truncate it unless the referencing tables are also included. CASCADE can include referencing tables, so use it carefully.",
      ),
      code(`TRUNCATE TABLE employees CASCADE;`),
    ),
    section(
      "TRUNCATE in PostgreSQL transactions",
      paragraph(
        "PostgreSQL TRUNCATE is transaction-safe. When executed inside a transaction, its table-data changes can be undone by rolling back the transaction. This differs from the Oracle classroom assumption that DDL commands automatically commit.",
      ),
      code(`BEGIN;

TRUNCATE TABLE employees;

-- Undo the truncation
ROLLBACK;`),
    ),
    section(
      "Important points",
      list([
        "TRUNCATE removes every row; it does not remove the table.",
        "It does not support a WHERE clause.",
        "It is generally faster than deleting all rows individually, especially for large tables.",
        "In PostgreSQL, TRUNCATE takes an ACCESS EXCLUSIVE lock and does not fire ON DELETE triggers.",
        "PostgreSQL can roll back TRUNCATE when the transaction is rolled back.",
        "Use CASCADE only after checking which referencing tables may also be emptied.",
      ]),
    ),
  ),

  lesson(
    "drop-table",
    section(
      "DROP TABLE",
      paragraph(
        "DROP TABLE removes a table definition from the database. The table and its data are removed as a database object, along with its indexes, triggers, and constraints.",
      ),
      code(`DROP TABLE employees_sample;`),
    ),
    section(
      "Using IF EXISTS",
      code(`DROP TABLE IF EXISTS employees_sample;`),
      paragraph(
        "IF EXISTS prevents an error when the named table does not exist. PostgreSQL issues a notice instead.",
      ),
    ),
    section(
      "RESTRICT and CASCADE",
      paragraph(
        "RESTRICT is the default behavior. PostgreSQL refuses to drop a table when dependent objects exist. CASCADE removes dependent objects as well, such as views that depend on the table.",
      ),
      code(`-- Default dependency behavior
DROP TABLE departments_sample RESTRICT;

-- Remove dependent objects too
DROP TABLE departments_sample CASCADE;`),
    ),
    section(
      "Oracle recycle bin, FLASHBACK, and PURGE",
      paragraph(
        "The classroom notes describe Oracle recycle-bin behavior. When an eligible table is dropped and the recycle bin is available, Oracle can retain it so that it may be restored before it is purged.",
      ),
      code(`-- Oracle SQL: restore a table dropped into the recycle bin
FLASHBACK TABLE employees_sample TO BEFORE DROP;

-- Oracle SQL: permanently purge a table from the recycle bin
PURGE TABLE employees_sample;

-- Oracle SQL: drop a table without placing it in the recycle bin
DROP TABLE employees_sample PURGE;`),
    ),
    section(
      "PostgreSQL does not provide the Oracle recycle-bin commands",
      paragraph(
        "PostgreSQL does not provide Oracle-style PURGE TABLE, DROP TABLE ... PURGE, or FLASHBACK TABLE ... TO BEFORE DROP commands. PostgreSQL DROP TABLE can be rolled back when executed inside a transaction that has not been committed. After a committed drop, recovery requires an appropriate backup or point-in-time recovery capability.",
      ),
      code(`-- PostgreSQL: demonstrate transactional DDL
BEGIN;

DROP TABLE IF EXISTS temporary_test_table;

-- Undo the DROP before committing
ROLLBACK;`),
    ),
    section(
      "Important points",
      list([
        "DROP TABLE removes the table object, not just its rows.",
        "Use TRUNCATE or DELETE when the table itself must remain.",
        "PostgreSQL RESTRICT prevents dropping objects with dependencies; CASCADE removes dependent objects.",
        "Oracle FLASHBACK TABLE ... TO BEFORE DROP and PURGE are Oracle-specific.",
        "A PostgreSQL rollback is possible only while the transaction is still open and has not been committed.",
        "Do not treat a successful committed DROP as recoverable without backups or another recovery mechanism.",
      ]),
    ),
  ),

  lesson(
    "insert-statement",
    section(
      "INSERT statement",
      paragraph(
        "INSERT adds new rows to a table. Values can be supplied directly, selected from another query, or omitted for columns that have defaults or allow NULL.",
      ),
      code(`INSERT INTO employees (
    empid,
    name,
    department,
    salary,
    age
)
VALUES (
    201,
    'Arun Kumar',
    'IT',
    65000,
    25
);`),
    ),
    section(
      "Insert without a column list",
      paragraph(
        "When a column list is omitted, values must be supplied in the table column order for all columns that require a value. This form is more fragile if the table definition changes.",
      ),
      code(`INSERT INTO departments_sample
VALUES (10, 'Finance');`),
    ),
    section(
      "Insert multiple rows",
      code(`INSERT INTO departments_sample (
    department_id,
    department_name
)
VALUES
    (20, 'HR'),
    (30, 'IT'),
    (40, 'Sales');`),
    ),
    section(
      "INSERT using SELECT",
      paragraph(
        "INSERT can also copy rows returned by a SELECT query into an existing table.",
      ),
      code(`INSERT INTO it_employee_archive (
    empid,
    name,
    salary
)
SELECT empid, name, salary
FROM employees
WHERE department = 'IT';`),
    ),
    section(
      "DEFAULT and RETURNING",
      paragraph(
        "DEFAULT requests the default value for a column. PostgreSQL RETURNING can display values from rows successfully inserted.",
      ),
      code(`INSERT INTO departments_sample (
    department_id,
    department_name
)
VALUES (50, 'Support')
RETURNING *;`),
    ),
    section(
      "Important points",
      list([
        "The number of supplied values must match the number of specified columns.",
        "Column data types and constraints must be satisfied.",
        "A column list is recommended because it makes the statement easier to maintain.",
        "Omitted columns receive their default value or NULL when permitted.",
        "INSERT adds rows; it does not modify existing rows unless PostgreSQL ON CONFLICT DO UPDATE is used.",
      ]),
    ),
  ),

  lesson(
    "update-statement",
    section(
      "UPDATE statement",
      paragraph(
        "UPDATE changes the values of existing rows in a table. The SET clause specifies the columns and new values.",
      ),
      code(`UPDATE employees
SET salary = 70000
WHERE empid = 201;`),
    ),
    section(
      "Updating multiple columns",
      code(`UPDATE employees
SET
    department = 'Engineering',
    salary = 75000
WHERE empid = 201;`),
    ),
    section(
      "Using expressions",
      paragraph(
        "The new value can be calculated from the existing value or another expression.",
      ),
      code(`UPDATE employees
SET salary = salary * 1.10
WHERE department = 'IT';`),
    ),
    section(
      "RETURNING updated rows",
      code(`UPDATE employees
SET salary = salary + 1000
WHERE department = 'HR'
RETURNING empid, name, salary;`),
    ),
    section(
      "Important points",
      list([
        "UPDATE modifies existing rows.",
        "WHERE determines which rows are updated.",
        "Without WHERE, every row in the table is updated.",
        "Only the columns listed in SET are changed; other columns keep their previous values.",
        "Check the WHERE condition before executing an UPDATE on important data.",
      ]),
    ),
  ),

  lesson(
    "delete-statement",
    section(
      "DELETE statement",
      paragraph(
        "DELETE removes rows from a table. The WHERE clause determines which rows are removed.",
      ),
      code(`DELETE FROM employees
WHERE empid = 201;`),
    ),
    section(
      "Deleting rows that match a condition",
      code(`DELETE FROM employees
WHERE department = 'Intern';`),
    ),
    section(
      "Deleting all rows",
      paragraph(
        "When WHERE is omitted, DELETE removes every row from the target table. The table definition remains.",
      ),
      code(`DELETE FROM employees;`),
    ),
    section(
      "RETURNING deleted rows",
      paragraph(
        "PostgreSQL supports RETURNING to display values from rows that were deleted.",
      ),
      code(`DELETE FROM employees
WHERE department = 'Intern'
RETURNING empid, name, department;`),
    ),
    section(
      "Important points",
      list([
        "DELETE removes rows, not the table structure.",
        "WHERE is optional, but omitting it deletes every row.",
        "DELETE can fire ON DELETE triggers.",
        "A DELETE can be rolled back when it is performed inside an uncommitted transaction.",
        "Check the condition before running DELETE on important data.",
      ]),
    ),
  ),

  lesson(
    "delete-truncate-drop",
    section(
      "DELETE vs TRUNCATE vs DROP",
      paragraph(
        "DELETE, TRUNCATE, and DROP have different purposes. DELETE removes selected rows, TRUNCATE empties a table, and DROP removes the table object itself.",
      ),
      table(
        ["Feature", "DELETE", "TRUNCATE", "DROP TABLE"],
        [
          [
            "Effect",
            "Removes rows.",
            "Removes all rows.",
            "Removes the table object.",
          ],
          ["WHERE", "Supported.", "Not supported.", "Not applicable."],
          ["Table structure remains", "Yes.", "Yes.", "No."],
          ["Can remove selected rows", "Yes.", "No.", "No."],
          [
            "PostgreSQL transaction rollback",
            "Yes, before commit.",
            "Yes, before commit.",
            "Yes, before commit.",
          ],
          [
            "Typical SQL classification in classroom grouping",
            "DML.",
            "DDL.",
            "DDL.",
          ],
        ],
      ),
    ),
    section(
      "DELETE example",
      code(`DELETE FROM employees
WHERE department = 'Intern';`),
    ),
    section("TRUNCATE example", code(`TRUNCATE TABLE employees;`)),
    section("DROP example", code(`DROP TABLE employees;`)),
    section(
      "Oracle and PostgreSQL transaction differences",
      paragraph(
        "The classroom notes describe Oracle DDL operations as automatically saved and DML operations as requiring COMMIT. PostgreSQL behaves differently: many DDL operations are transactional, and their effects can be rolled back before commit. Do not transfer Oracle transaction assumptions directly to PostgreSQL.",
      ),
    ),
    section(
      "Important points",
      list([
        "Use DELETE when particular rows must be removed.",
        "Use TRUNCATE when all rows must be removed but the table must remain.",
        "Use DROP TABLE when the table object itself is no longer needed.",
        "TRUNCATE is generally faster than deleting all rows individually, but it has different locking and trigger behavior.",
        "The speed of DELETE depends on the table, indexes, triggers, constraints, and the number of rows affected.",
        "Oracle recycle-bin FLASHBACK and PURGE behavior does not apply to PostgreSQL DROP TABLE.",
      ]),
    ),
  ),

  lesson(
    "transactions",
    section(
      "Database transactions",
      paragraph(
        "A transaction is a group of database operations treated as one logical unit of work. The transaction is completed by COMMIT or cancelled using ROLLBACK.",
      ),
    ),
    section(
      "ACID properties",
      table(
        ["Property", "Meaning"],
        [
          [
            "Atomicity",
            "All operations in the transaction succeed together or are rolled back together.",
          ],
          [
            "Consistency",
            "A transaction preserves database rules and constraints.",
          ],
          [
            "Isolation",
            "Concurrent transactions are protected from interfering in ways forbidden by the isolation level.",
          ],
          [
            "Durability",
            "Committed changes are made durable according to the database system guarantees.",
          ],
        ],
      ),
    ),
    section(
      "Transaction example",
      code(`BEGIN;

UPDATE accounts
SET balance = balance - 100
WHERE account_id = 1;

UPDATE accounts
SET balance = balance + 100
WHERE account_id = 2;

COMMIT;`),
    ),
    section(
      "When an operation fails",
      paragraph(
        "If an operation fails and the transaction should not be completed, ROLLBACK can undo the changes made in the transaction.",
      ),
      code(`BEGIN;

UPDATE accounts
SET balance = balance - 100
WHERE account_id = 1;

-- Cancel the transaction
ROLLBACK;`),
    ),
    section(
      "PostgreSQL transaction behavior",
      paragraph(
        "PostgreSQL runs each statement in a transaction even when an explicit BEGIN is not written. In the usual autocommit mode of database clients, a successful statement is committed automatically. BEGIN groups multiple statements into one explicit transaction block.",
      ),
    ),
    section(
      "DDL and transactions",
      paragraph(
        "PostgreSQL supports transactional execution for many DDL commands, but not every command can run inside a transaction block. Oracle also has different implicit-commit behavior for DDL. Always check the behavior of the specific database and command.",
      ),
    ),
    section(
      "Important points",
      list([
        "BEGIN starts an explicit transaction block.",
        "COMMIT makes the transaction changes permanent.",
        "ROLLBACK cancels the transaction changes.",
        "SAVEPOINT allows part of a transaction to be undone without cancelling the whole transaction.",
        "A transaction is not a replacement for backups or a recovery plan.",
      ]),
    ),
  ),

  lesson(
    "commit",
    section(
      "COMMIT",
      paragraph(
        "COMMIT successfully ends the current transaction and makes its changes permanent.",
      ),
      code(`BEGIN;

UPDATE employees
SET salary = salary + 1000
WHERE empid = 101;

COMMIT;`),
    ),
    section(
      "What COMMIT does",
      list([
        "Ends the current transaction successfully.",
        "Makes the transaction changes visible to other transactions according to the database isolation rules.",
        "Makes the committed changes durable according to the database system guarantees.",
        "Ends the current transaction block.",
      ]),
    ),
    section(
      "Important points",
      list([
        "Use COMMIT after checking that the transaction completed correctly.",
        "After a transaction is committed, ROLLBACK cannot undo those changes.",
        "A new transaction can be started after the current transaction ends.",
        "In PostgreSQL, COMMIT outside an explicit transaction block has no useful changes to commit and may produce a warning.",
      ]),
    ),
  ),

  lesson(
    "rollback",
    section(
      "ROLLBACK",
      paragraph(
        "ROLLBACK aborts the current transaction and discards the changes made by that transaction.",
      ),
      code(`BEGIN;

UPDATE employees
SET salary = 0
WHERE empid = 101;

-- Undo the incorrect change
ROLLBACK;`),
    ),
    section(
      "ROLLBACK with a savepoint",
      paragraph(
        "ROLLBACK TO SAVEPOINT can undo only the operations performed after a savepoint while retaining earlier changes in the transaction.",
      ),
      code(`BEGIN;

UPDATE employees
SET salary = salary + 500
WHERE empid = 101;

SAVEPOINT salary_change;

UPDATE employees
SET salary = salary + 5000
WHERE empid = 101;

ROLLBACK TO SAVEPOINT salary_change;

COMMIT;`),
    ),
    section(
      "Important points",
      list([
        "ROLLBACK cancels the current transaction.",
        "It undoes the transaction changes that have not been committed.",
        "ROLLBACK TO SAVEPOINT undoes only the work after the selected savepoint.",
        "A rollback cannot undo a transaction that has already been committed.",
        "In PostgreSQL, issuing ROLLBACK outside a transaction block has no effect on previously committed statements.",
      ]),
    ),
  ),

  lesson(
    "savepoint",
    section(
      "SAVEPOINT",
      paragraph(
        "SAVEPOINT creates a named point inside the current transaction. It allows the transaction to roll back part of its work while keeping changes made before that point.",
      ),
      code(`BEGIN;

UPDATE employees
SET salary = salary + 500
WHERE empid = 101;

SAVEPOINT after_first_update;

UPDATE employees
SET salary = salary + 5000
WHERE empid = 101;

ROLLBACK TO SAVEPOINT after_first_update;

COMMIT;`),
    ),
    section(
      "How SAVEPOINT works",
      list(
        [
          "BEGIN starts the transaction.",
          "The first operation is performed.",
          "SAVEPOINT creates a named marker.",
          "Additional operations are performed.",
          "ROLLBACK TO SAVEPOINT undoes the work after that marker.",
          "COMMIT completes the remaining transaction work.",
        ],
        true,
      ),
    ),
    section(
      "Multiple savepoints",
      code(`BEGIN;

SAVEPOINT first_point;

UPDATE employees
SET salary = salary + 100
WHERE empid = 101;

SAVEPOINT second_point;

UPDATE employees
SET salary = salary + 200
WHERE empid = 102;

ROLLBACK TO SAVEPOINT second_point;

RELEASE SAVEPOINT first_point;

COMMIT;`),
    ),
    section(
      "RELEASE SAVEPOINT",
      paragraph(
        "RELEASE SAVEPOINT removes a savepoint marker without undoing the work performed after it. The changes remain part of the surrounding transaction.",
      ),
      code(`RELEASE SAVEPOINT first_point;`),
    ),
    section(
      "Important points",
      list([
        "A savepoint is a marker within a transaction, not a stored copy of a DML command.",
        "SAVEPOINT must be used inside a transaction block.",
        "ROLLBACK TO SAVEPOINT undoes operations performed after the named marker.",
        "RELEASE SAVEPOINT removes the marker but keeps the transaction changes.",
        "COMMIT or a full ROLLBACK ends the transaction.",
      ]),
    ),
  ),

  lesson(
    "grant-statement",
    section(
      "GRANT statement",
      paragraph(
        "GRANT gives specified privileges on a database object to a role. In PostgreSQL, users and groups are represented through roles.",
      ),
      code(`GRANT SELECT
ON TABLE employees
TO analyst;`),
    ),
    section(
      "Common table privileges",
      table(
        ["Privilege", "Purpose"],
        [
          ["SELECT", "Allows reading rows."],
          ["INSERT", "Allows inserting rows."],
          ["UPDATE", "Allows updating rows or permitted columns."],
          ["DELETE", "Allows deleting rows."],
          ["TRUNCATE", "Allows truncating the table."],
          [
            "REFERENCES",
            "Allows creating foreign-key references to the table or specified columns.",
          ],
          ["TRIGGER", "Allows creating triggers on the table."],
        ],
      ),
    ),
    section(
      "Grant multiple privileges",
      code(`GRANT SELECT, INSERT, UPDATE
ON TABLE employees
TO analyst;`),
    ),
    section(
      "Grant privilege on selected columns",
      code(`GRANT SELECT (name, department)
ON TABLE employees
TO analyst;`),
    ),
    section(
      "Grant option",
      paragraph(
        "WITH GRANT OPTION allows the grantee to grant the privileges onward to other roles, subject to PostgreSQL privilege rules.",
      ),
      code(`GRANT SELECT
ON TABLE employees
TO analyst
WITH GRANT OPTION;`),
    ),
    section(
      "Important points",
      list([
        "The target role must already exist.",
        "The role granting privileges must own the object or have sufficient grant authority.",
        "Privileges can be granted on tables, views, sequences, schemas, databases, and other supported objects.",
        "PostgreSQL roles can represent individual users or groups.",
        "GRANT does not transfer ownership of the object.",
      ]),
    ),
  ),

  lesson(
    "revoke-statement",
    section(
      "REVOKE statement",
      paragraph(
        "REVOKE removes previously granted privileges from a role on a database object.",
      ),
      code(`REVOKE SELECT
ON TABLE employees
FROM analyst;`),
    ),
    section(
      "Revoke multiple privileges",
      code(`REVOKE INSERT, UPDATE
ON TABLE employees
FROM analyst;`),
    ),
    section(
      "Revoke grant option",
      paragraph(
        "GRANT OPTION FOR removes the ability to grant a privilege to other roles without necessarily removing the privilege itself.",
      ),
      code(`REVOKE GRANT OPTION FOR SELECT
ON TABLE employees
FROM analyst;`),
    ),
    section(
      "CASCADE and RESTRICT",
      paragraph(
        "When a role granted a privilege with grant option has passed that privilege to other roles, PostgreSQL can handle dependent grants using CASCADE or RESTRICT. RESTRICT is the default and prevents revocation when dependent privileges remain.",
      ),
    ),
    section(
      "Important points",
      list([
        "REVOKE removes the specified grant; it does not delete the role.",
        "A role may still have access through another role membership or through PUBLIC.",
        "Revoking a privilege from one role does not necessarily remove all effective access.",
        "Use GRANT and REVOKE to manage least-privilege access.",
        "REVOKE does not change ownership of a database object.",
      ]),
    ),
  ),

  lesson(
    "views",
    section(
      "Views",
      paragraph(
        "A view is a named query that presents selected columns and rows from one or more underlying tables. It behaves like a virtual table when queried.",
      ),
      code(`CREATE VIEW it_employees AS
SELECT empid, name, salary
FROM employees
WHERE department = 'IT';`),
    ),
    section(
      "Querying a view",
      code(`SELECT *
FROM it_employees
ORDER BY name;`),
    ),
    section(
      "Why views are used",
      list([
        "To simplify repeated and complex queries.",
        "To present only selected rows and columns to users.",
        "To provide a convenient interface over underlying tables.",
        "To help manage access when combined with suitable database privileges.",
      ]),
    ),
    section(
      "View and target table",
      paragraph(
        "The underlying tables referenced by the view definition contain the stored data. When a normal PostgreSQL view is queried, its defining query is evaluated. A normal view does not store a separate copy of the query result.",
      ),
    ),
    section(
      "Replacing and dropping a view",
      code(`CREATE OR REPLACE VIEW it_employees AS
SELECT empid, name, department, salary
FROM employees
WHERE department = 'IT';

DROP VIEW it_employees;`),
    ),
    section(
      "Important points",
      list([
        "A view is defined using a SELECT query.",
        "A normal view stores the query definition, not a materialized copy of the result rows.",
        "Changes to underlying tables can be reflected when the view is queried again.",
        "Views can simplify access, but correct permissions are still required.",
        "A materialized view is a separate database object that stores its result and is refreshed explicitly.",
      ]),
    ),
  ),

  lesson(
    "simple-and-complex-views",
    section(
      "Simple and complex views",
      paragraph(
        "The classroom grouping describes a simple view as one created from a single target table and a complex view as one created from multiple target tables or more advanced query logic.",
      ),
    ),
    section(
      "Simple view",
      paragraph(
        "A simple view selects columns and rows from one table. The following view reads only from the employees table.",
      ),
      code(`CREATE VIEW employee_directory AS
SELECT empid, name, department
FROM employees;`),
    ),
    section(
      "Complex view",
      paragraph(
        "A complex view can use joins, grouping, aggregate functions, or other query expressions to combine information.",
      ),
      code(`CREATE VIEW department_salary_summary AS
SELECT
    department,
    COUNT(*) AS employee_count,
    AVG(salary) AS average_salary
FROM employees
GROUP BY department;`),
    ),
    section(
      "Comparison",
      table(
        ["Simple view", "Complex view"],
        [
          [
            "Usually based on one table.",
            "May use multiple tables or advanced query expressions.",
          ],
          [
            "Often exposes direct table columns.",
            "May expose calculated or aggregated results.",
          ],
          [
            "Can be automatically updatable when PostgreSQL updatable-view conditions are satisfied.",
            "Usually read-only by default in PostgreSQL.",
          ],
          [
            "Useful for straightforward row and column selection.",
            "Useful for combining and summarizing data.",
          ],
        ],
      ),
    ),
    section(
      "PostgreSQL updatable-view rule",
      paragraph(
        "A view based on one table is not automatically updatable in every case. PostgreSQL requires specific conditions, including one updatable FROM item and no top-level grouping, aggregation, DISTINCT, set operations, LIMIT, or OFFSET. A complex view is normally read-only unless suitable rules or INSTEAD OF triggers are used.",
      ),
    ),
    section(
      "Important points",
      list([
        "Simple and complex describe the structure of the view query.",
        "A simple view may allow INSERT, UPDATE, or DELETE operations through the view.",
        "A complex view is generally read-only by default in PostgreSQL.",
        "Use the actual PostgreSQL updatable-view rules rather than assuming every single-table view is writable.",
      ]),
    ),
  ),

  lesson(
    "indexes",
    section(
      "Indexes",
      paragraph(
        "An index is a database structure that helps PostgreSQL find rows more efficiently for suitable queries. It works like an index in a book: instead of inspecting every page, the reader can use an index to locate relevant information.",
      ),
    ),
    section(
      "Creating an index",
      code(`CREATE INDEX idx_employees_department
ON employees (department);`),
    ),
    section(
      "Unique index",
      paragraph(
        "A unique index prevents duplicate values in the indexed key. It is often used to enforce uniqueness when defining a unique key.",
      ),
      code(`CREATE TABLE employee_contacts (
    empid INTEGER,
    email VARCHAR(100) NOT NULL
);

CREATE UNIQUE INDEX idx_employee_contacts_email
ON employee_contacts (email);`),
    ),
    section(
      "Index on multiple columns",
      code(`CREATE INDEX idx_employees_department_salary
ON employees (department, salary);`),
    ),
    section("Dropping an index", code(`DROP INDEX idx_employees_department;`)),
    section(
      "Advantages and trade-offs",
      table(
        ["Advantages", "Trade-offs"],
        [
          ["Can speed up selective searches.", "Requires additional storage."],
          [
            "Can support joins and ordering.",
            "Adds work to INSERT, UPDATE, and DELETE operations.",
          ],
          [
            "Can enforce uniqueness with a unique index.",
            "An unsuitable index may not be used by the query planner.",
          ],
          [
            "Can support specialized query patterns.",
            "Too many indexes increase maintenance cost.",
          ],
        ],
      ),
    ),
    section(
      "Important points",
      list([
        "PostgreSQL creates a B-tree index by default when no index method is specified.",
        "An index can be created on one or more columns.",
        "The query planner decides whether an index is useful for a particular query.",
        "An index does not guarantee that every SELECT becomes faster.",
        "Avoid creating indexes on every column without understanding the query workload.",
        "Indexes should be evaluated using query plans and realistic data volumes.",
      ]),
    ),
  ),

  lesson(
    "sqlplus-utilities",
    section(
      "SQL*Plus utilities",
      paragraph(
        "SQL*Plus is an Oracle command-line client used to connect to an Oracle database, execute SQL, run scripts, and format query output. Some commands used in SQL*Plus are client commands rather than SQL statements understood by every database.",
      ),
    ),
    section(
      "SET command",
      paragraph(
        "The classroom notes use SET to configure display settings such as line size and page size, helping output appear with better alignment.",
      ),
      code(`-- Oracle SQL*Plus
SET LINESIZE 100
SET PAGESIZE 100`),
    ),
    section(
      "DESCRIBE command",
      paragraph(
        "DESCRIBE displays the columns of a table or other database object, including their data types.",
      ),
      code(`-- Oracle SQL*Plus
DESCRIBE employees

-- Short form
DESC employees`),
    ),
    section(
      "CONNECT command",
      paragraph(
        "CONNECT changes the current database connection in SQL*Plus. It is a client command that authenticates a session with another database account. Do not place passwords in shared scripts or notes.",
      ),
      code(`-- Oracle SQL*Plus
CONNECT username
-- SQL*Plus prompts for the password.`),
    ),
    section(
      "Listing tables",
      paragraph(
        "The classroom notes use SELECT * FROM TAB to display table names visible through the Oracle TAB view.",
      ),
      code(`-- Oracle SQL*Plus
SELECT * FROM TAB;`),
    ),
    section(
      "PostgreSQL psql equivalents",
      paragraph(
        "PostgreSQL has a different command-line client called psql. It provides meta-commands beginning with a backslash. These commands are not ordinary SQL statements.",
      ),
      code(`-- PostgreSQL psql client
\\d employees
\\dt
\\conninfo
\\l
\\c database_name`),
    ),
    section(
      "SQLDesk and browser-based SQL tools",
      paragraph(
        "SQLDesk runs SQL through a browser-based PostgreSQL engine. SQL*Plus commands and psql meta-commands are client-specific and are not executable SQL statements in the SQLDesk query editor. Use the application schema explorer to inspect tables and columns, and use the application's database controls for connection-related tasks.",
      ),
    ),
    section(
      "Important points",
      list([
        "SQL*Plus is an Oracle database client.",
        "SET, DESCRIBE, CONNECT, and the TAB view example belong to the Oracle SQL*Plus workflow.",
        "psql is PostgreSQL’s interactive terminal client and has its own meta-commands.",
        "Meta-commands such as \\d and \\dt are not portable SQL statements.",
        "Never include database passwords in source files, screenshots, or learning notes.",
      ]),
    ),
  ),
];
