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

export const chapter06Lessons = [
  lesson(
    "functions-overview",
    section(
      "SQL functions",
      paragraph(
        "A function performs an operation on one or more input values and returns a result. SQL functions are useful for calculations, text processing, date and time operations, handling NULL values, and summarizing table data.",
      ),
      code(`SELECT UPPER('postgresql') AS database_name;
SELECT salary * 12 AS annual_salary
FROM employees;`),
    ),
    section(
      "Basic function syntax",
      code(`function_name(argument1, argument2, ...)

-- Example
SELECT CONCAT('SQL', 'Desk') AS product_name;`),
      paragraph(
        "Arguments are the values or expressions supplied to a function. A function can accept one argument, multiple arguments, or no arguments, depending on its definition.",
      ),
    ),
    section(
      "Two main function categories",
      table(
        ["Category", "What it does"],
        [
          [
            "Single-row functions",
            "Processes each input row and returns a result for each row.",
          ],
          [
            "Multi-row functions",
            "Processes multiple input rows and returns one result for each group of rows.",
          ],
        ],
      ),
      paragraph(
        "Multi-row functions are also called aggregate or group functions. COUNT, SUM, AVG, MIN, and MAX are common aggregate functions.",
      ),
    ),
    section(
      "Built-in and user-defined functions",
      paragraph(
        "A database provides built-in functions for common operations. Database developers can also create user-defined functions for application-specific logic. This chapter focuses on built-in functions.",
      ),
    ),
  ),

  lesson(
    "single-row-functions",
    section(
      "Single-row functions",
      paragraph(
        "A single-row function processes a value or expression for one row and returns one result for that row. When a query reads many rows, the function is applied to each row independently.",
      ),
      code(`SELECT
    name,
    UPPER(name) AS uppercase_name,
    salary * 12 AS annual_salary
FROM employees;`),
    ),
    section(
      "Inputs to single-row functions",
      paragraph(
        "A function can receive a column value, a literal value, or an expression. The result depends on the input supplied to it.",
      ),
      code(`-- Column value as input
SELECT UPPER(name)
FROM employees;

-- Literal value as input
SELECT UPPER('sql desk') AS result;

-- Expression as input
SELECT ROUND(salary * 1.10, 2) AS revised_salary
FROM employees;`),
    ),
    section(
      "Common groups of single-row functions",
      table(
        ["Group", "Examples"],
        [
          [
            "String functions",
            "UPPER, LOWER, INITCAP, SUBSTR, CONCAT, LENGTH, REPLACE",
          ],
          ["Numeric functions", "ABS, ROUND, CEIL, FLOOR, MOD"],
          [
            "Date and time functions",
            "CURRENT_DATE, CURRENT_TIMESTAMP, EXTRACT",
          ],
          ["Formatting functions", "TO_CHAR"],
          ["NULL-handling expressions", "COALESCE, NULLIF"],
        ],
      ),
    ),
    section(
      "Important points",
      list([
        "Single-row functions do not combine multiple table rows into one result.",
        "Their results can be displayed in the SELECT list or used in other valid expressions.",
        "A function may return a different data type from its input.",
        "The examples in this chapter use PostgreSQL syntax unless a database-specific example is clearly labelled.",
      ]),
    ),
  ),

  lesson(
    "multi-row-functions",
    section(
      "Multi-row functions",
      paragraph(
        "A multi-row function processes values from multiple rows and returns one result for the rows it processes. These functions are commonly used to calculate summaries.",
      ),
      paragraph(
        "They are also called aggregate functions or group functions. Without GROUP BY, an aggregate query usually calculates one result for the entire set of input rows. With GROUP BY, it calculates a result for each group.",
      ),
      code(`-- One result for the complete table
SELECT AVG(salary) AS average_salary
FROM employees;

-- One result for each department
SELECT department, AVG(salary) AS average_salary
FROM employees
GROUP BY department;`),
    ),
    section(
      "Common multi-row functions",
      table(
        ["Function", "Purpose"],
        [
          ["COUNT", "Counts rows or non-NULL values."],
          ["SUM", "Calculates the total of non-NULL numeric values."],
          ["AVG", "Calculates the average of non-NULL numeric values."],
          ["MIN", "Finds the smallest non-NULL value."],
          ["MAX", "Finds the largest non-NULL value."],
        ],
      ),
    ),
    section(
      "NULL values in aggregate functions",
      paragraph(
        "Most aggregate functions ignore NULL input values. COUNT(*) is different because it counts rows, including rows where one or more columns contain NULL. COUNT(column_name) counts only non-NULL values in that column.",
      ),
    ),
    section(
      "Important points",
      list([
        "Aggregate functions summarize multiple rows.",
        "GROUP BY creates separate groups for aggregate calculations.",
        "An aggregate query without GROUP BY calculates over the complete filtered input as one group.",
        "Aggregate functions are not used in the WHERE clause of the same query. Use HAVING when filtering groups by aggregate results.",
      ]),
    ),
  ),

  lesson(
    "aggregate-functions",
    section(
      "Aggregate functions",
      paragraph(
        "An aggregate function calculates one summary value from a set of input values. It can calculate a count, total, average, minimum, or maximum.",
      ),
      code(`SELECT
    COUNT(*) AS employee_count,
    SUM(salary) AS total_salary,
    AVG(salary) AS average_salary,
    MIN(salary) AS minimum_salary,
    MAX(salary) AS maximum_salary
FROM employees;`),
    ),
    section(
      "Aggregates without GROUP BY",
      paragraph(
        "When an aggregate query does not contain GROUP BY, PostgreSQL treats the input rows as one group. The query returns one summary row, even when the table contains many records.",
      ),
    ),
    section(
      "Aggregates with GROUP BY",
      paragraph(
        "When GROUP BY is present, the aggregate functions calculate a separate result for each group.",
      ),
      code(`SELECT
    department,
    COUNT(*) AS employee_count,
    AVG(salary) AS average_salary
FROM employees
GROUP BY department;`),
    ),
    section(
      "Important points",
      list([
        "COUNT(*) counts rows; COUNT(column) counts non-NULL values.",
        "SUM, AVG, MIN, and MAX ignore NULL input values.",
        "Except for COUNT, these aggregate functions return NULL when there are no input values to aggregate.",
        "Aggregate calculations do not update the original table.",
      ]),
    ),
  ),

  lesson(
    "count-function",
    section(
      "COUNT function",
      paragraph(
        "COUNT is an aggregate function used to count rows or non-NULL values. It is one of the most commonly used functions for checking the amount of data in a table.",
      ),
      code(`-- Count all rows
SELECT COUNT(*) AS employee_count
FROM employees;

-- Count non-NULL bonus values
SELECT COUNT(bonus) AS employees_with_bonus
FROM employees;

-- Count unique departments
SELECT COUNT(DISTINCT department) AS department_count
FROM employees;`),
    ),
    section(
      "COUNT(*) and COUNT(column)",
      table(
        ["Expression", "What it counts"],
        [
          [
            "COUNT(*)",
            "Every row in the input, even when some column values are NULL.",
          ],
          ["COUNT(bonus)", "Rows where bonus is not NULL."],
          [
            "COUNT(DISTINCT department)",
            "Different non-NULL department values.",
          ],
        ],
      ),
    ),
    section(
      "COUNT with GROUP BY",
      code(`SELECT
    department,
    COUNT(*) AS employee_count
FROM employees
GROUP BY department
ORDER BY department;`),
    ),
    section(
      "Important points",
      list([
        "COUNT returns a BIGINT result in PostgreSQL.",
        "COUNT(*) counts records, not just non-NULL values in one column.",
        "COUNT(column) ignores NULL values in that column.",
        "COUNT returns zero when there are no input rows.",
      ]),
    ),
  ),

  lesson(
    "sum-function",
    section(
      "SUM function",
      paragraph(
        "SUM is an aggregate function used to calculate the total of non-NULL numeric values in a column or expression.",
      ),
      code(`SELECT SUM(salary) AS total_salary
FROM employees;`),
    ),
    section(
      "SUM for selected rows",
      code(`SELECT SUM(salary) AS it_salary_total
FROM employees
WHERE department = 'IT';`),
    ),
    section(
      "SUM with GROUP BY",
      code(`SELECT
    department,
    SUM(salary) AS department_salary_total
FROM employees
GROUP BY department
ORDER BY department;`),
    ),
    section(
      "Important points",
      list([
        "SUM works with numeric inputs.",
        "NULL values are ignored.",
        "SUM returns NULL when there are no non-NULL input values.",
        "Use COALESCE when you need to display zero instead of a NULL aggregate result.",
      ]),
      code(`SELECT COALESCE(SUM(bonus), 0) AS total_bonus
FROM employees;`),
    ),
  ),

  lesson(
    "avg-function",
    section(
      "AVG function",
      paragraph(
        "AVG is an aggregate function that calculates the arithmetic mean of non-NULL numeric values.",
      ),
      code(`SELECT AVG(salary) AS average_salary
FROM employees;`),
    ),
    section(
      "How the average is calculated",
      paragraph(
        "The average is calculated by adding the non-NULL input values and dividing the total by the number of non-NULL values.",
      ),
      code(`SELECT
    SUM(salary) AS total_salary,
    COUNT(salary) AS salary_count,
    AVG(salary) AS average_salary
FROM employees;`),
    ),
    section(
      "AVG with GROUP BY",
      code(`SELECT
    department,
    AVG(salary) AS average_salary
FROM employees
GROUP BY department
ORDER BY department;`),
    ),
    section(
      "Important points",
      list([
        "AVG ignores NULL input values.",
        "The average is not necessarily an integer.",
        "PostgreSQL returns a numeric result for AVG over integer input.",
        "AVG returns NULL if there are no non-NULL input values.",
      ]),
    ),
  ),

  lesson(
    "min-function",
    section(
      "MIN function",
      paragraph(
        "MIN is an aggregate function that returns the smallest non-NULL value from a set of input values.",
      ),
      code(`SELECT MIN(salary) AS lowest_salary
FROM employees;`),
    ),
    section(
      "MIN with different data types",
      paragraph(
        "MIN is not limited to numeric columns. It can also return the earliest date or the lowest value according to the applicable ordering rules for a supported data type.",
      ),
      code(`SELECT
    MIN(salary) AS lowest_salary,
    MIN(joining_date) AS earliest_joining_date
FROM employees;`),
    ),
    section(
      "MIN with GROUP BY",
      code(`SELECT
    department,
    MIN(salary) AS minimum_salary
FROM employees
GROUP BY department
ORDER BY department;`),
    ),
    section(
      "Important points",
      list([
        "MIN ignores NULL values.",
        "It returns NULL when there are no non-NULL input values.",
        "The result depends on the ordering rules of the input data type.",
        "MIN calculates a result for every group when used with GROUP BY.",
      ]),
    ),
  ),

  lesson(
    "max-function",
    section(
      "MAX function",
      paragraph(
        "MAX is an aggregate function that returns the largest non-NULL value from a set of input values.",
      ),
      code(`SELECT MAX(salary) AS highest_salary
FROM employees;`),
    ),
    section(
      "MAX with different data types",
      paragraph(
        "MAX can work with supported sortable data types, including numbers, dates, and text. For a date column, it returns the latest date.",
      ),
      code(`SELECT
    MAX(salary) AS highest_salary,
    MAX(joining_date) AS latest_joining_date
FROM employees;`),
    ),
    section(
      "MAX with GROUP BY",
      code(`SELECT
    department,
    MAX(salary) AS maximum_salary
FROM employees
GROUP BY department
ORDER BY department;`),
    ),
    section(
      "Important points",
      list([
        "MAX ignores NULL values.",
        "It returns NULL when there are no non-NULL input values.",
        "The result depends on the ordering rules of the input data type.",
        "MAX calculates a separate result for each group when used with GROUP BY.",
      ]),
    ),
  ),

  lesson(
    "group-by",
    section(
      "GROUP BY clause",
      paragraph(
        "GROUP BY collects rows that have the same value for one or more grouping expressions. Aggregate functions can then calculate a separate summary for each group.",
      ),
      code(`SELECT
    department,
    COUNT(*) AS employee_count,
    AVG(salary) AS average_salary
FROM employees
GROUP BY department
ORDER BY department;`),
    ),
    section(
      "How grouping works",
      list([
        "The database identifies rows with matching grouping values.",
        "Rows with the same grouping values belong to the same group.",
        "Aggregate functions calculate a result for each group.",
        "The query returns one result row for each group.",
      ]),
    ),
    section(
      "Grouping by multiple columns",
      paragraph(
        "You can group by more than one column. Each unique combination of grouping values forms a separate group.",
      ),
      code(`SELECT
    department,
    city,
    COUNT(*) AS employee_count
FROM employees
GROUP BY department, city
ORDER BY department, city;`),
    ),
    section(
      "Important points",
      list([
        "GROUP BY does not modify the original records.",
        "A selected column that is not aggregated generally needs to appear in GROUP BY, unless PostgreSQL can establish a permitted functional dependency.",
        "NULL values in a grouping column are collected into the same group.",
        "WHERE filters rows before grouping; HAVING filters groups after grouping.",
      ]),
    ),
  ),

  lesson(
    "having-clause",
    section(
      "HAVING clause",
      paragraph(
        "HAVING filters groups based on a condition. It is commonly used with GROUP BY when the condition includes an aggregate function.",
      ),
      code(`SELECT
    department,
    COUNT(*) AS employee_count
FROM employees
GROUP BY department
HAVING COUNT(*) >= 3;`),
    ),
    section(
      "HAVING with aggregate conditions",
      code(`SELECT
    department,
    AVG(salary) AS average_salary
FROM employees
GROUP BY department
HAVING AVG(salary) > 60000
ORDER BY department;`),
    ),
    section(
      "WHERE and HAVING together",
      paragraph(
        "WHERE first filters the input rows. GROUP BY then forms groups from the remaining rows. HAVING finally removes groups that do not satisfy its condition.",
      ),
      code(`SELECT
    department,
    COUNT(*) AS employee_count,
    AVG(salary) AS average_salary
FROM employees
WHERE salary >= 40000
GROUP BY department
HAVING COUNT(*) >= 2
ORDER BY department;`),
    ),
    section(
      "Important PostgreSQL detail",
      paragraph(
        "HAVING is commonly used with GROUP BY, but PostgreSQL also permits HAVING without an explicit GROUP BY. In that case, the input rows are treated as one group. This is more precise than saying HAVING can never be used without GROUP BY.",
      ),
      code(`SELECT COUNT(*) AS employee_count
FROM employees
HAVING COUNT(*) > 0;`),
    ),
  ),

  lesson(
    "where-vs-having",
    section(
      "WHERE vs HAVING",
      paragraph(
        "WHERE and HAVING both filter query results, but they operate at different stages. WHERE filters individual input rows. HAVING filters groups after grouping and aggregation.",
      ),
      table(
        ["WHERE", "HAVING"],
        [
          ["Filters individual rows.", "Filters groups of rows."],
          ["Applied before GROUP BY.", "Applied after grouping."],
          [
            "Cannot use an aggregate function of the same query level in its condition.",
            "Can use aggregate functions in its condition.",
          ],
          [
            "Reduces rows that enter grouping.",
            "Removes groups from the grouped result.",
          ],
          [
            "Can be used without GROUP BY.",
            "Can be used without explicit GROUP BY in PostgreSQL; the input is treated as one group.",
          ],
        ],
      ),
    ),
    section(
      "Example using WHERE",
      paragraph(
        "This query selects only employees whose salary is at least 50000 before any grouping takes place.",
      ),
      code(`SELECT department, COUNT(*) AS employee_count
FROM employees
WHERE salary >= 50000
GROUP BY department;`),
    ),
    section(
      "Example using HAVING",
      paragraph(
        "This query first groups employees by department and then retains only departments containing at least three employees.",
      ),
      code(`SELECT department, COUNT(*) AS employee_count
FROM employees
GROUP BY department
HAVING COUNT(*) >= 3;`),
    ),
    section(
      "Using both clauses",
      code(`SELECT
    department,
    AVG(salary) AS average_salary
FROM employees
WHERE salary >= 50000
GROUP BY department
HAVING AVG(salary) > 65000;`),
    ),
    section(
      "Performance and query clarity",
      paragraph(
        "When a condition is about individual rows, prefer WHERE. Filtering rows before grouping can reduce the work required for aggregation. Use HAVING for conditions about grouped results.",
      ),
    ),
  ),

  lesson(
    "string-functions",
    section(
      "String functions",
      paragraph(
        "String functions perform operations on text values. They can change letter case, extract part of a string, combine strings, count characters, or replace text.",
      ),
    ),
    section(
      "Common string functions",
      table(
        ["Function", "Purpose"],
        [
          ["UPPER", "Converts text to uppercase."],
          ["LOWER", "Converts text to lowercase."],
          ["INITCAP", "Capitalizes the first letter of each word."],
          ["SUBSTR / SUBSTRING", "Extracts part of a string."],
          ["CONCAT", "Combines string values."],
          ["LENGTH", "Counts characters in a string."],
          ["REPLACE", "Replaces matching text within a string."],
        ],
      ),
    ),
    section(
      "Using string functions with table columns",
      code(`SELECT
    name,
    UPPER(name) AS uppercase_name,
    LOWER(name) AS lowercase_name,
    LENGTH(name) AS name_length
FROM employees;`),
    ),
    section(
      "Using string functions with literal values",
      code(`SELECT
    UPPER('sql'),
    LOWER('POSTGRESQL'),
    INITCAP('sql functions');`),
    ),
    section(
      "Important points",
      list([
        "String functions return calculated text results.",
        "They do not update the original column values.",
        "The function result can be used in a SELECT list or other valid expression.",
        "Some function behavior depends on the database locale and character encoding.",
      ]),
    ),
  ),

  lesson(
    "upper-lower-initcap",
    section(
      "UPPER, LOWER, and INITCAP",
      paragraph(
        "These functions change the letter case of text values. They are useful for displaying text in a consistent format.",
      ),
      table(
        ["Function", "Purpose", "Example result"],
        [
          [
            "UPPER",
            "Converts letters to uppercase.",
            "UPPER('sql desk') → SQL DESK",
          ],
          [
            "LOWER",
            "Converts letters to lowercase.",
            "LOWER('SQL DESK') → sql desk",
          ],
          [
            "INITCAP",
            "Capitalizes the first letter of each word and lowercases the remaining letters.",
            "INITCAP('sQL dESK') → Sql Desk",
          ],
        ],
      ),
    ),
    section(
      "Examples using employee names",
      code(`SELECT
    name,
    UPPER(name) AS uppercase_name,
    LOWER(name) AS lowercase_name,
    INITCAP(name) AS formatted_name
FROM employees;`),
    ),
    section(
      "Important points",
      list([
        "UPPER converts alphabetic characters to uppercase.",
        "LOWER converts alphabetic characters to lowercase.",
        "INITCAP capitalizes the first letter of each word, not just the first letter of the complete string.",
        "The original stored values remain unchanged.",
      ]),
    ),
  ),

  lesson(
    "substr-function",
    section(
      "SUBSTR function",
      paragraph(
        "SUBSTR extracts a portion of a string. It takes the original string, a starting position, and optionally the number of characters to return.",
      ),
      code(`SELECT SUBSTR('PostgreSQL', 5, 3) AS result;`),
    ),
    section(
      "Syntax",
      code(`SUBSTR(string, start_position, length)`),
      paragraph(
        "In this form, start_position identifies where extraction begins and length specifies the maximum number of characters to return.",
      ),
    ),
    section(
      "Examples",
      code(`-- Extract 4 characters starting at position 1
SELECT SUBSTR('DATABASE', 1, 4);

-- Extract characters starting at position 5
SELECT SUBSTR('PostgreSQL', 5);

-- Extract part of each employee name
SELECT name, SUBSTR(name, 1, 4) AS short_name
FROM employees;`),
    ),
    section(
      "PostgreSQL syntax note",
      paragraph(
        "PostgreSQL supports SUBSTR(string, start, count). It also provides the SQL-standard SUBSTRING syntax, such as SUBSTRING(string FROM start FOR count). Both forms can extract part of a text value.",
      ),
      code(`SELECT SUBSTRING('PostgreSQL' FROM 5 FOR 3);`),
    ),
  ),

  lesson(
    "concat-function",
    section(
      "CONCAT function",
      paragraph(
        "CONCAT combines two or more values into one text result. It is useful for joining names, labels, and other text values.",
      ),
      code(`SELECT CONCAT('SQL', ' ', 'Desk') AS product_name;`),
    ),
    section(
      "CONCAT with table columns",
      code(`SELECT
    CONCAT(name, ' - ', department) AS employee_details
FROM employees;`),
    ),
    section(
      "CONCAT and NULL values in PostgreSQL",
      paragraph(
        "PostgreSQL CONCAT ignores NULL arguments and combines the remaining values. This differs from the string concatenation operator ||, which returns NULL if either operand is NULL.",
      ),
      code(`SELECT
    CONCAT('SQL', NULL, 'Desk') AS concat_result,
    'SQL' || NULL || 'Desk' AS operator_result;`),
    ),
    section(
      "Important points",
      list([
        "CONCAT can accept multiple arguments.",
        "The result is text.",
        "PostgreSQL converts non-string arguments to text where supported.",
        "CONCAT ignores NULL arguments; it does not replace them with an explicit text value.",
      ]),
    ),
  ),

  lesson(
    "length-function",
    section(
      "LENGTH function",
      paragraph(
        "LENGTH returns the number of characters in a string. It is useful for checking text length or identifying values that do not follow an expected format.",
      ),
      code(`SELECT LENGTH('PostgreSQL') AS character_count;`),
    ),
    section(
      "LENGTH with a table column",
      code(`SELECT
    name,
    LENGTH(name) AS name_length
FROM employees
ORDER BY name_length DESC;`),
    ),
    section(
      "Characters and bytes are different",
      paragraph(
        "LENGTH counts characters in a text value. OCTET_LENGTH counts the number of bytes used to represent the value. A character can occupy more than one byte in a multibyte encoding such as UTF-8.",
      ),
      code(`SELECT
    LENGTH('SQL') AS character_count,
    OCTET_LENGTH('SQL') AS byte_count;`),
    ),
    section(
      "Important points",
      list([
        "LENGTH returns an integer.",
        "An empty string has length zero.",
        "LENGTH(NULL) returns NULL.",
        "For PostgreSQL character data, trailing spaces in fixed-length CHAR values are stripped when converted to text for string functions.",
      ]),
    ),
  ),

  lesson(
    "replace-function",
    section(
      "REPLACE function",
      paragraph(
        "REPLACE searches for all occurrences of a specified substring in a string and replaces them with another substring.",
      ),
      code(`SELECT REPLACE(
    'SQL is useful. SQL is widely used.',
    'SQL',
    'PostgreSQL'
) AS updated_text;`),
    ),
    section(
      "Syntax",
      code(`REPLACE(string, from_substring, to_substring)`),
      paragraph(
        "The first argument is the original string. The second argument is the text to search for. The third argument is the replacement text.",
      ),
    ),
    section(
      "REPLACE with employee data",
      code(`SELECT
    name,
    REPLACE(name, 'a', '@') AS modified_name
FROM employees;`),
    ),
    section(
      "Important points",
      list([
        "REPLACE returns a new text result.",
        "All occurrences of the specified substring are replaced.",
        "The original stored value is not changed.",
        "The replacement is case-sensitive for ordinary text comparisons.",
      ]),
    ),
  ),

  lesson(
    "numeric-functions",
    section(
      "Numeric functions",
      paragraph(
        "Numeric functions perform calculations or transformations on numeric values. They are useful for rounding amounts, finding absolute values, and performing mathematical operations.",
      ),
      table(
        ["Function", "Purpose", "Example"],
        [
          ["ABS", "Returns the absolute value.", "ABS(-25) → 25"],
          [
            "ROUND",
            "Rounds a number to a specified decimal precision.",
            "ROUND(12.345, 2) → 12.35",
          ],
          [
            "CEIL",
            "Returns the smallest integer greater than or equal to the value.",
            "CEIL(4.2) → 5",
          ],
          [
            "FLOOR",
            "Returns the largest integer less than or equal to the value.",
            "FLOOR(4.8) → 4",
          ],
          ["POWER", "Raises a value to a power.", "POWER(2, 3) → 8"],
          ["MOD", "Returns the remainder after division.", "MOD(17, 5) → 2"],
        ],
      ),
    ),
    section(
      "Examples with salary",
      code(`SELECT
    name,
    salary,
    ROUND(salary * 1.075, 2) AS revised_salary
FROM employees;`),
    ),
    section(
      "Important points",
      list([
        "Numeric functions return calculated values; they do not update table records.",
        "Check the data type and precision of the result when using decimal calculations.",
        "ROUND can accept a second argument to specify decimal places.",
        "The next topic explains MOD in more detail.",
      ]),
    ),
  ),

  lesson(
    "mod-function",
    section(
      "MOD function",
      paragraph(
        "MOD returns the remainder after dividing one numeric value by another. It is useful for checking divisibility and identifying remainder values.",
      ),
      code(`SELECT MOD(17, 5) AS remainder;`),
    ),
    section(
      "Syntax",
      code(`MOD(dividend, divisor)`),
      paragraph(
        "The dividend is the value being divided. The divisor is the value by which it is divided. The function returns the remainder.",
      ),
    ),
    section(
      "Examples",
      code(`SELECT
    MOD(10, 2) AS first_remainder,
    MOD(17, 5) AS second_remainder,
    MOD(20, 3) AS third_remainder;`),
    ),
    section(
      "Using MOD with a table column",
      code(`-- Find employees whose empid is even
SELECT empid, name
FROM employees
WHERE MOD(empid, 2) = 0;`),
    ),
    section(
      "Important points",
      list([
        "MOD returns the remainder, not the quotient.",
        "The divisor must not be zero.",
        "PostgreSQL also supports the % modulo operator for supported numeric types.",
        "MOD does not change the values stored in the table.",
      ]),
    ),
  ),

  lesson(
    "date-time-functions",
    section(
      "Date and time functions",
      paragraph(
        "Date and time functions work with date, time, timestamp, and interval values. They can return the current date or time, calculate date-related values, and extract information from dates.",
      ),
    ),
    section(
      "Common current date and time expressions",
      table(
        ["Expression", "Result type", "Purpose"],
        [
          ["CURRENT_DATE", "date", "Current date."],
          [
            "CURRENT_TIME",
            "time with time zone",
            "Current time with time zone.",
          ],
          [
            "CURRENT_TIMESTAMP",
            "timestamp with time zone",
            "Current date and time.",
          ],
          ["LOCALTIME", "time without time zone", "Current local time."],
          [
            "LOCALTIMESTAMP",
            "timestamp without time zone",
            "Current local date and time.",
          ],
          ["NOW()", "timestamp with time zone", "Transaction start timestamp."],
        ],
      ),
    ),
    section(
      "Examples",
      code(`SELECT
    CURRENT_DATE AS today,
    CURRENT_TIME AS current_time,
    CURRENT_TIMESTAMP AS current_timestamp,
    NOW() AS transaction_time;`),
    ),
    section(
      "Working with date columns",
      code(`SELECT
    name,
    joining_date,
    CURRENT_DATE - joining_date AS days_since_joining
FROM employees;`),
    ),
    section(
      "Important points",
      list([
        "A DATE value stores a calendar date without a time of day.",
        "A TIMESTAMP stores a date and time.",
        "A TIMESTAMP WITH TIME ZONE represents an instant with time-zone-aware handling.",
        "CURRENT_DATE and CURRENT_TIMESTAMP in PostgreSQL are based on the start of the current transaction.",
        "The exact output display depends on the session settings and data type.",
      ]),
    ),
  ),

  lesson(
    "extract-function",
    section(
      "EXTRACT function",
      paragraph(
        "EXTRACT retrieves a specific field from a date, timestamp, time, or interval value. It is useful when a query needs only the year, month, day, or another date/time component.",
      ),
      code(`SELECT
    name,
    EXTRACT(YEAR FROM joining_date) AS joining_year,
    EXTRACT(MONTH FROM joining_date) AS joining_month,
    EXTRACT(DAY FROM joining_date) AS joining_day
FROM employees;`),
    ),
    section(
      "Syntax",
      code(`EXTRACT(field FROM source)`),
      table(
        ["Field", "Meaning"],
        [
          ["YEAR", "Year component."],
          ["MONTH", "Month component."],
          ["DAY", "Day component of a date or timestamp."],
          ["HOUR", "Hour component from a time or timestamp."],
          ["MINUTE", "Minute component."],
          ["SECOND", "Second component."],
        ],
      ),
    ),
    section(
      "EXTRACT with filtering",
      code(`SELECT name, joining_date
FROM employees
WHERE EXTRACT(YEAR FROM joining_date) = 2022;`),
    ),
    section(
      "Important points",
      list([
        "The field is written before FROM inside the function.",
        "The source must be a compatible date/time or interval value.",
        "PostgreSQL returns a numeric result from EXTRACT.",
        "EXTRACT reads part of a date/time value; it does not change the stored value.",
      ]),
    ),
  ),

  lesson(
    "to-char-function",
    section(
      "TO_CHAR function",
      paragraph(
        "TO_CHAR converts a date, timestamp, or numeric value into text using a specified format pattern. It is commonly used to display dates and numbers in a readable format.",
      ),
      code(`SELECT
    name,
    TO_CHAR(joining_date, 'DD Mon YYYY') AS formatted_joining_date
FROM employees;`),
    ),
    section(
      "Common date format patterns",
      table(
        ["Pattern", "Meaning"],
        [
          ["YYYY", "Four-digit year."],
          ["MM", "Two-digit month number."],
          ["Month", "Full month name."],
          ["Mon", "Three-letter month abbreviation."],
          ["DD", "Day of the month."],
          ["Day", "Full day name."],
          ["Dy", "Abbreviated day name."],
        ],
      ),
    ),
    section(
      "Formatting a timestamp",
      code(`SELECT TO_CHAR(
    CURRENT_TIMESTAMP,
    'DD Mon YYYY HH12:MI:SS AM'
) AS formatted_timestamp;`),
    ),
    section(
      "Formatting numeric values",
      code(`SELECT TO_CHAR(12500.5, '99,999.99') AS formatted_amount;`),
    ),
    section(
      "Important points",
      list([
        "TO_CHAR returns text, not a DATE or TIMESTAMP value.",
        "The format pattern controls how the value is displayed.",
        "Use YYYY for the four-digit year and MM for the month number.",
        "TO_CHAR is for formatting output; use date/time types for date calculations and comparisons.",
      ]),
    ),
  ),

  lesson(
    "null-functions",
    section(
      "NULL-handling functions and expressions",
      paragraph(
        "NULL represents missing or unknown information. NULL-handling expressions help queries provide a replacement value or turn a particular value into NULL when required.",
      ),
    ),
    section(
      "COALESCE",
      paragraph(
        "COALESCE returns the first argument that is not NULL. It can accept two or more expressions.",
      ),
      code(`SELECT
    name,
    COALESCE(bonus, 0) AS displayed_bonus
FROM employees;`),
    ),
    section(
      "NULLIF",
      paragraph(
        "NULLIF compares two expressions. It returns NULL when the values are equal; otherwise, it returns the first expression.",
      ),
      code(`SELECT NULLIF(10, 10) AS result_one,
       NULLIF(10, 5) AS result_two;`),
    ),
    section(
      "Using NULLIF to avoid division by zero",
      code(`SELECT
    salary::numeric / NULLIF(bonus, 0) AS salary_to_bonus_ratio
FROM employees;`),
      paragraph(
        "When bonus is zero, NULLIF returns NULL, so the division produces NULL instead of raising a division-by-zero error. A NULL bonus also remains NULL.",
      ),
    ),
    section(
      "Important points",
      list([
        "COALESCE provides the first non-NULL expression.",
        "NULLIF returns NULL when its two arguments compare equal.",
        "PostgreSQL requires the COALESCE arguments to be convertible to a common result type.",
        "COALESCE is a SQL conditional expression, even though it looks like a function call.",
      ]),
    ),
  ),

  lesson(
    "nvl-and-coalesce",
    section(
      "NVL and COALESCE",
      paragraph(
        "NVL is an Oracle function used to return a replacement value when an expression is NULL. COALESCE is the SQL-standard expression used for the same basic purpose and is supported by PostgreSQL.",
      ),
    ),
    section(
      "Oracle NVL syntax",
      code(`-- Oracle SQL
SELECT name, NVL(bonus, 0) AS displayed_bonus
FROM employees;`),
      paragraph(
        "In this example, the query displays zero when bonus is NULL. The replacement does not have to be zero; it can be another compatible value.",
      ),
    ),
    section(
      "PostgreSQL COALESCE syntax",
      code(`-- PostgreSQL
SELECT name, COALESCE(bonus, 0) AS displayed_bonus
FROM employees;`),
    ),
    section(
      "NVL and COALESCE comparison",
      table(
        ["NVL", "COALESCE"],
        [
          [
            "Oracle-specific function.",
            "SQL-standard conditional expression supported by PostgreSQL.",
          ],
          ["Takes two arguments.", "Takes two or more arguments."],
          [
            "Returns the first argument when it is not NULL; otherwise the second.",
            "Returns the first argument that is not NULL.",
          ],
          [
            "Not available as a built-in PostgreSQL function.",
            "Use this in PostgreSQL for NULL replacement.",
          ],
        ],
      ),
    ),
    section(
      "Using multiple fallback values",
      code(`SELECT COALESCE(bonus, salary, 0) AS amount
FROM employees;`),
      paragraph(
        "The expression checks bonus first, then salary, and finally returns zero if both earlier expressions are NULL. All arguments must be convertible to a common data type.",
      ),
    ),
  ),

  lesson(
    "sysdate-and-current-date",
    section(
      "SYSDATE and CURRENT_DATE",
      paragraph(
        "SYSDATE is an Oracle function that returns the current date and time from the database server system. PostgreSQL uses different date and time expressions, including CURRENT_DATE and CURRENT_TIMESTAMP.",
      ),
    ),
    section(
      "Oracle and PostgreSQL comparison",
      table(
        ["Oracle", "PostgreSQL equivalent or related expression", "Result"],
        [
          [
            "SYSDATE",
            "CURRENT_TIMESTAMP",
            "Current date and time with time-zone-aware PostgreSQL type.",
          ],
          [
            "SYSDATE",
            "clock_timestamp()",
            "Actual current clock time; can change during statement execution.",
          ],
          [
            "TRUNC(SYSDATE)",
            "CURRENT_DATE",
            "Current calendar date without a time of day.",
          ],
        ],
      ),
    ),
    section(
      "PostgreSQL examples",
      code(`SELECT
    CURRENT_DATE AS today,
    CURRENT_TIMESTAMP AS current_timestamp,
    NOW() AS transaction_time,
    CLOCK_TIMESTAMP() AS actual_clock_time;`),
    ),
    section(
      "Transaction time and clock time",
      paragraph(
        "CURRENT_TIMESTAMP and NOW() return the start time of the current transaction in PostgreSQL. CLOCK_TIMESTAMP() returns the actual current time and can change even while one statement is running.",
      ),
    ),
    section(
      "Important points",
      list([
        "CURRENT_DATE returns a date, not a full timestamp.",
        "CURRENT_TIMESTAMP returns a timestamp with time zone.",
        "NOW() is equivalent to the transaction timestamp in PostgreSQL.",
        "Choose the expression based on whether you need only a date, transaction time, or changing clock time.",
        "SYSDATE is Oracle syntax; do not copy it unchanged into PostgreSQL queries.",
      ]),
    ),
  ),

  lesson(
    "dual-table",
    section(
      "DUAL table",
      paragraph(
        "DUAL is a special one-row table used in Oracle SQL examples when a query needs to evaluate a literal value or expression without reading an application table.",
      ),
      code(`-- Oracle SQL
SELECT UPPER('sql desk')
FROM DUAL;`),
    ),
    section(
      "PostgreSQL does not require DUAL",
      paragraph(
        "PostgreSQL can evaluate expressions directly with SELECT. It does not require an Oracle-style DUAL table for these queries.",
      ),
      code(`-- PostgreSQL
SELECT UPPER('sql desk') AS result;

SELECT 10 + 20 AS total;

SELECT CURRENT_DATE AS today;`),
    ),
    section(
      "Using functions without a table",
      paragraph(
        "You can call a function with literal values directly in a SELECT statement. You can also use functions with table columns when the query reads from a table.",
      ),
      code(`-- Literal input
SELECT CONCAT('SQL', 'Desk') AS product_name;

-- Column input
SELECT name, UPPER(name) AS uppercase_name
FROM employees;`),
    ),
    section(
      "Important points",
      list([
        "DUAL is associated with Oracle SQL examples.",
        "PostgreSQL supports SELECT expressions without a FROM clause.",
        "Do not add FROM DUAL to PostgreSQL queries unless you have deliberately created a table with that name.",
        "The DUAL table is not needed to call built-in functions in PostgreSQL.",
      ]),
    ),
  ),
];
