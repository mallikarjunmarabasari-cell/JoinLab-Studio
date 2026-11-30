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

export const chapter11Lessons = [
  lesson(
    'postgresql-overview',
    section(
      'Introduction to PostgreSQL',
      paragraph(
        'PostgreSQL is an open-source object-relational database management system. It uses SQL for defining, querying, and modifying data. It also provides advanced database features such as custom data types, arrays, JSON support, functions, triggers, and transaction processing.'
      )
    ),
    section(
      'Important characteristics',
      list([
        'Uses a relational model with tables, rows, columns, keys, and constraints.',
        'Supports SQL and additional PostgreSQL-specific features.',
        'Provides transaction processing with ACID properties.',
        'Uses Multi-Version Concurrency Control (MVCC) to manage concurrent access to data.',
        'Supports extensibility through user-defined functions, data types, operators, and extensions.',
        'Supports indexes, views, common table expressions, and window functions.',
        'Runs on major operating systems and provides client interfaces for many programming languages.',
      ])
    ),
    section(
      'PostgreSQL and SQL',
      paragraph(
        'SQL is the language used to communicate with a database. PostgreSQL is the database management system that processes SQL statements and manages database objects and stored data.'
      ),
      table(
        ['SQL', 'PostgreSQL'],
        [
          ['Database language.', 'Database management system.'],
          ['Defines statements such as SELECT, INSERT, UPDATE, and CREATE TABLE.', 'Executes SQL and manages data, transactions, users, and database objects.'],
          ['Has standardized syntax and database-specific extensions.', 'Implements SQL standards and provides PostgreSQL-specific features.'],
        ]
      )
    ),
    section(
      'Where PostgreSQL is used',
      list([
        'Web and mobile application backends.',
        'Business and transactional applications.',
        'Reporting and analytical workloads.',
        'Geospatial applications through extensions such as PostGIS.',
        'Applications that need relational data together with JSON documents or other specialized types.',
      ])
    ),
    section(
      'PostgreSQL in SQLDesk',
      paragraph(
        'SQLDesk uses PGlite, an embedded PostgreSQL engine that runs inside the browser. It provides a PostgreSQL-compatible SQL learning environment without requiring a separate database server for ordinary local practice. Its browser-based environment has different file-system and administration capabilities from a server installation.'
      )
    )
  ),

  lesson(
    'postgresql-schemas',
    section(
      'Schemas',
      paragraph(
        'A schema is a namespace inside a PostgreSQL database. It groups database objects such as tables, views, sequences, functions, and data types. Schemas help organize objects and avoid naming conflicts.'
      ),
      code(`CREATE SCHEMA school;

CREATE TABLE school.students (
    student_id INTEGER PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL
);`)
    ),
    section(
      'Database, schema, and table',
      table(
        ['Object', 'Purpose'],
        [
          ['Database', 'Contains schemas and other database-level objects.'],
          ['Schema', 'Groups named objects within one database.'],
          ['Table', 'Stores rows and columns within a schema.'],
        ]
      ),
      paragraph(
        'A schema is not the same as a database. PostgreSQL schemas are not nested like folders, and objects in different schemas can have the same name.'
      )
    ),
    section(
      'Qualified and unqualified names',
      paragraph(
        'A qualified name includes the schema name followed by the object name. An unqualified name contains only the object name.'
      ),
      code(`-- Qualified name
SELECT *
FROM school.students;

-- Unqualified name
SELECT *
FROM students;`)
    ),
    section(
      'The public schema',
      paragraph(
        'Every new PostgreSQL database normally contains a schema named public. When an object is created without a schema prefix, PostgreSQL uses the current schema determined by the search path.'
      )
    ),
    section(
      'The search_path setting',
      paragraph(
        'search_path determines which schemas PostgreSQL checks when resolving unqualified object names. The first applicable schema in the path is also the default location for creating unqualified objects.'
      ),
      code(`SHOW search_path;

SET search_path TO school, public;

SELECT *
FROM students;`)
    ),
    section(
      'Schema privileges',
      paragraph(
        'USAGE allows a role to access objects in a schema, subject to privileges on those objects. CREATE allows a role to create objects in that schema.'
      ),
      code(`GRANT USAGE ON SCHEMA school TO analyst;
GRANT CREATE ON SCHEMA school TO developer;`)
    ),
    section(
      'Important security point',
      paragraph(
        'A schema included in search_path can affect how unqualified names are resolved. Avoid placing schemas writable by untrusted users into a privileged user’s search path. Use schema-qualified names when the exact object matters.'
      )
    )
  ),

  lesson(
    'postgresql-data-types',
    section(
      'PostgreSQL data types',
      paragraph(
        'A data type defines what kind of value a column can store. PostgreSQL provides built-in types for numbers, text, dates, Boolean values, binary data, arrays, JSON documents, network addresses, and more.'
      )
    ),
    section(
      'Numeric types',
      table(
        ['Type', 'Purpose'],
        [
          ['SMALLINT', 'Small-range whole numbers.'],
          ['INTEGER', 'Standard whole numbers.'],
          ['BIGINT', 'Large-range whole numbers.'],
          ['NUMERIC(p, s)', 'Exact decimal values with selected precision and scale.'],
          ['REAL', 'Inexact floating-point values.'],
          ['DOUBLE PRECISION', 'Higher-precision inexact floating-point values.'],
          ['SMALLSERIAL, SERIAL, BIGSERIAL', 'Convenience types that create integer columns backed by sequences.'],
        ]
      )
    ),
    section(
      'Character and Boolean types',
      table(
        ['Type', 'Purpose'],
        [
          ['CHAR(n)', 'Fixed-length, blank-padded character value.'],
          ['VARCHAR(n)', 'Variable-length character value with a limit.'],
          ['TEXT', 'Variable-length text without a declared length limit.'],
          ['BOOLEAN', 'Stores TRUE, FALSE, or NULL.'],
        ]
      )
    ),
    section(
      'Date, time, and other types',
      table(
        ['Type', 'Purpose'],
        [
          ['DATE', 'Calendar date.'],
          ['TIME', 'Time of day.'],
          ['TIMESTAMP', 'Date and time without time-zone handling.'],
          ['TIMESTAMPTZ', 'Timestamp with time-zone-aware handling.'],
          ['INTERVAL', 'Time span or duration.'],
          ['UUID', 'Universally unique identifier.'],
          ['BYTEA', 'Binary data.'],
          ['JSON / JSONB', 'JSON document data.'],
          ['INET / CIDR', 'IP addresses and networks.'],
        ]
      )
    ),
    section(
      'Choosing an appropriate type',
      code(`CREATE TABLE product_types_demo (
    product_id INTEGER PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    price NUMERIC(10, 2),
    is_available BOOLEAN DEFAULT TRUE,
    created_on DATE,
    reference_id UUID
);`)
    ),
    section(
      'Important points',
      list([
        'Use NUMERIC for exact decimal values such as financial amounts.',
        'REAL and DOUBLE PRECISION use approximate floating-point representation.',
        'Use BIGINT when an integer range may exceed INTEGER.',
        'Use TEXT or VARCHAR according to the required length rule.',
        'A data type does not replace constraints such as NOT NULL, UNIQUE, or CHECK.',
        'PostgreSQL supports user-defined types as well as built-in types.',
      ])
    )
  ),

  lesson(
    'postgresql-dates-and-intervals',
    section(
      'Dates, timestamps, and intervals',
      paragraph(
        'PostgreSQL provides separate data types for calendar dates, time values, timestamps, and durations. Choosing the correct type is important for storing and calculating time-related information.'
      )
    ),
    section(
      'Date and time types',
      table(
        ['Type', 'Meaning'],
        [
          ['DATE', 'Calendar date without a time of day.'],
          ['TIME', 'Time of day without a date.'],
          ['TIME WITH TIME ZONE', 'Time of day with time-zone information.'],
          ['TIMESTAMP WITHOUT TIME ZONE', 'Date and time without time-zone conversion.'],
          ['TIMESTAMP WITH TIME ZONE', 'An instant handled with time-zone awareness; commonly written as TIMESTAMPTZ.'],
          ['INTERVAL', 'A duration expressed in units such as days, hours, months, or years.'],
        ]
      )
    ),
    section(
      'DATE examples',
      code(`SELECT
    DATE '2026-11-30' AS today,
    DATE '2026-11-30' + 7 AS next_week;`)
    ),
    section(
      'TIMESTAMP examples',
      code(`SELECT
    TIMESTAMP '2026-11-30 10:30:00' AS local_timestamp,
    TIMESTAMPTZ '2026-11-30 10:30:00+05:30' AS zoned_timestamp;`)
    ),
    section(
      'TIMESTAMP and TIMESTAMPTZ',
      paragraph(
        'TIMESTAMP WITHOUT TIME ZONE stores date and time fields without associating them with a time zone. TIMESTAMPTZ represents an instant; PostgreSQL converts input to an internal time-zone-independent representation and displays it using the session time zone. It does not preserve the original zone name supplied with the input.'
      )
    ),
    section(
      'INTERVAL examples',
      code(`SELECT
    INTERVAL '3 days' AS three_days,
    INTERVAL '2 hours 30 minutes' AS duration,
    DATE '2026-11-30' + INTERVAL '2 days' AS future_timestamp;`)
    ),
    section(
      'Date and time calculations',
      code(`-- Days between two dates
SELECT DATE '2026-12-10' - DATE '2026-12-01' AS day_difference;

-- Add one month to a date
SELECT DATE '2026-11-30' + INTERVAL '1 month';

-- Find an age-like interval
SELECT AGE(
    DATE '2026-11-30',
    DATE '2000-01-01'
);`)
    ),
    section(
      'Current date and time',
      code(`SELECT
    CURRENT_DATE,
    CURRENT_TIME,
    CURRENT_TIMESTAMP,
    NOW(),
    CLOCK_TIMESTAMP();`)
    ),
    section(
      'Important points',
      list([
        'CURRENT_DATE returns a DATE value.',
        'CURRENT_TIMESTAMP and NOW() return the start time of the current transaction.',
        'CLOCK_TIMESTAMP() reports the actual current clock time and can change during a statement.',
        'An INTERVAL represents a duration, not a fixed calendar date.',
        'A month does not contain a fixed number of days.',
        'Use TIMESTAMPTZ for values that represent real-world instants across time zones.',
      ])
    )
  ),

  lesson(
    'identity-columns-and-sequences',
    section(
      'Identity columns and sequences',
      paragraph(
        'PostgreSQL can generate numeric values automatically using identity columns or sequences. These features are commonly used to generate identifiers for new rows.'
      )
    ),
    section(
      'Identity columns',
      paragraph(
        'An identity column is declared with GENERATED ALWAYS AS IDENTITY or GENERATED BY DEFAULT AS IDENTITY. PostgreSQL associates a sequence with the column and obtains a value when a row is inserted without an explicit value.'
      ),
      code(`CREATE TABLE identity_demo (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

INSERT INTO identity_demo (name)
VALUES ('Asha'), ('Kiran')
RETURNING id, name;`)
    ),
    section(
      'ALWAYS versus BY DEFAULT',
      table(
        ['GENERATED ALWAYS', 'GENERATED BY DEFAULT'],
        [
          ['Normally rejects an explicitly supplied value for the identity column.', 'Uses an explicitly supplied value when one is provided.'],
          ['An explicit value can be accepted with OVERRIDING SYSTEM VALUE in INSERT.', 'The sequence-generated value is used when the column value is omitted or DEFAULT is supplied.'],
          ['Useful when the database should control the identifier.', 'Useful when normal automatic generation is needed but explicit values may also be imported.'],
        ]
      )
    ),
    section(
      'SERIAL types',
      paragraph(
        'SERIAL, BIGSERIAL, and SMALLSERIAL are PostgreSQL convenience types. They create an integer column with a sequence-backed default. SERIAL is not a separate true data type in the same sense as INTEGER. Identity columns are the SQL-standard approach for new table designs.'
      ),
      code(`-- Older convenience form
CREATE TABLE serial_demo (
    id SERIAL PRIMARY KEY,
    name TEXT
);

-- Identity form
CREATE TABLE identity_demo2 (
    id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    name TEXT
);`)
    ),
    section(
      'Creating a sequence directly',
      code(`CREATE SEQUENCE invoice_number_seq
START WITH 1001
INCREMENT BY 1;

SELECT nextval('invoice_number_seq');

SELECT currval('invoice_number_seq');

SELECT setval('invoice_number_seq', 2000);`)
    ),
    section(
      'Sequence functions',
      table(
        ['Function', 'Purpose'],
        [
          ['nextval(sequence_name)', 'Advances the sequence and returns a new value.'],
          ['currval(sequence_name)', 'Returns the value most recently obtained by nextval in the current session.'],
          ['setval(sequence_name, value)', 'Sets the sequence value.'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        'An identity column is automatically NOT NULL.',
        'Identity generation alone does not guarantee uniqueness; use PRIMARY KEY or UNIQUE when uniqueness is required.',
        'Sequence values are not rolled back when a transaction fails or is rolled back.',
        'Gaps can occur because of rollbacks, caching, or unused generated values.',
        'Do not use a sequence when strictly gapless numbering is a requirement.',
        'Use RETURNING to retrieve a generated identifier after INSERT.',
      ])
    )
  ),

  lesson(
    'postgresql-arrays',
    section(
      'Array data types',
      paragraph(
        'An array stores multiple values of the same element type in one column or expression. PostgreSQL supports arrays of built-in, user-defined, and enum types.'
      ),
      code(`SELECT ARRAY[10, 20, 30] AS numbers;

SELECT ARRAY['SQL', 'Python', 'Java'] AS skills;`)
    ),
    section(
      'Declaring an array column',
      code(`CREATE TABLE array_demo (
    id INTEGER PRIMARY KEY,
    tags TEXT[],
    scores INTEGER[]
);

INSERT INTO array_demo (id, tags, scores)
VALUES (
    1,
    ARRAY['database', 'sql'],
    ARRAY[85, 90, 95]
);`)
    ),
    section(
      'Accessing array elements',
      paragraph(
        'PostgreSQL arrays normally use one-based subscripts. The first element is accessed with index 1. Arrays can also have non-default lower bounds, so inspect the actual bounds when working with arrays created using custom subscripts.'
      ),
      code(`SELECT
    tags[1] AS first_tag,
    scores[2] AS second_score
FROM array_demo;`)
    ),
    section(
      'Array slicing',
      code(`SELECT ARRAY([10, 20, 30, 40])[1:3] AS first_three;`),
      paragraph(
        'A slice retrieves a range of array elements. The lower and upper indexes are included in the slice.'
      )
    ),
    section(
      'Array information and functions',
      code(`SELECT
    ARRAY_LENGTH(ARRAY[10, 20, 30], 1) AS element_count,
    CARDINALITY(ARRAY[10, 20, 30]) AS total_elements,
    ARRAY_DIMS(ARRAY[10, 20, 30]) AS dimensions;`)
    ),
    section(
      'Array operators',
      table(
        ['Operator', 'Purpose'],
        [
          ['@>', 'Checks whether the left array contains the right array.'],
          ['<@', 'Checks whether the left array is contained in the right array.'],
          ['&&', 'Checks whether two arrays overlap.'],
          ['||', 'Concatenates arrays or appends compatible elements.'],
        ]
      ),
      code(`SELECT ARRAY[1, 2, 3] @> ARRAY[2, 3] AS contains_values;

SELECT ARRAY[1, 2, 3] && ARRAY[3, 4] AS overlaps;`)
    ),
    section(
      'Searching array values',
      code(`SELECT *
FROM array_demo
WHERE 'sql' = ANY(tags);`)
    ),
    section(
      'Important points',
      list([
        'Array elements share the same element data type.',
        'The default first subscript is 1, not 0.',
        'Array columns can make some multi-value operations convenient.',
        'Arrays are not always a good replacement for a related child table.',
        'Use a normalized child table when individual array elements need their own relationships, constraints, or independent records.',
      ])
    )
  ),

  lesson(
    'json-and-jsonb',
    section(
      'JSON and JSONB',
      paragraph(
        'JSON and JSONB are PostgreSQL data types for storing JSON documents. They are useful when a record contains structured information that does not fit naturally into a fixed set of relational columns.'
      )
    ),
    section(
      'JSON versus JSONB',
      table(
        ['JSON', 'JSONB'],
        [
          ['Stores an exact copy of the input JSON text.', 'Stores a decomposed binary representation.'],
          ['Preserves input whitespace and object-key order.', 'Does not preserve insignificant whitespace or object-key order.'],
          ['Retains duplicate object keys in the stored input text.', 'Keeps only the last value when duplicate object keys are supplied.'],
          ['Must be reparsed for processing.', 'Usually faster for repeated processing and supports indexing.'],
        ]
      )
    ),
    section(
      'Creating a JSONB column',
      code(`CREATE TABLE books_demo (
    id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    client TEXT NOT NULL,
    data JSONB NOT NULL
);

INSERT INTO books_demo (client, data)
VALUES (
    'Asha',
    '{"title": "Database Systems", "author": {"name": "Ravi"}}'
);`)
    ),
    section(
      'Reading JSON values',
      paragraph(
        'The -> operator retrieves a JSON or JSONB value. The ->> operator retrieves the selected value as text.'
      ),
      code(`SELECT
    data -> 'title' AS title_json,
    data ->> 'title' AS title_text,
    data -> 'author' ->> 'name' AS author_name
FROM books_demo;`)
    ),
    section(
      'Nested JSON paths',
      code(`SELECT
    data #> '{author,name}' AS author_json,
    data #>> '{author,name}' AS author_text
FROM books_demo;`)
    ),
    section(
      'Updating JSONB values',
      code(`UPDATE books_demo
SET data = jsonb_set(
    data,
    '{author,name}',
    '"Meera"'::jsonb
)
WHERE id = 1;

SELECT data
FROM books_demo
WHERE id = 1;`)
    ),
    section(
      'JSONB containment',
      code(`SELECT *
FROM books_demo
WHERE data @> '{"title": "Database Systems"}'::jsonb;`)
    ),
    section(
      'Important points',
      list([
        'PostgreSQL validates values stored in JSON and JSONB against JSON syntax.',
        'JSON is useful when preserving the original JSON text matters.',
        'JSONB is often preferred for querying and indexing JSON documents.',
        'The -> operator returns JSON or JSONB; ->> returns text.',
        'The @> operator checks JSONB containment.',
        'JSONB supports GIN indexes for suitable queries.',
        'SQL NULL and the JSON value null are different concepts.',
        'Use ordinary relational columns for values that need strong relational constraints and frequent joins.',
      ])
    )
  ),

  lesson(
    'coalesce-function',
    section(
      'COALESCE',
      paragraph(
        'COALESCE returns the first argument that is not NULL. If every argument is NULL, it returns NULL. It is commonly used to provide a fallback value when data is missing.'
      ),
      code(`SELECT COALESCE(NULL, NULL, 'First available value', 'Later value');`)
    ),
    section(
      'COALESCE with a table column',
      code(`SELECT
    name,
    bonus,
    COALESCE(bonus, 0) AS displayed_bonus
FROM employees;`)
    ),
    section(
      'COALESCE with multiple fallback values',
      code(`SELECT COALESCE(
    preferred_name,
    full_name,
    'Unknown'
) AS display_name
FROM contacts;`)
    ),
    section(
      'COALESCE with calculations',
      code(`SELECT
    name,
    salary + COALESCE(bonus, 0) AS total_compensation
FROM employees;`)
    ),
    section(
      'COALESCE and NVL',
      table(
        ['COALESCE', 'NVL'],
        [
          ['SQL-standard conditional expression supported by PostgreSQL.', 'Oracle-specific function.'],
          ['Accepts two or more arguments.', 'Accepts two arguments.'],
          ['Returns the first non-NULL argument.', 'Returns the first argument when not NULL, otherwise the second.'],
          ['Use this in PostgreSQL.', 'Do not use NVL as a built-in PostgreSQL function.'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        'COALESCE returns the first non-NULL argument from left to right.',
        'All arguments must be convertible to a common result type.',
        'It evaluates only as many arguments as needed to find the first non-NULL value.',
        'COALESCE does not change the stored value in the original table.',
        'In PostgreSQL, COALESCE is a conditional expression, not an ordinary function that can be called with VARIADIC arguments.',
      ])
    )
  ),

  lesson(
    'insert-returning',
    section(
      'INSERT with RETURNING',
      paragraph(
        'PostgreSQL supports a RETURNING clause with INSERT. It returns values from rows that were successfully inserted. This is useful when the database generates values such as identity identifiers or default timestamps.'
      ),
      code(`CREATE TABLE returning_demo (
    id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO returning_demo (name)
VALUES ('Asha')
RETURNING id, name, created_at;`)
    ),
    section(
      'Returning all columns',
      code(`INSERT INTO returning_demo (name)
VALUES ('Kiran')
RETURNING *;`)
    ),
    section(
      'Returning calculated values',
      code(`INSERT INTO returning_demo (name)
VALUES ('Meera')
RETURNING id, UPPER(name) AS uppercase_name;`)
    ),
    section(
      'Why RETURNING is useful',
      list([
        'Retrieves generated identifiers without running a separate SELECT.',
        'Returns default values assigned by the database.',
        'Can return expressions based on the inserted row.',
        'Works with INSERT, UPDATE, and DELETE as well as certain other data-modifying statements.',
        'Can be used with ON CONFLICT DO UPDATE to return values from rows actually inserted or updated.',
      ])
    ),
    section(
      'Important points',
      list([
        'RETURNING is a PostgreSQL extension to the SQL INSERT command.',
        'Only rows successfully inserted or updated by the command are returned.',
        'The user needs appropriate SELECT privileges for columns referenced by RETURNING.',
        'RETURNING avoids an extra query to retrieve a generated value.',
      ])
    )
  ),

  lesson(
    'on-conflict',
    section(
      'ON CONFLICT',
      paragraph(
        'ON CONFLICT specifies what PostgreSQL should do when an INSERT would violate a unique constraint or unique index. It is commonly used to implement an UPSERT operation: insert a row if it does not exist, or update an existing row when a conflict occurs.'
      )
    ),
    section(
      'ON CONFLICT DO NOTHING',
      paragraph(
        'DO NOTHING skips the conflicting row instead of raising a unique-constraint violation.'
      ),
      code(`CREATE TABLE users_demo (
    user_id INTEGER PRIMARY KEY,
    username TEXT UNIQUE NOT NULL
);

INSERT INTO users_demo (user_id, username)
VALUES (1, 'asha');

INSERT INTO users_demo (user_id, username)
VALUES (1, 'asha')
ON CONFLICT (user_id) DO NOTHING;`)
    ),
    section(
      'ON CONFLICT DO UPDATE',
      paragraph(
        'DO UPDATE changes an existing row when the specified conflict occurs. The special EXCLUDED table reference represents the row that PostgreSQL attempted to insert.'
      ),
      code(`CREATE TABLE product_stock (
    product_id INTEGER PRIMARY KEY,
    product_name TEXT NOT NULL,
    quantity INTEGER NOT NULL
);

INSERT INTO product_stock (product_id, product_name, quantity)
VALUES (1, 'Keyboard', 10);

INSERT INTO product_stock (product_id, product_name, quantity)
VALUES (1, 'Keyboard', 15)
ON CONFLICT (product_id)
DO UPDATE SET
    quantity = EXCLUDED.quantity,
    product_name = EXCLUDED.product_name
RETURNING *;`)
    ),
    section(
      'Updating only under a condition',
      code(`INSERT INTO product_stock (product_id, product_name, quantity)
VALUES (1, 'Keyboard', 20)
ON CONFLICT (product_id)
DO UPDATE SET quantity = EXCLUDED.quantity
WHERE product_stock.quantity < EXCLUDED.quantity
RETURNING *;`)
    ),
    section(
      'Conflict targets',
      list([
        'A conflict target can identify columns or an eligible constraint.',
        'A matching unique constraint or unique index must exist for the conflict to be handled.',
        'The conflict action can be DO NOTHING or DO UPDATE.',
        'EXCLUDED refers to the proposed row that was not inserted because of the conflict.',
        'The WHERE condition on DO UPDATE can prevent an update when the condition is false.',
      ])
    ),
    section(
      'Important points',
      list([
        'ON CONFLICT is PostgreSQL-specific INSERT functionality.',
        'It handles conflicts associated with unique or exclusion constraints as supported by the command.',
        'It is not a replacement for every kind of integrity constraint error.',
        'DO UPDATE requires the necessary INSERT, UPDATE, and SELECT privileges.',
        'Use a suitable unique key as the conflict target.',
      ])
    )
  ),

  lesson(
    'copy-command',
    section(
      'COPY command',
      paragraph(
        'COPY is PostgreSQL’s bulk data transfer command. It moves data between a table and a file or between the database connection and the client using standard input or output. It is commonly used to import or export CSV and other tabular data.'
      )
    ),
    section(
      'COPY FROM',
      paragraph(
        'COPY FROM loads data from a source into a table. When a file path is provided, the PostgreSQL server reads the file from its own file system.'
      ),
      code(`COPY import_demo (id, name)
FROM '/var/lib/postgresql/import/people.csv'
WITH (FORMAT CSV, HEADER TRUE);`)
    ),
    section(
      'COPY TO',
      paragraph(
        'COPY TO exports data from a table or query to a destination file or standard output.'
      ),
      code(`COPY employees (empid, name, department)
TO '/var/lib/postgresql/export/employees.csv'
WITH (FORMAT CSV, HEADER TRUE);`)
    ),
    section(
      'COPY with STDIN and STDOUT',
      paragraph(
        'STDIN and STDOUT transfer data through the client connection instead of asking the server to open a file path.'
      ),
      code(`COPY import_demo (id, name)
FROM STDIN
WITH (FORMAT CSV, HEADER TRUE);`),
      paragraph(
        'A client must support the COPY data-transfer protocol to send the data rows after this statement. A generic SQL editor may not provide this interaction.'
      )
    ),
    section(
      'CSV options',
      table(
        ['Option', 'Purpose'],
        [
          ['FORMAT CSV', 'Uses comma-separated value format.'],
          ['HEADER TRUE', 'Treats the first CSV row as column headings during import or writes headings during export.'],
          ['DELIMITER', 'Specifies the field separator.'],
          ['QUOTE', 'Specifies the character used to quote CSV fields.'],
          ['ENCODING', 'Specifies the data encoding.'],
        ]
      )
    ),
    section(
      'COPY and psql \\copy',
      table(
        ['COPY', 'psql \\copy'],
        [
          ['Server-side file operation when a file path is supplied.', 'Client-side file operation handled by psql.'],
          ['The server must be able to access the file.', 'The local client process must be able to access the file.'],
          ['Server file privileges may be required.', 'Uses the client user’s local file access.'],
          ['SQL command.', 'psql client meta-command.'],
        ]
      )
    ),
    section(
      'Security and permissions',
      paragraph(
        'Server-side COPY file access can expose data from the server file system or allow writing to it. File access and COPY PROGRAM are restricted to superusers or specific predefined roles. Never build a COPY PROGRAM command from untrusted input.'
      )
    ),
    section(
      'Important points',
      list([
        'COPY is designed for bulk data transfer.',
        'COPY FROM appends rows to the destination table.',
        'The server interprets a file path from its own machine, not the client computer.',
        'COPY FROM invokes triggers and check constraints on the target table.',
        'COPY FROM is not supported for tables with row-level security enabled; use suitable INSERT statements instead.',
        'psql \\copy is a client command, not SQL syntax.',
        'SQLDesk runs PostgreSQL inside the browser, so do not assume a server file path can read a file from your local computer.',
      ])
    )
  ),

  lesson(
    'plpgsql-functions',
    section(
      'PL/pgSQL functions',
      paragraph(
        'PL/pgSQL is PostgreSQL’s procedural language. It extends SQL with variables, conditions, loops, exception handling, and structured blocks. It can be used to create database functions and trigger functions.'
      )
    ),
    section(
      'Basic PL/pgSQL structure',
      code(`CREATE OR REPLACE FUNCTION function_name()
RETURNS data_type
LANGUAGE plpgsql
AS $$
DECLARE
    -- Variable declarations
BEGIN
    -- Statements
    RETURN value;
END;
$$;`)
    ),
    section(
      'Example function',
      paragraph(
        'This function counts employees in the department supplied as an input parameter. It uses SELECT ... INTO to assign the query result to a PL/pgSQL variable.'
      ),
      code(`CREATE OR REPLACE FUNCTION count_department_employees(
    p_department TEXT
)
RETURNS BIGINT
LANGUAGE plpgsql
AS $$
DECLARE
    employee_count BIGINT;
BEGIN
    SELECT COUNT(*)
    INTO employee_count
    FROM employees
    WHERE department = p_department;

    RETURN employee_count;
END;
$$;

SELECT count_department_employees('IT');`)
    ),
    section(
      'PL/pgSQL block sections',
      table(
        ['Section', 'Purpose'],
        [
          ['DECLARE', 'Declares local variables and other items. It is optional.'],
          ['BEGIN', 'Starts the executable statement section.'],
          ['EXCEPTION', 'Optionally handles supported runtime errors.'],
          ['END', 'Ends the block.'],
        ]
      )
    ),
    section(
      'Conditional logic',
      code(`CREATE OR REPLACE FUNCTION salary_band(p_salary NUMERIC)
RETURNS TEXT
LANGUAGE plpgsql
AS $$
BEGIN
    IF p_salary >= 80000 THEN
        RETURN 'High';
    ELSIF p_salary >= 50000 THEN
        RETURN 'Medium';
    ELSE
        RETURN 'Entry';
    END IF;
END;
$$;`)
    ),
    section(
      'Functions and procedures',
      paragraph(
        'A function returns a value or a set of values and can be used in SQL expressions. A procedure is invoked with CALL and is designed for procedural operations. Transaction control inside procedures has specific restrictions and differs from function execution.'
      )
    ),
    section(
      'Important points',
      list([
        'PL/pgSQL is installed by default in standard PostgreSQL installations.',
        'The function is created using CREATE FUNCTION.',
        'The function must declare a return type.',
        'Use SELECT ... INTO to store query results in a PL/pgSQL variable.',
        'Use RETURN to return the required value.',
        'Use CREATE OR REPLACE FUNCTION to update an existing function definition.',
        'Avoid embedding credentials or untrusted SQL text in dynamically constructed statements.',
      ])
    )
  ),

  lesson(
    'postgresql-triggers',
    section(
      'Triggers',
      paragraph(
        'A trigger is a database object that automatically invokes a trigger function when a specified event occurs on a table or view. Triggers can be used to enforce additional rules, maintain related values, or record changes.'
      )
    ),
    section(
      'Trigger timing',
      table(
        ['Timing', 'When it runs'],
        [
          ['BEFORE', 'Before the triggering operation is carried out.'],
          ['AFTER', 'After the triggering operation completes.'],
          ['INSTEAD OF', 'Instead of the operation, typically for views.'],
        ]
      )
    ),
    section(
      'Trigger events',
      list([
        'INSERT',
        'UPDATE',
        'DELETE',
        'TRUNCATE',
      ])
    ),
    section(
      'Row-level and statement-level triggers',
      table(
        ['FOR EACH ROW', 'FOR EACH STATEMENT'],
        [
          ['Runs once for each affected row.', 'Runs once for the SQL statement.'],
          ['Can access NEW and OLD row values where applicable.', 'Does not receive NEW and OLD as individual row records.'],
          ['Useful for row validation or audit details.', 'Useful for actions that depend on the statement event as a whole.'],
        ]
      )
    ),
    section(
      'Trigger function example',
      paragraph(
        'The following function sets updated_at whenever a row is updated. A BEFORE UPDATE row trigger can change NEW before PostgreSQL stores the new row.'
      ),
      code(`CREATE TABLE trigger_demo (
    id INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    updated_at TIMESTAMPTZ
);

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at := CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;`)
    ),
    section(
      'Creating the trigger',
      code(`CREATE TRIGGER trigger_demo_set_updated_at
BEFORE UPDATE ON trigger_demo
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();`)
    ),
    section(
      'NEW and OLD',
      table(
        ['Variable', 'Meaning'],
        [
          ['NEW', 'The new row value for INSERT or UPDATE row-level triggers.'],
          ['OLD', 'The previous row value for UPDATE or DELETE row-level triggers.'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        'A PostgreSQL trigger function returns the special TRIGGER type.',
        'A trigger function has no declared SQL arguments; trigger arguments, when supplied, are accessed through trigger metadata.',
        'For a BEFORE row trigger, return NEW to continue with the modified row or return NULL to skip the row operation.',
        'For DELETE row triggers, OLD contains the row being removed.',
        'For AFTER triggers, the returned value is ignored.',
        'A trigger runs as part of the transaction that caused it to fire. If the transaction rolls back, its database changes roll back too.',
        'Use triggers only when automatic database behavior is genuinely required; do not hide ordinary application logic unnecessarily.',
      ])
    )
  ),

  lesson(
    'postgresql-roles',
    section(
      'Roles and privileges',
      paragraph(
        'PostgreSQL uses roles to manage database ownership, login access, and permissions. A role can represent a user, a group, or both. Roles are defined at the database cluster level and can own objects and receive privileges.'
      )
    ),
    section(
      'Roles with and without LOGIN',
      table(
        ['Role form', 'Purpose'],
        [
          ['LOGIN', 'Allows the role to connect as an initial database session user.'],
          ['NOLOGIN', 'Prevents the role from logging in directly; useful for group roles.'],
        ]
      ),
      code(`-- Role that can log in
CREATE ROLE app_user LOGIN;

-- Group role without direct login
CREATE ROLE app_read_only NOLOGIN;

-- Add the login role to the group role
GRANT app_read_only TO app_user;`)
    ),
    section(
      'Important role attributes',
      table(
        ['Attribute', 'Purpose'],
        [
          ['SUPERUSER', 'Bypasses most permission checks; use only when necessary.'],
          ['CREATEDB', 'Allows creating databases.'],
          ['CREATEROLE', 'Allows managing other roles within the applicable restrictions.'],
          ['LOGIN', 'Allows connecting to the database.'],
          ['INHERIT', 'Controls how privileges from role memberships are inherited by default.'],
          ['BYPASSRLS', 'Allows bypassing row-level security policies, subject to PostgreSQL rules.'],
        ]
      )
    ),
    section(
      'Privileges on database objects',
      table(
        ['Privilege', 'Purpose'],
        [
          ['CONNECT', 'Allows connecting to a database.'],
          ['USAGE', 'Allows using a schema or sequence, subject to the object type.'],
          ['CREATE', 'Allows creating objects in a schema or database, as applicable.'],
          ['SELECT', 'Allows reading table data.'],
          ['INSERT', 'Allows inserting rows.'],
          ['UPDATE', 'Allows updating permitted columns.'],
          ['DELETE', 'Allows deleting rows.'],
          ['EXECUTE', 'Allows invoking a function or procedure.'],
        ]
      )
    ),
    section(
      'Granting access',
      code(`-- Allow a role to connect
GRANT CONNECT ON DATABASE app_db TO app_user;

-- Allow access to a schema
GRANT USAGE ON SCHEMA public TO app_read_only;

-- Allow reading existing tables
GRANT SELECT ON ALL TABLES IN SCHEMA public
TO app_read_only;`)
    ),
    section(
      'Revoking privileges',
      code(`REVOKE SELECT ON ALL TABLES IN SCHEMA public
FROM app_read_only;`)
    ),
    section(
      'Privileges on future tables',
      paragraph(
        'Privileges granted on ALL TABLES IN SCHEMA apply to existing tables. ALTER DEFAULT PRIVILEGES configures grants for objects created in the future by the role that owns those defaults. Default privileges apply to objects created in the future by the role whose default privileges are being configured. They do not automatically change permissions on existing objects.'
      ),
      code(`ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT SELECT ON TABLES TO app_read_only;`)
    ),
    section(
      'Ownership and privileges',
      paragraph(
        'Ownership is different from an ordinary privilege. An object owner has inherent control over that object and can grant privileges to other roles. GRANT does not transfer ownership.'
      )
    ),
    section(
      'Security best practices',
      list([
        'Use separate roles for application access and administration.',
        'Give each role only the privileges it needs.',
        'Avoid using a superuser role for normal application operations.',
        'Do not write passwords into SQL scripts, source code, or learning examples.',
        'Use group roles to manage common permissions for several login roles.',
        'Remember that schema USAGE and table SELECT are separate permissions.',
        'Object privileges do not replace row-level security when access must be restricted to particular rows.',
      ])
    )
  ),
]
