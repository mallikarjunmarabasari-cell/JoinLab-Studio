
const paragraph = (text) => ({ type: 'paragraph', text })

const list = (items, ordered = false) => ({
  type: 'list',
  ordered,
  items,
})

const code = (value, language = 'sql') => ({
  type: 'code',
  language,
  code: value,
})

const table = (columns, rows) => ({
  type: 'table',
  columns,
  rows,
})

const section = (heading, ...blocks) => ({
  heading,
  blocks,
})

const lesson = (slug, ...sections) => ({
  slug,
  sections,
})

export const chapter03Lessons = [
  // 01 — SQL Sublanguages
  lesson(
    'sql-sublanguages-overview',

    section(
      'Introduction',
      paragraph(
        'SQL contains different types of statements used to work with a database. For learning purposes, these statements are commonly grouped into five categories called SQL sublanguages.'
      ),
      paragraph(
        'Each category has a different purpose. Some statements retrieve data, some define database structures, some modify records, some control transactions and others manage access permissions.'
      )
    ),

    section(
      'Five categories of SQL statements',
      table(
        ['Category', 'Full form', 'Main purpose'],
        [
          ['DQL', 'Data Query Language', 'Retrieve data.'],
          ['DDL', 'Data Definition Language', 'Define or change database structures.'],
          ['DML', 'Data Manipulation Language', 'Insert, update and delete records.'],
          ['TCL', 'Transaction Control Language', 'Control database transactions.'],
          ['DCL', 'Data Control Language', 'Manage database privileges.'],
        ]
      )
    ),

    section(
      'Commands in each category',
      table(
        ['Category', 'Common commands'],
        [
          ['DQL', 'SELECT'],
          ['DDL', 'CREATE, ALTER, RENAME, TRUNCATE, DROP'],
          ['DML', 'INSERT, UPDATE, DELETE'],
          ['TCL', 'COMMIT, ROLLBACK, SAVEPOINT'],
          ['DCL', 'GRANT, REVOKE'],
        ]
      ),
      paragraph(
        'The classification is useful for learning and remembering the purpose of SQL statements. Database documentation usually explains individual commands and their behaviour directly.'
      )
    ),

    section(
      'Example: Working with an employee table',
      code(`-- DDL: create a table
CREATE TABLE employees (
    employee_id INTEGER,
    employee_name VARCHAR(100)
);

-- DML: insert a record
INSERT INTO employees
VALUES (101, 'Ravi');

-- DQL: retrieve records
SELECT *
FROM employees;

-- DML: update a record
UPDATE employees
SET employee_name = 'Ravi Kumar'
WHERE employee_id = 101;

-- DML: delete a record
DELETE FROM employees
WHERE employee_id = 101;`)
    )
  ),

  // 02 — DQL
  lesson(
    'dql',

    section(
      'What is DQL?',
      paragraph(
        'DQL stands for Data Query Language. It is used to retrieve or fetch data from database tables.'
      ),
      paragraph(
        'The SELECT statement is the main command taught under DQL. It allows us to retrieve all columns, selected columns or calculated values from a table.'
      )
    ),

    section(
      'SELECT statement',
      code(`SELECT column_name
FROM table_name;`),
      paragraph(
        'SELECT specifies the columns or expressions to return. FROM specifies the table from which the data is retrieved.'
      )
    ),

    section(
      'Retrieve all columns',
      code(`SELECT *
FROM employees;`),
      paragraph(
        'The asterisk (*) selects all columns from the employees table.'
      )
    ),

    section(
      'Retrieve selected columns',
      code(`SELECT employee_name, salary
FROM employees;`),
      paragraph(
        'Only employee_name and salary appear in the query result. Other columns in the table are not included.'
      )
    ),

    section(
      'Retrieve rows using a condition',
      code(`SELECT employee_name, salary
FROM employees
WHERE salary > 50000;`),
      paragraph(
        'The WHERE clause filters rows. This query returns only employees whose salary is greater than 50000.'
      )
    ),

    section(
      'Important points',
      list([
        'SELECT retrieves data; it does not insert, update or delete stored rows.',
        'The FROM clause identifies the source table or relation.',
        'WHERE is used to filter rows when a condition is required.',
        'ORDER BY sorts the returned rows.',
        'Without ORDER BY, do not assume a particular row order.',
      ])
    )
  ),

  // 03 — DDL
  lesson(
    'ddl',

    section(
      'What is DDL?',
      paragraph(
        'DDL stands for Data Definition Language. It contains statements used to create, change and remove database objects such as tables, views and schemas.'
      ),
      paragraph(
        'DDL mainly deals with the structure of the database rather than individual records.'
      )
    ),

    section(
      'CREATE',
      paragraph(
        'CREATE is used to create a database object. For example, CREATE TABLE creates a new table with the specified columns, data types and constraints.'
      ),
      code(`CREATE TABLE employees (
    employee_id INTEGER PRIMARY KEY,
    employee_name VARCHAR(100),
    salary NUMERIC(10, 2)
);`)
    ),

    section(
      'ALTER',
      paragraph(
        'ALTER is used to change the definition of an existing database object. ALTER TABLE can add, change or remove columns and constraints.'
      ),
      code(`-- Add a column
ALTER TABLE employees
ADD COLUMN department VARCHAR(50);

-- Change a column data type
ALTER TABLE employees
ALTER COLUMN salary TYPE NUMERIC(12, 2);`)
    ),

    section(
      'RENAME',
      paragraph(
        'RENAME means changing the name of an existing database object or one of its parts.'
      ),
      paragraph(
        'In PostgreSQL, table and column renaming are performed using ALTER TABLE. PostgreSQL does not have a standalone RENAME SQL command.'
      ),
      code(`-- Rename a table
ALTER TABLE employees
RENAME TO staff;

-- Rename a column
ALTER TABLE staff
RENAME COLUMN employee_name TO full_name;`)
    ),

    section(
      'TRUNCATE',
      paragraph(
        'TRUNCATE removes all rows from a table while keeping the table structure. It does not remove the table itself.'
      ),
      code(`TRUNCATE TABLE staff;`),
      paragraph(
        'TRUNCATE does not support a WHERE condition. Use DELETE when only selected rows must be removed.'
      ),
      paragraph(
        'In PostgreSQL, TRUNCATE can be rolled back when it is executed inside a transaction that is later rolled back.'
      )
    ),

    section(
      'DROP',
      paragraph(
        'DROP removes a database object. DROP TABLE removes the table definition and its stored rows.'
      ),
      code(`DROP TABLE staff;`),
      paragraph(
        'After a table is dropped, it is no longer available as a table in the database.'
      )
    ),

    section(
      'DDL command comparison',
      table(
        ['Command', 'What it does'],
        [
          ['CREATE', 'Creates a database object.'],
          ['ALTER', 'Changes an existing object.'],
          ['RENAME', 'Changes an object name; PostgreSQL uses ALTER ... RENAME.'],
          ['TRUNCATE', 'Removes all rows but keeps the table.'],
          ['DROP', 'Removes the database object itself.'],
        ]
      )
    )
  ),

  // 04 — DML
  lesson(
    'dml',

    section(
      'What is DML?',
      paragraph(
        'DML stands for Data Manipulation Language. It contains statements used to add, modify and remove records stored in database tables.'
      ),
      paragraph(
        'In the common classification used here, INSERT, UPDATE and DELETE are DML statements.'
      )
    ),

    section(
      'INSERT',
      paragraph(
        'INSERT is used to add new rows to a table.'
      ),
      code(`-- Insert values for all columns
INSERT INTO employees
VALUES (101, 'Ravi', 60000);

-- Insert values for selected columns
INSERT INTO employees (employee_id, employee_name)
VALUES (102, 'Priya');`),
      paragraph(
        'When selected column names are provided, values must be supplied in the corresponding order. Columns not included receive their default value or NULL when allowed.'
      )
    ),

    section(
      'UPDATE',
      paragraph(
        'UPDATE is used to modify existing rows in a table. SET specifies the columns and their new values.'
      ),
      code(`UPDATE employees
SET salary = 65000
WHERE employee_id = 101;`),
      paragraph(
        'The WHERE condition selects which rows should be updated.'
      ),
      code(`-- Update every row
UPDATE employees
SET salary = salary + 1000;`),
      paragraph(
        'When WHERE is omitted, every row in the table is updated. Check the condition carefully before running an UPDATE.'
      )
    ),

    section(
      'DELETE',
      paragraph(
        'DELETE is used to remove rows from a table. WHERE can be used to select the rows to remove.'
      ),
      code(`DELETE FROM employees
WHERE employee_id = 101;`),
      paragraph(
        'This statement deletes the row whose employee_id is 101. Other rows remain unchanged.'
      ),
      code(`-- Delete every row
DELETE FROM employees;`),
      paragraph(
        'When WHERE is omitted, every row is deleted. The table structure remains.'
      )
    ),

    section(
      'INSERT, UPDATE and DELETE comparison',
      table(
        ['Command', 'Purpose', 'Effect'],
        [
          ['INSERT', 'Add records.', 'Creates new rows.'],
          ['UPDATE', 'Modify records.', 'Changes values in existing rows.'],
          ['DELETE', 'Remove records.', 'Deletes selected rows or all rows.'],
        ]
      )
    ),

    section(
      'Important points',
      list([
        'DML works with records stored in tables.',
        'INSERT adds new rows.',
        'UPDATE changes existing values.',
        'DELETE removes rows.',
        'Always verify the WHERE condition before UPDATE or DELETE.',
        'In PostgreSQL, these changes can be controlled using transactions.',
      ])
    )
  ),

  // 05 — TCL
  lesson(
    'tcl',

    section(
      'What is TCL?',
      paragraph(
        'TCL stands for Transaction Control Language. It is used to manage transactions and control when changes made by a transaction are saved or undone.'
      ),
      paragraph(
        'A transaction is a group of database operations treated as one unit of work.'
      )
    ),

    section(
      'COMMIT',
      paragraph(
        'COMMIT successfully ends the current transaction and makes its changes permanent.'
      ),
      code(`BEGIN;

UPDATE employees
SET salary = 65000
WHERE employee_id = 101;

COMMIT;`),
      paragraph(
        'After COMMIT succeeds, the transaction is completed.'
      )
    ),

    section(
      'ROLLBACK',
      paragraph(
        'ROLLBACK aborts the current transaction and discards changes made by that transaction that have not been committed.'
      ),
      code(`BEGIN;

DELETE FROM employees
WHERE employee_id = 101;

ROLLBACK;`),
      paragraph(
        'The DELETE operation is undone because the transaction was rolled back.'
      )
    ),

    section(
      'SAVEPOINT',
      paragraph(
        'SAVEPOINT creates a named point inside a transaction. It allows us to undo operations performed after that point without rolling back the entire transaction.'
      ),
      code(`BEGIN;

INSERT INTO employees
VALUES (201, 'Anita', 50000);

SAVEPOINT before_salary_update;

UPDATE employees
SET salary = 70000
WHERE employee_id = 201;

ROLLBACK TO SAVEPOINT before_salary_update;

COMMIT;`),
      paragraph(
        'The INSERT remains part of the transaction and is committed. The UPDATE is undone because it was performed after the savepoint.'
      )
    ),

    section(
      'Transaction sequence',
      table(
        ['Command', 'Purpose'],
        [
          ['BEGIN', 'Starts a transaction block in PostgreSQL.'],
          ['SAVEPOINT', 'Creates a point inside the transaction.'],
          ['ROLLBACK TO SAVEPOINT', 'Undoes changes after a named savepoint.'],
          ['COMMIT', 'Successfully completes the transaction.'],
          ['ROLLBACK', 'Aborts the current transaction.'],
        ]
      ),
      paragraph(
        'BEGIN is commonly used with TCL examples in PostgreSQL. Your classroom command list focuses on COMMIT, ROLLBACK and SAVEPOINT.'
      )
    ),

    section(
      'Important points',
      list([
        'COMMIT saves the transaction changes.',
        'ROLLBACK undoes uncommitted transaction changes.',
        'SAVEPOINT allows partial rollback.',
        'ROLLBACK TO SAVEPOINT does not end the entire transaction.',
        'A transaction should be completed with COMMIT or ROLLBACK.',
      ])
    )
  ),

  // 06 — DCL
  lesson(
    'dcl',

    section(
      'What is DCL?',
      paragraph(
        'DCL stands for Data Control Language. It is used to manage permissions that determine what database users or roles are allowed to do.'
      ),
      paragraph(
        'For example, one role may be allowed to read a table, while another role may be allowed to insert or update records.'
      )
    ),

    section(
      'GRANT',
      paragraph(
        'GRANT is used to give privileges to a database role or user.'
      ),
      code(`GRANT SELECT
ON employees
TO analyst;`),
      paragraph(
        'This grants the analyst role permission to retrieve rows from the employees table, assuming that the role exists and the grant is permitted.'
      )
    ),

    section(
      'Common privileges',
      table(
        ['Privilege', 'Purpose'],
        [
          ['SELECT', 'Read data from a table.'],
          ['INSERT', 'Insert new rows.'],
          ['UPDATE', 'Modify existing rows.'],
          ['DELETE', 'Delete rows.'],
          ['TRUNCATE', 'Empty a table.'],
          ['REFERENCES', 'Create foreign key references to a table.'],
          ['ALL PRIVILEGES', 'Grant all available privileges for the specified object.'],
        ]
      )
    ),

    section(
      'REVOKE',
      paragraph(
        'REVOKE is used to remove privileges that were previously granted.'
      ),
      code(`REVOKE SELECT
ON employees
FROM analyst;`),
      paragraph(
        'This removes the SELECT privilege granted to analyst on employees, subject to the applicable ownership and grant rules.'
      )
    ),

    section(
      'GRANT and REVOKE comparison',
      table(
        ['Command', 'Purpose'],
        [
          ['GRANT', 'Gives a privilege.'],
          ['REVOKE', 'Removes a previously granted privilege.'],
        ]
      )
    ),

    section(
      'Important points',
      list([
        'Privileges control what a role can do.',
        'GRANT gives specified privileges.',
        'REVOKE removes specified privileges.',
        'The role must exist before privileges can be granted to it.',
        'Object ownership and grant options affect who can grant or revoke privileges.',
      ])
    )
  ),
]
