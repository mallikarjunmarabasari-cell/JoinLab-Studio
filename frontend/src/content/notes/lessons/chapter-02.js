
const paragraph = (text) => ({ type: 'paragraph', text })

const list = (items, ordered = false) => ({
  type: 'list',
  ordered,
  items,
})

const code = (value) => ({
  type: 'code',
  language: 'sql',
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

export const chapter02Lessons = [
  // 01 — Introduction to Data Types
  lesson(
    'data-types-overview',

    section(
      'What is a data type?',
      paragraph(
        'A data type defines what kind of value a column can store. It tells the database whether a column stores text, whole numbers, decimal numbers, dates, times or another supported kind of value.'
      ),
      paragraph(
        'Every table column must have a data type. The database checks values against that type when data is inserted or updated.'
      ),
      code(`CREATE TABLE employees (
    employee_id INTEGER,
    employee_name VARCHAR(100),
    salary NUMERIC(10, 2),
    joining_date DATE
);`)
    ),

    section(
      'Why are data types important?',
      list([
        'They restrict the kind of value stored in a column.',
        'They help prevent invalid values.',
        'They define how values are stored and processed.',
        'They allow the database to perform suitable operations.',
        'They help describe the structure of a table.',
      ])
    ),

    section(
      'Common groups of data types',
      table(
        ['Group', 'Purpose', 'Examples'],
        [
          ['Character', 'Store text and characters.', 'CHAR, VARCHAR, TEXT'],
          ['Numeric', 'Store whole and decimal numbers.', 'SMALLINT, INTEGER, NUMERIC'],
          ['Date and time', 'Store dates, times and timestamps.', 'DATE, TIME, TIMESTAMP'],
          ['Boolean', 'Store true or false.', 'BOOLEAN'],
        ]
      )
    ),

    section(
      'Choose a suitable data type',
      paragraph(
        'Select a type based on the actual information a column represents. Use an integer for a whole-number identifier, a character type for a name, NUMERIC for an exact decimal amount and DATE for a calendar date.'
      ),
      code(`CREATE TABLE products (
    product_id INTEGER,
    product_name VARCHAR(150),
    price NUMERIC(10, 2),
    available BOOLEAN
);`)
    )
  ),

  // 02 — Character Data Types
  lesson(
    'character-data-types',

    section(
      'Character data types',
      paragraph(
        'Character data types store text values. Examples include names, addresses, email addresses, codes and descriptions.'
      ),
      paragraph(
        'The common character types in PostgreSQL are CHAR, VARCHAR and TEXT. Oracle also provides VARCHAR2.'
      )
    ),

    section(
      'CHAR and CHARACTER',
      paragraph(
        'CHAR is used for fixed-length character values. When a value is shorter than the declared length, PostgreSQL pads it with spaces.'
      ),
      code(`CREATE TABLE country_codes (
    code CHAR(3)
);

INSERT INTO country_codes
VALUES ('IN');`),
      paragraph(
        'The value is stored as a three-character CHAR value, with padding spaces for the unused positions. CHAR without a length is equivalent to CHAR(1) in PostgreSQL.'
      )
    ),

    section(
      'VARCHAR and CHARACTER VARYING',
      paragraph(
        'VARCHAR stores variable-length text. You may specify a maximum length, or omit it to allow strings of any length supported by PostgreSQL.'
      ),
      code(`CREATE TABLE students (
    student_name VARCHAR(100),
    email VARCHAR
);`),
      paragraph(
        'VARCHAR(100) accepts strings up to 100 characters. VARCHAR without a length does not impose a declared character limit.'
      )
    ),

    section(
      'TEXT',
      paragraph(
        'TEXT is PostgreSQL’s variable-length character type. It is useful when a column needs to store text without a declared maximum character count.'
      ),
      code(`CREATE TABLE articles (
    title VARCHAR(200),
    article_content TEXT
);`),
      paragraph(
        'PostgreSQL does not require you to choose VARCHAR instead of TEXT for performance reasons. Choose a length limit only when it is part of the data rule you want to enforce.'
      )
    ),

    section(
      'CHAR, VARCHAR and TEXT comparison',
      table(
        ['Type', 'Length behaviour', 'Typical use'],
        [
          ['CHAR(n)', 'Fixed length; shorter values are space-padded.', 'Fixed-width codes.'],
          ['VARCHAR(n)', 'Variable length with a maximum.', 'Names and email addresses with a chosen limit.'],
          ['VARCHAR', 'Variable length without a declared limit.', 'Text with no chosen limit.'],
          ['TEXT', 'Variable length without a declared limit.', 'Descriptions and longer text.'],
        ]
      )
    ),

    section(
      'Oracle VARCHAR2 and PostgreSQL VARCHAR',
      paragraph(
        'VARCHAR2 is an Oracle character data type. PostgreSQL does not provide VARCHAR2 as a built-in type. Use VARCHAR or TEXT in PostgreSQL.'
      ),
      table(
        ['Oracle', 'PostgreSQL'],
        [
          ['CHAR(n)', 'CHAR(n)'],
          ['VARCHAR2(n)', 'VARCHAR(n)'],
          ['VARCHAR2', 'VARCHAR or TEXT'],
        ]
      ),
      code(`-- PostgreSQL
CREATE TABLE customers (
    customer_name VARCHAR(100),
    address TEXT
);`),
      paragraph(
        'Do not copy VARCHAR2 directly into PostgreSQL table definitions. Use the PostgreSQL type that matches the required length and behaviour.'
      )
    )
  ),

  // 03 — Numeric Data Types
  lesson(
    'numeric-data-types',

    section(
      'Numeric data types',
      paragraph(
        'Numeric data types store numbers. The suitable type depends on whether the value is a whole number, an exact decimal amount or an approximate measurement.'
      )
    ),

    section(
      'Integer types',
      paragraph(
        'Integer types store whole numbers without a fractional part.'
      ),
      table(
        ['PostgreSQL type', 'Storage', 'General use'],
        [
          ['SMALLINT', '2 bytes', 'Small whole-number ranges.'],
          ['INTEGER', '4 bytes', 'Common whole-number values.'],
          ['BIGINT', '8 bytes', 'Large whole-number values.'],
        ]
      ),
      code(`CREATE TABLE inventory (
    product_id INTEGER,
    quantity SMALLINT,
    total_orders BIGINT
);`)
    ),

    section(
      'NUMERIC and DECIMAL',
      paragraph(
        'NUMERIC stores exact decimal values. It is suitable for amounts where exact decimal representation is important, such as prices and financial values. DECIMAL is equivalent to NUMERIC in PostgreSQL.'
      ),
      code(`CREATE TABLE payments (
    payment_id INTEGER,
    amount NUMERIC(10, 2)
);`),
      paragraph(
        'NUMERIC(10, 2) allows a total of 10 digits, with 2 digits after the decimal point. Therefore, up to 8 digits can appear before the decimal point.'
      )
    ),

    section(
      'Precision and scale',
      paragraph(
        'Precision is the maximum total number of decimal digits. Scale is the number of digits to the right of the decimal point.'
      ),
      code(`NUMERIC(5, 3)`),
      table(
        ['Property', 'Value', 'Explanation'],
        [
          ['Precision', '5', 'Up to five significant decimal digits.'],
          ['Scale', '3', 'Three digits after the decimal point.'],
          ['Digits before decimal', '2', 'Precision minus scale: 5 - 3.'],
        ]
      ),
      paragraph(
        'For example, 67.891 contains five digits in total. It has two digits before the decimal point and three digits after it.'
      ),
      code(`CREATE TABLE measurements (
    measurement NUMERIC(5, 3)
);

INSERT INTO measurements
VALUES (67.891);`)
    ),

    section(
      'Floating-point types',
      paragraph(
        'PostgreSQL also provides REAL and DOUBLE PRECISION for approximate numeric values. These types are useful for scientific or measurement calculations where approximate representation is acceptable.'
      ),
      table(
        ['Type', 'Description'],
        [
          ['REAL', 'Approximate single-precision floating-point value.'],
          ['DOUBLE PRECISION', 'Approximate double-precision floating-point value.'],
        ]
      ),
      paragraph(
        'Do not choose floating-point types for values that require exact decimal arithmetic, such as currency amounts. NUMERIC is normally more suitable for that purpose.'
      )
    ),

    section(
      'Oracle NUMBER and PostgreSQL NUMERIC',
      paragraph(
        'Oracle uses NUMBER for exact numeric values. PostgreSQL uses NUMERIC or its equivalent DECIMAL type.'
      ),
      table(
        ['Oracle', 'PostgreSQL'],
        [
          ['NUMBER', 'NUMERIC'],
          ['NUMBER(5, 2)', 'NUMERIC(5, 2)'],
          ['NUMBER(10, 0)', 'NUMERIC(10, 0) or INTEGER/BIGINT when suitable'],
        ]
      ),
      code(`-- Oracle
salary NUMBER(8, 2)

-- PostgreSQL
salary NUMERIC(8, 2)`),
      paragraph(
        'NUMBER is not a PostgreSQL type. Use NUMERIC when translating an Oracle numeric column into PostgreSQL.'
      )
    )
  ),

  // 04 — Date and Time Data Types
  lesson(
    'date-data-types',

    section(
      'Date and time values',
      paragraph(
        'Date and time data types store calendar dates, clock times and timestamps. They are used for joining dates, order dates, attendance, event schedules and transaction records.'
      )
    ),

    section(
      'DATE',
      paragraph(
        'In PostgreSQL, DATE stores a calendar date containing a year, month and day. It does not store a time of day.'
      ),
      code(`CREATE TABLE employees (
    employee_id INTEGER,
    joining_date DATE
);

INSERT INTO employees
VALUES (101, DATE '2026-11-30');`)
    ),

    section(
      'TIME',
      paragraph(
        'TIME stores a time of day. It can be declared with or without time zone information.'
      ),
      code(`CREATE TABLE office_schedule (
    opening_time TIME,
    closing_time TIME
);

INSERT INTO office_schedule
VALUES ('09:00:00', '18:00:00');`)
    ),

    section(
      'TIMESTAMP',
      paragraph(
        'TIMESTAMP stores both a date and a time. PostgreSQL supports timestamps without time zone and timestamps with time zone.'
      ),
      code(`CREATE TABLE orders (
    order_id INTEGER,
    order_created_at TIMESTAMP,
    payment_received_at TIMESTAMPTZ
);`),
      list([
        'TIMESTAMP WITHOUT TIME ZONE stores a date and time without time-zone conversion.',
        'TIMESTAMP WITH TIME ZONE represents an instant and is displayed according to the session time zone.',
        'TIMESTAMPTZ is PostgreSQL shorthand for TIMESTAMP WITH TIME ZONE.',
      ])
    ),

    section(
      'Oracle DATE and PostgreSQL DATE',
      paragraph(
        'Oracle DATE stores date and time information down to seconds. PostgreSQL DATE stores only a calendar date. This difference matters when translating table definitions between the two systems.'
      ),
      table(
        ['Oracle type', 'PostgreSQL type', 'Use'],
        [
          ['DATE', 'DATE', 'Calendar date only when that is the intended value.'],
          ['DATE', 'TIMESTAMP', 'Date plus time when the Oracle column contains time information.'],
          ['TIMESTAMP', 'TIMESTAMP', 'Date and time with fractional-second precision.'],
        ]
      ),
      paragraph(
        'Do not automatically replace every Oracle DATE column with PostgreSQL DATE. First check whether the stored Oracle values contain a time component.'
      )
    )
  ),

  // 05 — NULL Values
  lesson(
    'null-values',

    section(
      'What is NULL?',
      paragraph(
        'NULL represents a missing, unknown or unavailable value. It does not represent zero, an empty string or a blank space.'
      ),
      table(
        ['Value', 'Meaning'],
        [
          ['NULL', 'No known value is stored.'],
          ['0', 'The numeric value zero.'],
          ["''", 'An empty string in PostgreSQL.'],
          ["' '", 'A string containing one space.'],
        ]
      )
    ),

    section(
      'NULL in a table',
      paragraph(
        'A column may contain NULL when a value is unknown or has not been provided, provided the column allows NULL values.'
      ),
      code(`CREATE TABLE employees (
    employee_id INTEGER,
    employee_name VARCHAR(100),
    commission NUMERIC(10, 2)
);

INSERT INTO employees
VALUES
    (101, 'Ravi', 500.00),
    (102, 'Priya', NULL);`)
    ),

    section(
      'NULL and arithmetic operations',
      paragraph(
        'An arithmetic expression that uses NULL normally produces NULL because the required numeric value is unknown.'
      ),
      code(`SELECT 100 + NULL AS result;`),
      paragraph(
        'The result is NULL. The database cannot calculate a definite total when one of the required values is unknown.'
      )
    ),

    section(
      'How to check NULL values',
      paragraph(
        'Do not compare NULL using the equals operator. Use IS NULL or IS NOT NULL.'
      ),
      code(`-- Find employees without a commission
SELECT employee_name
FROM employees
WHERE commission IS NULL;

-- Find employees with a commission
SELECT employee_name
FROM employees
WHERE commission IS NOT NULL;`)
    ),

    section(
      'NULL and dialect differences',
      paragraph(
        'In PostgreSQL, an empty string is different from NULL. Oracle treats a zero-length character string as NULL for its character data types. This difference is important when moving data or queries between the two systems.'
      ),
      paragraph(
        'Comparisons involving NULL use SQL three-valued logic: TRUE, FALSE or UNKNOWN. For example, NULL = NULL does not evaluate to TRUE. Use IS NULL to test whether a value is NULL.'
      )
    )
  ),

  // 06 — Introduction to Constraints
  lesson(
    'constraints-overview',

    section(
      'What is a constraint?',
      paragraph(
        'A constraint is a rule applied to a table or column. It controls which values can be inserted or updated and helps maintain valid data.'
      ),
      paragraph(
        'For example, an employee ID should not be NULL or duplicated. A salary may also be required to remain greater than or equal to zero.'
      )
    ),

    section(
      'Why are constraints used?',
      list([
        'To prevent invalid values.',
        'To prevent unwanted duplicates.',
        'To require important values.',
        'To enforce conditions on stored data.',
        'To maintain valid relationships between tables.',
      ])
    ),

    section(
      'Common SQL constraints',
      table(
        ['Constraint', 'Purpose'],
        [
          ['NOT NULL', 'Does not allow NULL values.'],
          ['UNIQUE', 'Requires unique values or unique combinations.'],
          ['CHECK', 'Requires a specified condition to be satisfied.'],
          ['PRIMARY KEY', 'Uniquely identifies each row and does not allow NULL.'],
          ['FOREIGN KEY', 'Requires referenced values to match an eligible key in another table.'],
        ]
      )
    ),

    section(
      'Column constraints and table constraints',
      paragraph(
        'A constraint can be written beside a column definition or at the table level. Table-level constraints are useful when a rule uses multiple columns, such as a composite primary key.'
      ),
      code(`CREATE TABLE employees (
    employee_id INTEGER PRIMARY KEY,
    employee_name VARCHAR(100) NOT NULL,
    salary NUMERIC(10, 2) CHECK (salary >= 0),
    email VARCHAR(150) UNIQUE
);`)
    )
  ),

  // 07 — NOT NULL
  lesson(
    'not-null-constraint',

    section(
      'What does NOT NULL do?',
      paragraph(
        'NOT NULL prevents a column from storing a NULL value. It is used when a value is required for every row.'
      ),
      code(`CREATE TABLE students (
    student_id INTEGER,
    student_name VARCHAR(100) NOT NULL
);`)
    ),

    section(
      'Insert examples',
      code(`-- Valid: student_name is provided
INSERT INTO students
VALUES (1, 'Anita');

-- Invalid: student_name is NULL
INSERT INTO students
VALUES (2, NULL);`),
      paragraph(
        'The second INSERT fails because student_name has a NOT NULL constraint.'
      )
    ),

    section(
      'Does NOT NULL prevent duplicates?',
      paragraph(
        'No. NOT NULL only checks whether a value is NULL. It does not require values to be unique.'
      ),
      code(`CREATE TABLE departments (
    department_name VARCHAR(100) NOT NULL
);

INSERT INTO departments VALUES ('IT');
INSERT INTO departments VALUES ('IT');`),
      paragraph(
        'Both rows are allowed because NOT NULL does not prevent duplicate department names. Use UNIQUE when duplicate values must be prevented.'
      )
    )
  ),

  // 08 — UNIQUE
  lesson(
    'unique-constraint',

    section(
      'What does UNIQUE do?',
      paragraph(
        'UNIQUE ensures that values in a constrained column, or combination of columns, do not duplicate another constrained value combination.'
      ),
      code(`CREATE TABLE users (
    user_id INTEGER,
    email VARCHAR(150) UNIQUE
);`)
    ),

    section(
      'Insert examples',
      code(`INSERT INTO users VALUES (1, 'a@example.com');

-- Rejected: duplicate email
INSERT INTO users VALUES (2, 'a@example.com');`),
      paragraph(
        'The second row is rejected because the email value already exists.'
      )
    ),

    section(
      'Does UNIQUE allow NULL?',
      paragraph(
        'A UNIQUE constraint does not automatically mean NOT NULL. In PostgreSQL, a UNIQUE column allows multiple NULL values by default because NULL values are treated as distinct for uniqueness checking.'
      ),
      code(`CREATE TABLE contacts (
    contact_id INTEGER,
    email VARCHAR(150) UNIQUE
);

INSERT INTO contacts VALUES (1, NULL);
INSERT INTO contacts VALUES (2, NULL);`),
      paragraph(
        'Both inserts are allowed under PostgreSQL’s default UNIQUE behaviour. Use NOT NULL as well when every row must contain a value.'
      )
    ),

    section(
      'UNIQUE on multiple columns',
      paragraph(
        'A UNIQUE constraint can cover more than one column. It then prevents duplicate combinations, even when individual column values repeat.'
      ),
      code(`CREATE TABLE course_enrollments (
    student_id INTEGER,
    course_id INTEGER,
    UNIQUE (student_id, course_id)
);`),
      paragraph(
        'A student can enrol in different courses, and a course can have different students. But the same student cannot have duplicate rows for the same course.'
      )
    )
  ),

  // 09 — CHECK
  lesson(
    'check-constraint',

    section(
      'What does CHECK do?',
      paragraph(
        'CHECK allows a row only when a specified Boolean condition is not FALSE. It is used to enforce rules about the values stored in a column or related columns.'
      ),
      code(`CREATE TABLE employees (
    employee_id INTEGER,
    salary NUMERIC(10, 2) CHECK (salary >= 0)
);`)
    ),

    section(
      'CHECK with different conditions',
      code(`CREATE TABLE products (
    product_id INTEGER,
    product_name VARCHAR(100),
    price NUMERIC(10, 2) CHECK (price > 0),
    stock INTEGER CHECK (stock >= 0)
);`),
      paragraph(
        'The price must be greater than zero, and stock cannot be negative.'
      )
    ),

    section(
      'Table-level CHECK',
      paragraph(
        'A table-level CHECK can refer to more than one column in the same row.'
      ),
      code(`CREATE TABLE project_assignments (
    start_date DATE,
    end_date DATE,
    CHECK (end_date >= start_date)
);`),
      paragraph(
        'This rule requires the end date to be on or after the start date.'
      )
    ),

    section(
      'CHECK and NULL',
      paragraph(
        'In PostgreSQL, a CHECK condition passes when it evaluates to TRUE or UNKNOWN. Therefore, CHECK alone does not guarantee that a column is not NULL.'
      ),
      code(`CREATE TABLE products (
    price NUMERIC(10, 2)
        CHECK (price > 0)
);`),
      paragraph(
        'A NULL price does not make the condition FALSE. Add NOT NULL when a price is mandatory.'
      )
    )
  ),

  // 10 — PRIMARY KEY
  lesson(
    'primary-key',

    section(
      'What is a primary key?',
      paragraph(
        'A primary key is a column or group of columns used to identify each row uniquely in a table.'
      ),
      paragraph(
        'A primary key combines the requirements of UNIQUE and NOT NULL. Its values cannot be duplicated or NULL.'
      ),
      code(`CREATE TABLE students (
    student_id INTEGER PRIMARY KEY,
    student_name VARCHAR(100)
);`)
    ),

    section(
      'Why is a primary key used?',
      list([
        'It provides a unique identifier for each row.',
        'It prevents duplicate key values.',
        'It does not allow NULL key values.',
        'It can be referenced by foreign keys in related tables.',
        'It gives applications a reliable way to identify a row.',
      ])
    ),

    section(
      'Primary key rules in PostgreSQL',
      list([
        'A table can have at most one PRIMARY KEY constraint.',
        'The primary key may contain one column or multiple columns.',
        'A primary key automatically enforces uniqueness and NOT NULL.',
        'A table can have multiple UNIQUE constraints in addition to its primary key.',
        'PostgreSQL does not technically require every table to declare a primary key, although it is usually a good design choice.',
      ])
    ),

    section(
      'Insert examples',
      code(`INSERT INTO students
VALUES
    (101, 'Anita'),
    (102, 'Ravi');

-- Rejected: duplicate primary key
INSERT INTO students
VALUES (101, 'Priya');

-- Rejected: NULL primary key
INSERT INTO students
VALUES (NULL, 'Arjun');`)
    ),

    section(
      'Primary key and candidate keys',
      paragraph(
        'A table may have more than one candidate key. One candidate key is selected as the primary key. Other candidate keys that are not selected are called alternate keys.'
      )
    )
  ),

  // 11 — Candidate and Alternate Keys
  lesson(
    'candidate-and-alternate-keys',

    section(
      'Candidate key',
      paragraph(
        'A candidate key is a minimal set of column(s) that can uniquely identify every row in a table.'
      ),
      paragraph(
        'Minimal means that no column can be removed from the key while keeping its uniqueness.'
      )
    ),

    section(
      'Example of candidate keys',
      paragraph(
        'Suppose a student table has student_id and email columns. Assume that both are mandatory and each value is unique.'
      ),
      code(`CREATE TABLE students (
    student_id INTEGER NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    student_name VARCHAR(100)
);`),
      paragraph(
        'student_id and email are both possible candidate keys because each can identify a student row uniquely on its own.'
      )
    ),

    section(
      'Primary key',
      paragraph(
        'A primary key is the candidate key selected as the main identifier of the table.'
      ),
      code(`CREATE TABLE students (
    student_id INTEGER PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    student_name VARCHAR(100)
);`)
    ),

    section(
      'Alternate key',
      paragraph(
        'An alternate key is a candidate key that was not selected as the primary key. In the example, email remains a candidate key and acts as an alternate key.'
      ),
      table(
        ['Term', 'Meaning'],
        [
          ['Candidate key', 'A minimal key that can uniquely identify rows.'],
          ['Primary key', 'The candidate key selected as the main identifier.'],
          ['Alternate key', 'A candidate key that was not selected as the primary key.'],
        ]
      ),
      paragraph(
        'When selecting a primary key, prefer an identifier that is stable, always present and suitable for the data model. It does not have to be the smallest numeric data type.'
      )
    )
  ),

  // 12 — FOREIGN KEY
  lesson(
    'foreign-key',

    section(
      'What is a foreign key?',
      paragraph(
        'A foreign key is a column or group of columns in one table whose values must match an eligible key in a referenced table. It creates a relationship between the tables.'
      )
    ),

    section(
      'Parent and child tables',
      paragraph(
        'The referenced table is commonly called the parent table. The table containing the foreign key is commonly called the child table.'
      ),
      code(`CREATE TABLE departments (
    department_id INTEGER PRIMARY KEY,
    department_name VARCHAR(100) NOT NULL
);

CREATE TABLE employees (
    employee_id INTEGER PRIMARY KEY,
    employee_name VARCHAR(100),
    department_id INTEGER REFERENCES departments(department_id)
);`)
    ),

    section(
      'Foreign key rules',
      list([
        'A foreign key value must match a referenced key value unless the foreign key value is NULL and the constraint permits it.',
        'A foreign key column can contain duplicate values.',
        'A foreign key column can contain NULL unless it is also declared NOT NULL.',
        'A table can have multiple foreign keys.',
        'The number and compatible data types of the referencing and referenced columns must match.',
      ])
    ),

    section(
      'Does a foreign key have to reference a primary key?',
      paragraph(
        'No. In PostgreSQL, a foreign key can reference a primary key or another eligible unique key. The referenced columns must provide a valid unique reference.'
      ),
      code(`CREATE TABLE departments (
    department_code VARCHAR(10) UNIQUE,
    department_name VARCHAR(100)
);

CREATE TABLE employees (
    employee_id INTEGER PRIMARY KEY,
    department_code VARCHAR(10)
        REFERENCES departments(department_code)
);`)
    ),

    section(
      'Insert examples',
      code(`INSERT INTO departments
VALUES ('IT', 'Information Technology');

INSERT INTO employees
VALUES (101, 'Ravi', 'IT');

-- Rejected: department code does not exist
INSERT INTO employees
VALUES (102, 'Priya', 'FIN');`),
      paragraph(
        'The last INSERT fails because FIN is not present in the referenced department_code column.'
      )
    )
  ),

  // 13 — Referential Integrity
  lesson(
    'referential-integrity',

    section(
      'What is referential integrity?',
      paragraph(
        'Referential integrity is the rule that keeps relationships between tables valid. It ensures that a non-NULL foreign key value refers to an existing key in the referenced table.'
      )
    ),

    section(
      'Why is it important?',
      list([
        'It prevents child rows from referring to non-existent parent rows.',
        'It protects relationships between related tables.',
        'It helps prevent inconsistent database records.',
        'It allows the database to enforce relationships without relying only on application code.',
      ])
    ),

    section(
      'Example',
      code(`CREATE TABLE departments (
    department_id INTEGER PRIMARY KEY,
    department_name VARCHAR(100)
);

CREATE TABLE employees (
    employee_id INTEGER PRIMARY KEY,
    employee_name VARCHAR(100),
    department_id INTEGER
        REFERENCES departments(department_id)
);`),
      paragraph(
        'An employee can refer to an existing department. A non-NULL department_id that does not exist in departments is rejected.'
      )
    ),

    section(
      'What happens when a parent row is changed or deleted?',
      paragraph(
        'A foreign key can define what happens when a referenced key is updated or deleted. PostgreSQL supports actions such as NO ACTION, RESTRICT, CASCADE, SET NULL and SET DEFAULT.'
      ),
      table(
        ['Action', 'Effect'],
        [
          ['NO ACTION', 'Rejects the operation if the relationship would be invalid.'],
          ['RESTRICT', 'Prevents the referenced row from being changed or deleted while dependent rows exist.'],
          ['CASCADE', 'Propagates the update or deletion to referencing rows.'],
          ['SET NULL', 'Sets the referencing foreign key columns to NULL.'],
          ['SET DEFAULT', 'Sets the referencing foreign key columns to their default values.'],
        ]
      )
    )
  ),

  // 14 — Composite Keys
  lesson(
    'composite-keys',

    section(
      'What is a composite key?',
      paragraph(
        'A composite key is a key made from two or more columns. The combination of the columns identifies a row uniquely.'
      ),
      paragraph(
        'A single column may contain repeated values, but the complete combination must be unique.'
      )
    ),

    section(
      'Example',
      paragraph(
        'Consider an enrolments table. A student may enrol in many courses, and each course may have many students. The combination of student_id and course_id identifies one enrolment.'
      ),
      code(`CREATE TABLE enrollments (
    student_id INTEGER,
    course_id INTEGER,
    enrolled_on DATE,
    PRIMARY KEY (student_id, course_id)
);`)
    ),

    section(
      'Composite key rules',
      list([
        'A composite key contains more than one column.',
        'The combination of all key columns must be unique.',
        'Each column can contain repeated values individually.',
        'Every column in a primary key is NOT NULL.',
        'A composite primary key still counts as one primary key constraint.',
      ])
    ),

    section(
      'Composite foreign key',
      paragraph(
        'A foreign key can also contain multiple columns. The referencing columns must match the corresponding columns of the referenced key.'
      ),
      code(`CREATE TABLE course_catalog (
    course_id INTEGER,
    course_year INTEGER,
    course_name VARCHAR(100),
    PRIMARY KEY (course_id, course_year)
);

CREATE TABLE course_enrollments (
    student_id INTEGER,
    course_id INTEGER,
    course_year INTEGER,
    FOREIGN KEY (course_id, course_year)
        REFERENCES course_catalog(course_id, course_year)
);`)
    )
  ),

  // 15 — PRIMARY KEY vs UNIQUE
  lesson(
    'primary-key-vs-unique',

    section(
      'Primary key and UNIQUE',
      paragraph(
        'Both PRIMARY KEY and UNIQUE prevent duplicate key combinations. However, a primary key also requires its key columns to be NOT NULL and identifies the main key of the table.'
      )
    ),

    section(
      'Comparison',
      table(
        ['Basis', 'PRIMARY KEY', 'UNIQUE'],
        [
          ['Purpose', 'Main identifier of table rows.', 'Enforces uniqueness.'],
          ['NULL values', 'Not allowed.', 'Allowed by default in PostgreSQL.'],
          ['Duplicates', 'Not allowed.', 'Not allowed for non-NULL equal key combinations.'],
          ['Count per table', 'At most one primary key constraint.', 'Multiple unique constraints are allowed.'],
          ['Multiple columns', 'Supported.', 'Supported.'],
          ['Foreign key reference', 'Can be referenced.', 'An eligible unique key can be referenced.'],
        ]
      )
    ),

    section(
      'Example',
      code(`CREATE TABLE users (
    user_id INTEGER PRIMARY KEY,
    email VARCHAR(150) UNIQUE,
    username VARCHAR(50) UNIQUE
);`),
      paragraph(
        'user_id is the primary key. email and username are alternate unique identifiers. Both email and username can contain NULL under this definition, but their non-NULL values must remain unique.'
      )
    ),

    section(
      'When should each be used?',
      list([
        'Use PRIMARY KEY for the main identifier of a table.',
        'Use UNIQUE when another column or column combination must not contain duplicate values.',
        'Use NOT NULL with UNIQUE when a value is both mandatory and unique.',
        'Use a composite primary key when multiple columns together identify a row.',
      ])
    )
  ),
]
