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

export const chapter04Lessons = [
  lesson(
    "sql-query-structure",
    section(
      "A basic SELECT query",
      paragraph(
        "A SQL query is a statement sent to the database to retrieve or work with data. A basic data retrieval query uses SELECT to describe the output and FROM to identify the source table.",
      ),
      code(`SELECT name, salary
FROM employees
WHERE department = 'IT'
ORDER BY salary DESC
LIMIT 5;`),
    ),
    section(
      "Main parts of a retrieval query",
      table(
        ["Clause", "Purpose"],
        [
          ["SELECT", "Chooses the columns or expressions to display."],
          ["FROM", "Identifies the table or other data source."],
          ["WHERE", "Filters rows using a condition."],
          ["ORDER BY", "Sorts the result rows."],
          ["LIMIT", "Restricts how many rows are returned."],
          ["OFFSET", "Skips a specified number of rows."],
        ],
      ),
    ),
    section(
      "Written order",
      paragraph(
        "For the topics in this chapter, the usual written order is SELECT, FROM, WHERE, ORDER BY, LIMIT, and OFFSET. Some clauses are optional. A query does not need every clause.",
      ),
      code(`SELECT column_name
FROM table_name
WHERE condition
ORDER BY column_name ASC
LIMIT 10 OFFSET 0;`),
    ),
    section(
      "Important points",
      list([
        "SQL keywords are generally not case-sensitive. SELECT and select have the same meaning.",
        "A semicolon marks the end of a SQL statement in scripts and command-line tools.",
        "The order in which clauses are written does not mean the database must execute them in that same order.",
        "A query retrieves data. It does not change stored rows unless a data-modification command is used.",
      ]),
    ),
  ),

  lesson(
    "select-and-from",
    section(
      "SELECT and FROM",
      paragraph(
        "SELECT and FROM are the two main clauses in a basic query that reads from a table. SELECT identifies what should appear in the result. FROM identifies where the data should come from.",
      ),
      code(`SELECT name, department
FROM employees;`),
    ),
    section(
      "SELECT clause",
      paragraph(
        "The SELECT clause contains a list of column names or expressions. The result displays those items in the same left-to-right order in which they appear after SELECT.",
      ),
      code(`SELECT salary, name, city
FROM employees;`),
    ),
    section(
      "FROM clause",
      paragraph(
        "The FROM clause identifies the source table. In this example, employees is the table being read. A FROM clause can also use views, subqueries, and multiple related tables; those forms are covered in later topics.",
      ),
      code(`SELECT *
FROM employees;`),
    ),
    section(
      "A query without FROM",
      paragraph(
        "PostgreSQL can also evaluate expressions without reading a table. For example, SELECT 2 + 3; returns a result containing 5. For ordinary table queries, use FROM to identify the source.",
      ),
      code(`SELECT 2 + 3 AS result;`),
    ),
  ),

  lesson(
    "projection",
    section(
      "Projection",
      paragraph(
        "Projection is the relational operation of choosing which columns from a table should appear in the result. In SQL, projection is performed through the SELECT list.",
      ),
      code(`SELECT name, department, salary
FROM employees;`),
    ),
    section(
      "What projection changes",
      list([
        "It controls which columns are displayed.",
        "It does not delete or hide columns from the original table.",
        "Without a WHERE clause, it normally returns rows from the entire source table.",
        "The order of the selected columns follows the order written after SELECT.",
      ]),
    ),
    section(
      "Projection and selection are different",
      table(
        ["Operation", "What it chooses", "SQL part commonly used"],
        [
          ["Projection", "Columns", "SELECT list"],
          ["Selection", "Rows", "WHERE condition"],
        ],
      ),
      paragraph(
        "Selecting name and salary is projection. Returning only employees from the IT department is selection. A query can perform both operations together.",
      ),
    ),
  ),

  lesson(
    "select-all-columns",
    section(
      "Selecting all columns",
      paragraph(
        "Use the asterisk (*) after SELECT to request all columns produced by the source table.",
      ),
      code(`SELECT *
FROM employees;`),
    ),
    section(
      "What the asterisk returns",
      list([
        "All columns from the selected table are included in the result.",
        "The rows are not automatically sorted.",
        "The asterisk does not modify the table or its stored data.",
        "New columns added to the table can also appear in future results from SELECT *.",
      ]),
    ),
    section(
      "When to use it",
      paragraph(
        "SELECT * is useful when exploring an unfamiliar table or inspecting a small practice dataset. In application queries, prefer naming the columns you need. This makes the result shape clearer and avoids fetching unnecessary data.",
      ),
      code(`-- Useful when exploring a table
SELECT *
FROM employees;

-- Prefer explicit columns when they are known
SELECT name, department, salary
FROM employees;`),
    ),
    section(
      "A table-specific asterisk",
      paragraph(
        "When a query reads from more than one table, table_name.* can request all columns from one particular table. This becomes useful when learning joins.",
      ),
      code(`SELECT employees.*
FROM employees;`),
    ),
  ),

  lesson(
    "select-specific-columns",
    section(
      "Selecting specific columns",
      paragraph(
        "Write the required column names after SELECT and separate them with commas. Only those columns appear in the query result.",
      ),
      code(`SELECT name, department, job_title
FROM employees;`),
    ),
    section(
      "Column order",
      paragraph(
        "The result follows the order of the column names in the SELECT list. You can choose a different order without changing the structure of the table.",
      ),
      code(`SELECT salary, name, department
FROM employees;`),
    ),
    section(
      "Important points",
      list([
        "Use the exact column names defined in the table.",
        "Separate column names with commas.",
        "Do not place a comma after the final column.",
        "Selecting fewer columns does not remove the other columns from the table.",
      ]),
    ),
  ),

  lesson(
    "distinct",
    section(
      "DISTINCT",
      paragraph(
        "DISTINCT removes duplicate rows from the result of a SELECT query. It does not delete duplicate records from the original table.",
      ),
      code(`SELECT DISTINCT department
FROM employees;`),
    ),
    section(
      "DISTINCT with one column",
      paragraph(
        "When one column is selected, DISTINCT returns each different value of that column once. This is useful when you need to see which department names or cities are present in a table.",
      ),
      code(`SELECT DISTINCT city
FROM employees
ORDER BY city;`),
    ),
    section(
      "DISTINCT with multiple columns",
      paragraph(
        "When multiple columns are selected, DISTINCT checks the complete combination of values in those columns. It does not make each column independently unique.",
      ),
      code(`SELECT DISTINCT department, city
FROM employees
ORDER BY department, city;`),
    ),
    section(
      "Important points",
      list([
        "DISTINCT affects only the query result, not the stored table.",
        "Two result rows are duplicates when all selected column values match.",
        "NULL values are treated as equal for duplicate removal by SELECT DISTINCT.",
        "Use DISTINCT only when duplicate result rows actually need to be removed; it can require additional database work.",
      ]),
    ),
  ),

  lesson(
    "expressions",
    section(
      "Expressions",
      paragraph(
        "An expression combines values, column names, operators, and sometimes functions to produce a result. In a SELECT query, expressions can calculate values for display without changing the stored data.",
      ),
      code(`SELECT name, salary, salary * 12 AS annual_salary
FROM employees;`),
    ),
    section(
      "Arithmetic expressions",
      table(
        ["Operator", "Operation", "Example"],
        [
          ["+", "Addition", "salary + 700"],
          ["-", "Subtraction", "salary - 700"],
          ["*", "Multiplication", "salary * 12"],
          ["/", "Division", "salary / 2.0"],
        ],
      ),
      code(`SELECT
    name,
    salary,
    salary + 700 AS increased_salary,
    salary * 12 AS annual_salary
FROM employees;`),
    ),
    section(
      "Using parentheses",
      paragraph(
        "Parentheses make the intended calculation clear and can change the order in which parts of an expression are evaluated.",
      ),
      code(`SELECT
    name,
    salary,
    (salary + 700) * 12 AS calculated_amount
FROM employees;`),
    ),
    section(
      "Important points",
      list([
        "An expression produces a calculated result; it does not update the original column.",
        "Use parentheses when a calculation needs a specific order.",
        "In PostgreSQL, dividing two integer values produces an integer result. Use a numeric value such as 2.0 when a decimal result is needed.",
        "An expression involving NULL generally produces NULL unless a function or operator handles it differently.",
      ]),
    ),
  ),

  lesson(
    "column-aliases",
    section(
      "Column aliases",
      paragraph(
        "A column alias is an alternate name for a column or expression in the query result. It makes output headings easier to understand.",
      ),
      code(`SELECT name AS employee_name,
       salary AS monthly_salary
FROM employees;`),
    ),
    section(
      "Aliases for expressions",
      paragraph(
        "Aliases are especially useful for calculated columns because the expression itself may not produce a clear output heading.",
      ),
      code(`SELECT
    name,
    salary * 12 AS annual_salary
FROM employees;`),
    ),
    section(
      "Using AS",
      paragraph(
        "The AS keyword is optional when assigning a column alias. Both forms below are valid. Using AS is often clearer when reading a query.",
      ),
      code(`SELECT salary AS monthly_salary
FROM employees;

SELECT salary monthly_salary
FROM employees;`),
    ),
    section(
      "Important points",
      list([
        "An alias changes the output column label, not the actual table column name.",
        "Aliases are useful for expressions and aggregate results as well as ordinary columns.",
        "In PostgreSQL, a SELECT-list alias can be used in ORDER BY, but it cannot be used in the WHERE clause of the same query.",
        "Prefer short, meaningful aliases such as annual_salary or employee_name.",
      ]),
    ),
  ),

  lesson(
    "selection",
    section(
      "Selection",
      paragraph(
        "Selection is the relational operation of choosing particular rows from a table based on a condition. In SQL, selection is commonly performed with the WHERE clause.",
      ),
      code(`SELECT *
FROM employees
WHERE department = 'IT';`),
    ),
    section(
      "How selection works",
      list([
        "The query checks the condition for rows in the source data.",
        "Rows for which the condition is TRUE are included.",
        "Rows for which the condition is FALSE are excluded.",
        "Rows for which the condition is UNKNOWN are also not returned.",
      ]),
    ),
    section(
      "Combining projection and selection",
      paragraph(
        "A query can choose particular columns and filter the rows at the same time. Here, projection selects name and salary, while selection keeps only employees in the IT department.",
      ),
      code(`SELECT name, salary
FROM employees
WHERE department = 'IT';`),
    ),
  ),

  lesson(
    "where-clause",
    section(
      "WHERE clause",
      paragraph(
        "WHERE is used to filter rows based on a condition. Only rows for which the condition evaluates to TRUE are included in the result.",
      ),
      code(`SELECT name, salary
FROM employees
WHERE salary > 65000;`),
    ),
    section(
      "Basic syntax",
      code(`SELECT column_name
FROM table_name
WHERE condition;`),
      paragraph(
        "A condition is commonly formed from a left-hand value, a comparison operator, and a right-hand value. More complex conditions using logical and special operators are covered in the SQL Operators chapter.",
      ),
    ),
    section(
      "WHERE with different data types",
      code(`-- Numeric value
SELECT name, salary
FROM employees
WHERE salary >= 60000;

-- Text value
SELECT name, department
FROM employees
WHERE department = 'IT';

-- Date value
SELECT name, hire_date
FROM employees
WHERE hire_date >= DATE '2022-01-01';`),
    ),
    section(
      "Important points",
      list([
        "WHERE filters rows; it does not change the stored records.",
        "Text values are written inside single quotes.",
        "Numeric values are normally written without quotes.",
        "The WHERE clause is written before ORDER BY and LIMIT.",
        "A condition that evaluates to UNKNOWN, including an ordinary comparison with NULL, does not pass the WHERE filter.",
      ]),
    ),
  ),

  lesson(
    "comparison-conditions",
    section(
      "Comparison conditions",
      paragraph(
        "A comparison condition compares two values and produces a truth result. It is commonly used in the WHERE clause to decide which rows should be returned.",
      ),
      table(
        ["Operator", "Meaning", "Example"],
        [
          ["=", "Equal to", "department = 'IT'"],
          ["<>", "Not equal to", "department <> 'IT'"],
          [
            "!=",
            "Not equal to (also accepted by PostgreSQL)",
            "department != 'IT'",
          ],
          [">", "Greater than", "salary > 65000"],
          ["<", "Less than", "age < 30"],
          [">=", "Greater than or equal to", "salary >= 60000"],
          ["<=", "Less than or equal to", "age <= 35"],
        ],
      ),
    ),
    section(
      "Examples",
      code(`-- Salary greater than 65000
SELECT name, salary
FROM employees
WHERE salary > 65000;

-- Employees whose department is not IT
SELECT name, department
FROM employees
WHERE department <> 'IT';

-- Employees aged 30 or below
SELECT name, age
FROM employees
WHERE age <= 30;`),
    ),
    section(
      "Compare compatible values",
      list([
        "Compare numeric columns with numeric values.",
        "Compare text columns with text values enclosed in single quotes.",
        "Text values are written inside single quotes. Numeric values are normally written without quotes. Use date values in a date-compatible format, such as DATE '2022-01-01'.",
        "Text comparison behavior can depend on the database collation.",
      ]),
    ),
    section(
      "NULL is not an ordinary comparison value",
      paragraph(
        "Do not use = NULL or <> NULL to test for missing values. Such comparisons produce UNKNOWN rather than TRUE or FALSE. Use IS NULL or IS NOT NULL; these conditions are covered in the SQL Operators chapter.",
      ),
      code(`-- Correct way to find employees without a commission
SELECT name
FROM employees
WHERE commission IS NULL;`),
    ),
  ),

  lesson(
    "order-by",
    section(
      "ORDER BY",
      paragraph(
        "ORDER BY sorts the rows returned by a query. It changes the order of the result, not the order in which records are stored in the table.",
      ),
      code(`SELECT name, salary
FROM employees
ORDER BY salary ASC;`),
    ),
    section(
      "Ascending and descending order",
      list([
        "ASC sorts from lower to higher values and is the default.",
        "DESC sorts from higher to lower values.",
        "For text values, sorting follows the applicable collation.",
      ]),
      code(`-- Lowest salary first
SELECT name, salary
FROM employees
ORDER BY salary ASC;

-- Highest salary first
SELECT name, salary
FROM employees
ORDER BY salary DESC;`),
    ),
    section(
      "Sorting by multiple columns",
      paragraph(
        "You can provide more than one sort expression. PostgreSQL sorts by the first expression, then uses the next expression to order rows tied on the previous one.",
      ),
      code(`SELECT name, department, salary
FROM employees
ORDER BY department ASC, salary DESC;`),
    ),
    section(
      "NULL placement and reliable sorting",
      paragraph(
        "PostgreSQL supports NULLS FIRST and NULLS LAST to control where missing values appear. By default, ascending order places NULL values last and descending order places them first. When rows can tie, add a unique column such as the primary key as a final sort expression to create a predictable order.",
      ),
      code(`SELECT employee_id, name, salary
FROM employees
ORDER BY salary DESC NULLS LAST, employee_id ASC;`),
    ),
  ),

  lesson(
    "limit-and-offset",
    section(
      "LIMIT and OFFSET",
      paragraph(
        "LIMIT restricts the maximum number of rows returned. OFFSET skips a specified number of rows before the database starts returning results.",
      ),
      code(`SELECT employee_id, name, salary
FROM employees
ORDER BY employee_id
LIMIT 5;`),
    ),
    section(
      "Using OFFSET",
      paragraph(
        "OFFSET skips rows from the beginning of the ordered result. In this example, the first five rows are skipped and the next five are returned.",
      ),
      code(`SELECT employee_id, name, salary
FROM employees
ORDER BY employee_id
LIMIT 5 OFFSET 5;`),
    ),
    section(
      "Pagination",
      paragraph(
        "LIMIT and OFFSET are commonly used to display results in pages. For a page size of 10, page 1 uses OFFSET 0, page 2 uses OFFSET 10, and page 3 uses OFFSET 20.",
      ),
      code(`-- Page 1
SELECT employee_id, name, salary
FROM employees
ORDER BY employee_id
LIMIT 10 OFFSET 0;

-- Page 2
SELECT employee_id, name, salary
FROM employees
ORDER BY employee_id
LIMIT 10 OFFSET 10;`),
    ),
    section(
      "Important points",
      list([
        "LIMIT returns no more than the requested number of rows.",
        "OFFSET skips rows; it does not delete them.",
        "LIMIT without a predictable ORDER BY can return an unpredictable subset of rows.",
        "Use a unique sort order, usually ending with a primary key, when implementing pagination.",
        "Large offsets can become inefficient on large datasets; more advanced pagination techniques can be covered later.",
      ]),
    ),
  ),
];
