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

export const chapter05Lessons = [
  lesson(
    'operators-overview',
    section(
      'SQL operators',
      paragraph(
        'An operator is a symbol or keyword that performs an operation on one or more values. Operators are commonly used in expressions and conditions. They help calculate values, compare data, combine conditions, search for values, and combine query results.'
      )
    ),
    section(
      'Main operator categories',
      table(
        ['Category', 'Purpose', 'Examples'],
        [
          ['Arithmetic', 'Perform calculations', '+, -, *, /'],
          ['Comparison', 'Compare two values', '=, <>, >, <, >=, <='],
          ['Logical', 'Combine or reverse conditions', 'AND, OR, NOT'],
          ['Special', 'Check membership, ranges, patterns, and NULL', 'IN, BETWEEN, LIKE, IS NULL'],
          ['Set operators', 'Combine results from multiple queries', 'UNION, UNION ALL, INTERSECT, EXCEPT'],
        ]
      )
    ),
    section(
      'Where operators are used',
      paragraph(
        'Arithmetic operators are often used in SELECT expressions. Comparison and logical operators are commonly used in WHERE conditions. Set operators combine the results of separate SELECT queries.'
      ),
      code(`SELECT name, salary * 12 AS annual_salary
FROM employees
WHERE department = 'IT'
  AND salary >= 60000;`)
    ),
    section(
      'Important points',
      list([
        'An operator does not necessarily modify stored data. Its effect depends on the SQL statement in which it is used.',
        'Comparison conditions can produce TRUE, FALSE, or UNKNOWN when NULL values are involved.',
        'Use parentheses when combining conditions to make the intended logic clear.',
        'The operators in this chapter use PostgreSQL-compatible examples.',
      ])
    )
  ),

  lesson(
    'arithmetic-operators',
    section(
      'Arithmetic operators',
      paragraph(
        'Arithmetic operators perform mathematical calculations on numeric values. They can be used with numbers, numeric columns, and expressions.'
      ),
      table(
        ['Operator', 'Operation', 'Example', 'Result'],
        [
          ['+', 'Addition', '10 + 5', '15'],
          ['-', 'Subtraction', '10 - 5', '5'],
          ['*', 'Multiplication', '10 * 5', '50'],
          ['/', 'Division', '10 / 5', '2'],
          ['%', 'Remainder (modulo)', '10 % 3', '1'],
          ['^', 'Exponentiation in PostgreSQL', '2 ^ 3', '8'],
        ]
      )
    ),
    section(
      'Using arithmetic operators with columns',
      paragraph(
        'An arithmetic expression can calculate a new value for the query result. The original column remains unchanged.'
      ),
      code(`SELECT
    name,
    salary,
    salary + 700 AS increased_salary,
    salary * 12 AS annual_salary
FROM employees;`)
    ),
    section(
      'Integer division and decimal results',
      paragraph(
        'In PostgreSQL, when both operands are integer types, division truncates the fractional part. Use a numeric value such as 2.0 when you need a decimal result.'
      ),
      code(`SELECT
    5 / 2 AS integer_result,
    5.0 / 2 AS decimal_result;`),
      table(
        ['Expression', 'Result'],
        [
          ['5 / 2', '2'],
          ['5.0 / 2', '2.5000000000000000'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        'Arithmetic operators are mainly used with compatible numeric data types.',
        'The modulo operator (%) returns the remainder after division.',
        'The PostgreSQL exponentiation operator is ^.',
        'An arithmetic expression involving NULL generally returns NULL.',
        'Division by zero raises an error.',
      ])
    )
  ),

  lesson(
    'comparison-operators',
    section(
      'Comparison operators',
      paragraph(
        'Comparison operators compare two values. They are commonly used in WHERE conditions to filter rows based on whether a comparison is true.'
      ),
      table(
        ['Operator', 'Meaning', 'Example'],
        [
          ['=', 'Equal to', "department = 'IT'"],
          ['<>', 'Not equal to', "department <> 'IT'"],
          ['!=', 'Not equal to', "department != 'IT'"],
          ['>', 'Greater than', 'salary > 65000'],
          ['<', 'Less than', 'age < 30'],
          ['>=', 'Greater than or equal to', 'salary >= 60000'],
          ['<=', 'Less than or equal to', 'age <= 35'],
        ]
      )
    ),
    section(
      'Examples',
      code(`-- Employees earning more than 65000
SELECT name, salary
FROM employees
WHERE salary > 65000;

-- Employees not working in IT
SELECT name, department
FROM employees
WHERE department <> 'IT';

-- Employees aged 30 or below
SELECT name, age
FROM employees
WHERE age <= 30;`)
    ),
    section(
      'Important points',
      list([
        '<> is the standard SQL not-equal operator.',
        'PostgreSQL also accepts != as a synonym for <>.',
        'Text values must be enclosed in single quotes.',
        'Use compatible data types when comparing values.',
        'An ordinary comparison with NULL produces UNKNOWN, not TRUE or FALSE. Use IS NULL or IS NOT NULL to test for NULL.',
      ])
    )
  ),

  lesson(
    'logical-operators',
    section(
      'Logical operators',
      paragraph(
        'Logical operators combine conditions or reverse the result of a condition. They are commonly used in WHERE clauses when a query needs more than one condition.'
      ),
      table(
        ['Operator', 'Purpose'],
        [
          ['AND', 'TRUE only when both conditions are TRUE.'],
          ['OR', 'TRUE when at least one condition is TRUE.'],
          ['NOT', 'Reverses TRUE and FALSE; UNKNOWN remains UNKNOWN.'],
        ]
      )
    ),
    section(
      'Three-valued logic',
      paragraph(
        'SQL uses three truth values: TRUE, FALSE, and UNKNOWN. UNKNOWN commonly appears when a condition involves NULL. A WHERE clause returns only rows for which its condition is TRUE.'
      ),
      table(
        ['A', 'B', 'A AND B', 'A OR B'],
        [
          ['TRUE', 'TRUE', 'TRUE', 'TRUE'],
          ['TRUE', 'FALSE', 'FALSE', 'TRUE'],
          ['TRUE', 'UNKNOWN', 'UNKNOWN', 'TRUE'],
          ['FALSE', 'FALSE', 'FALSE', 'FALSE'],
          ['FALSE', 'UNKNOWN', 'FALSE', 'UNKNOWN'],
          ['UNKNOWN', 'UNKNOWN', 'UNKNOWN', 'UNKNOWN'],
        ]
      )
    ),
    section(
      'Combining conditions',
      code(`SELECT name, department, salary
FROM employees
WHERE department = 'IT'
  AND salary >= 60000;`)
    ),
    section(
      'Precedence and parentheses',
      paragraph(
        'When multiple logical operators are used, NOT is evaluated before AND, and AND before OR. Parentheses make the intended grouping explicit and help prevent incorrect results.'
      ),
      code(`SELECT name, department, salary
FROM employees
WHERE department = 'IT'
   OR (department = 'Sales' AND salary > 70000);`)
    )
  ),

  lesson(
    'and-operator',
    section(
      'AND operator',
      paragraph(
        'AND is a logical operator used when all specified conditions must be TRUE for a row to be included in the result.'
      ),
      code(`SELECT name, department, salary
FROM employees
WHERE department = 'IT'
  AND salary > 65000;`)
    ),
    section(
      'How AND works',
      table(
        ['Condition 1', 'Condition 2', 'Result'],
        [
          ['TRUE', 'TRUE', 'TRUE'],
          ['TRUE', 'FALSE', 'FALSE'],
          ['FALSE', 'TRUE', 'FALSE'],
          ['FALSE', 'FALSE', 'FALSE'],
          ['TRUE', 'UNKNOWN', 'UNKNOWN'],
          ['FALSE', 'UNKNOWN', 'FALSE'],
        ]
      )
    ),
    section(
      'Using AND with different columns',
      paragraph(
        'AND is useful when conditions apply to different columns. Each condition must be satisfied by the same row.'
      ),
      code(`SELECT name, age, city
FROM employees
WHERE age < 30
  AND city = 'Bengaluru';`)
    ),
    section(
      'Important points',
      list([
        'Both conditions must be TRUE for AND to return TRUE.',
        'The conditions can use the same column or different columns.',
        'You can combine more than two conditions using AND.',
        'If one condition is FALSE, the complete AND condition is FALSE, even if another condition is UNKNOWN.',
      ])
    )
  ),

  lesson(
    'or-operator',
    section(
      'OR operator',
      paragraph(
        'OR is a logical operator used when at least one of the specified conditions must be TRUE for a row to be included in the result.'
      ),
      code(`SELECT name, department
FROM employees
WHERE department = 'IT'
   OR department = 'HR';`)
    ),
    section(
      'How OR works',
      table(
        ['Condition 1', 'Condition 2', 'Result'],
        [
          ['TRUE', 'TRUE', 'TRUE'],
          ['TRUE', 'FALSE', 'TRUE'],
          ['FALSE', 'TRUE', 'TRUE'],
          ['FALSE', 'FALSE', 'FALSE'],
          ['TRUE', 'UNKNOWN', 'TRUE'],
          ['FALSE', 'UNKNOWN', 'UNKNOWN'],
        ]
      )
    ),
    section(
      'OR with different columns',
      paragraph(
        'OR can compare different columns. A row is included if either condition is TRUE.'
      ),
      code(`SELECT name, department, city
FROM employees
WHERE department = 'IT'
   OR city = 'Bengaluru';`)
    ),
    section(
      'Important points',
      list([
        'OR returns TRUE when at least one condition is TRUE.',
        'If all conditions are FALSE, the result is FALSE.',
        'If no condition is TRUE and at least one is UNKNOWN, the result is UNKNOWN.',
        'When checking several possible values in the same column, IN can often make the query shorter.',
      ])
    )
  ),

  lesson(
    'not-operator',
    section(
      'NOT operator',
      paragraph(
        'NOT is a logical operator that reverses a condition. TRUE becomes FALSE, FALSE becomes TRUE, and UNKNOWN remains UNKNOWN.'
      ),
      code(`SELECT name, department
FROM employees
WHERE NOT department = 'IT';`)
    ),
    section(
      'NOT truth table',
      table(
        ['Condition', 'NOT condition'],
        [
          ['TRUE', 'FALSE'],
          ['FALSE', 'TRUE'],
          ['UNKNOWN', 'UNKNOWN'],
        ]
      )
    ),
    section(
      'Examples',
      code(`-- Employees whose age is not below 30
SELECT name, age
FROM employees
WHERE NOT age < 30;

-- Employees who are not in the IT department
SELECT name, department
FROM employees
WHERE NOT (department = 'IT');`)
    ),
    section(
      'Important points',
      list([
        'NOT reverses a logical condition.',
        'Parentheses can make the condition being reversed easier to understand.',
        'NOT does not turn UNKNOWN into TRUE.',
        'For missing values, use IS NOT NULL rather than NOT column = NULL.',
      ])
    )
  ),

  lesson(
    'in-operator',
    section(
      'IN operator',
      paragraph(
        'IN checks whether a value matches any value in a specified list. It is a shorter alternative to writing several equality conditions connected by OR.'
      ),
      code(`SELECT name, department
FROM employees
WHERE department IN ('IT', 'HR', 'Sales');`)
    ),
    section(
      'Equivalent OR condition',
      paragraph(
        'The following two queries have the same intended meaning for these non-NULL list values.'
      ),
      code(`-- Using IN
SELECT name
FROM employees
WHERE department IN ('IT', 'HR', 'Sales');

-- Using OR
SELECT name
FROM employees
WHERE department = 'IT'
   OR department = 'HR'
   OR department = 'Sales';`)
    ),
    section(
      'IN with numeric values',
      code(`SELECT name, employee_id
FROM employees
WHERE employee_id IN (101, 105, 110);`)
    ),
    section(
      'Important points',
      list([
        'IN returns TRUE when the left-hand value matches at least one value in the list.',
        'The values in the list should be compatible with the expression being compared.',
        'If there is no match and the list contains NULL, the result can be UNKNOWN rather than FALSE.',
        'IN can also be used with a subquery; that form is covered in the Subqueries chapter.',
      ])
    )
  ),

  lesson(
    'not-in-operator',
    section(
      'NOT IN operator',
      paragraph(
        'NOT IN checks whether a value does not match any value in the specified list. It is commonly used to exclude selected values.'
      ),
      code(`SELECT name, department
FROM employees
WHERE department NOT IN ('IT', 'HR');`)
    ),
    section(
      'Equivalent NOT and IN condition',
      paragraph(
        'For a list without NULL values, NOT IN is equivalent to applying NOT to the corresponding IN condition.'
      ),
      code(`SELECT name, department
FROM employees
WHERE NOT (department IN ('IT', 'HR'));`)
    ),
    section(
      'Important NULL warning',
      paragraph(
        'Be careful when the NOT IN list contains NULL. If a value does not match any listed value, the comparison with NULL can make the overall result UNKNOWN. WHERE does not return UNKNOWN rows.'
      ),
      code(`-- This returns no rows because the list contains NULL
SELECT name
FROM employees
WHERE department NOT IN ('IT', NULL);

-- Use a list without NULL when that is the intended meaning
SELECT name
FROM employees
WHERE department NOT IN ('IT', 'HR');`)
    ),
    section(
      'Important points',
      list([
        'NOT IN excludes rows matching any listed value.',
        'NULL in the list can make nonmatching comparisons UNKNOWN.',
        'Check whether the list can contain NULL before relying on NOT IN.',
        'For more complex exclusions involving a query, NOT EXISTS is often a safer alternative and will be studied with subqueries.',
      ])
    )
  ),

  lesson(
    'between-operator',
    section(
      'BETWEEN operator',
      paragraph(
        'BETWEEN checks whether a value falls within a specified range. Both boundary values are included, so BETWEEN is an inclusive range operator.'
      ),
      code(`SELECT name, salary
FROM employees
WHERE salary BETWEEN 50000 AND 80000;`)
    ),
    section(
      'Equivalent comparison condition',
      paragraph(
        'For ordinary non-NULL values, BETWEEN is equivalent to checking that the value is greater than or equal to the lower boundary and less than or equal to the upper boundary.'
      ),
      code(`SELECT name, salary
FROM employees
WHERE salary >= 50000
  AND salary <= 80000;`)
    ),
    section(
      'BETWEEN with dates',
      code(`SELECT name, hire_date
FROM employees
WHERE hire_date BETWEEN DATE '2020-01-01'
                    AND DATE '2022-12-31';`)
    ),
    section(
      'Important points',
      list([
        'The lower and upper boundaries are included.',
        'The lower boundary should normally be less than or equal to the upper boundary.',
        'BETWEEN can be used with compatible numeric, date, and text values.',
        'If the tested value is NULL, the condition is UNKNOWN.',
        'For timestamp ranges, a half-open range is often more reliable than BETWEEN when the upper date should include an entire day.',
      ])
    )
  ),

  lesson(
    'not-between-operator',
    section(
      'NOT BETWEEN operator',
      paragraph(
        'NOT BETWEEN selects values outside the specified range. The boundary values are excluded from the result because BETWEEN includes them.'
      ),
      code(`SELECT name, salary
FROM employees
WHERE salary NOT BETWEEN 50000 AND 80000;`)
    ),
    section(
      'Equivalent comparison condition',
      paragraph(
        'For non-NULL values, NOT BETWEEN is equivalent to checking whether a value is below the lower boundary or above the upper boundary.'
      ),
      code(`SELECT name, salary
FROM employees
WHERE salary < 50000
   OR salary > 80000;`)
    ),
    section(
      'Important points',
      list([
        'Values equal to either boundary are not returned by NOT BETWEEN.',
        'NULL values do not pass the condition because the result is UNKNOWN.',
        'Use the correct order and compatible types for the range boundaries.',
        'NOT BETWEEN does not modify any stored value.',
      ])
    )
  ),

  lesson(
    'like-operator',
    section(
      'LIKE operator',
      paragraph(
        'LIKE is used to compare text against a pattern. The pattern can contain ordinary characters and wildcard characters.'
      ),
      code(`SELECT name
FROM employees
WHERE name LIKE 'S%';`)
    ),
    section(
      'Basic patterns',
      table(
        ['Pattern', 'Meaning'],
        [
          ["'S%'", 'Text starting with S'],
          ["'%e'", 'Text ending with e'],
          ["'%a%'", 'Text containing a'],
          ["'_a%'", 'Second character is a'],
          ["'_____'", 'Exactly five characters'],
        ]
      )
    ),
    section(
      'LIKE and case sensitivity',
      paragraph(
        'LIKE is case-sensitive in ordinary PostgreSQL text comparisons. PostgreSQL also provides ILIKE for case-insensitive pattern matching according to the active locale.'
      ),
      code(`-- Case-sensitive pattern match
SELECT name
FROM employees
WHERE name LIKE 's%';

-- Case-insensitive PostgreSQL pattern match
SELECT name
FROM employees
WHERE name ILIKE 's%';`)
    ),
    section(
      'Important points',
      list([
        'LIKE matches the entire string against the pattern.',
        'Use % at the beginning and end when searching for a sequence anywhere within a string.',
        'Use ILIKE for case-insensitive matching in PostgreSQL.',
        'ILIKE is a PostgreSQL extension and is not part of the SQL standard.',
        'The NOT LIKE form selects strings that do not match the pattern, subject to NULL behavior.',
      ])
    )
  ),

  lesson(
    'pattern-matching',
    section(
      'Pattern matching and wildcards',
      paragraph(
        'Pattern matching checks whether text follows a specified character pattern. In a LIKE pattern, % and _ are wildcard characters. They allow a query to match text without specifying every character.'
      )
    ),
    section(
      'Wildcard characters',
      table(
        ['Wildcard', 'Meaning', 'Example'],
        [
          ['%', 'Matches any sequence of zero or more characters', "'A%'"],
          ['_', 'Matches exactly one character', "'A_'"],
        ]
      )
    ),
    section(
      'Common search patterns',
      code(`-- Names starting with S
SELECT name FROM employees
WHERE name LIKE 'S%';

-- Names ending with E
SELECT name FROM employees
WHERE name LIKE '%E';

-- Names containing the letter A
SELECT name FROM employees
WHERE name ILIKE '%a%';

-- Names with exactly five characters
SELECT name FROM employees
WHERE name LIKE '_____';

-- Names with A in the second character position
SELECT name FROM employees
WHERE name ILIKE '_a%';`)
    ),
    section(
      'Matching a literal wildcard',
      paragraph(
        'If the actual text contains a percent sign or underscore that should be treated as a normal character, use an escape character. PostgreSQL supports the ESCAPE clause to define the escape character.'
      ),
      code(`-- Find text containing a literal percent sign
SELECT 'Save 20%' LIKE 'Save 20!%' ESCAPE '!';`)
    ),
    section(
      'Important points',
      list([
        '% can match zero, one, or many characters.',
        '_ matches exactly one character.',
        'LIKE patterns match the entire string, not just a substring. Add % around a pattern to search within a string.',
        'ILIKE is PostgreSQL-specific case-insensitive LIKE matching.',
        'PostgreSQL also supports SIMILAR TO and regular-expression operators for more advanced pattern matching; those are beyond the basic wildcard patterns in this topic.',
      ])
    )
  ),

  lesson(
    'is-null',
    section(
      'IS NULL',
      paragraph(
        'IS NULL checks whether a column contains a NULL value. NULL represents missing or unknown information; it is not the same as zero, an empty string, or a space.'
      ),
      code(`SELECT name, commission
FROM employees
WHERE commission IS NULL;`)
    ),
    section(
      'Why ordinary equality does not work',
      paragraph(
        'NULL is not an ordinary value. A condition such as commission = NULL does not evaluate to TRUE for missing values. It evaluates to UNKNOWN. Use IS NULL to test for missing information.'
      ),
      code(`-- Incorrect NULL check
SELECT name
FROM employees
WHERE commission = NULL;

-- Correct NULL check
SELECT name
FROM employees
WHERE commission IS NULL;`)
    ),
    section(
      'Important points',
      list([
        'IS NULL checks for missing or unknown values.',
        'It can be used in WHERE conditions.',
        'IS NULL does not change the value stored in the column.',
        'Use IS NULL instead of = NULL.',
      ])
    )
  ),

  lesson(
    'is-not-null',
    section(
      'IS NOT NULL',
      paragraph(
        'IS NOT NULL checks whether a column contains a non-NULL value. It is used when a query should return rows where information is present.'
      ),
      code(`SELECT name, commission
FROM employees
WHERE commission IS NOT NULL;`)
    ),
    section(
      'IS NULL and IS NOT NULL',
      table(
        ['Condition', 'Rows selected'],
        [
          ['commission IS NULL', 'Rows where commission is missing or unknown.'],
          ['commission IS NOT NULL', 'Rows where commission has a value.'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        'IS NOT NULL is the correct way to test that a value is present.',
        'It is not equivalent to comparing a column with an empty string or zero.',
        'IS NOT NULL is useful when filtering optional columns.',
        'Use IS NOT NULL instead of <> NULL.',
      ])
    )
  ),

  lesson(
    'union',
    section(
      'UNION operator',
      paragraph(
        'UNION combines the result rows of two or more SELECT queries into one result. Duplicate rows are removed from the combined result.'
      ),
      code(`SELECT name
FROM employees
WHERE department = 'IT'

UNION

SELECT name
FROM employees
WHERE city = 'Bengaluru';`)
    ),
    section(
      'Requirements for UNION',
      list([
        'Each SELECT query must return the same number of columns.',
        'Corresponding columns must have compatible data types.',
        'The columns do not need to have the same names.',
        'The output column labels are taken from the first SELECT query.',
      ])
    ),
    section(
      'How duplicates are handled',
      paragraph(
        'UNION removes duplicate result rows. If the same employee name appears in both query results, that name appears only once in the combined result.'
      )
    ),
    section(
      'Ordering a UNION result',
      paragraph(
        'The order of rows is not guaranteed unless an ORDER BY clause is used. Place ORDER BY after the combined queries to sort the final result.'
      ),
      code(`SELECT name
FROM employees
WHERE department = 'IT'

UNION

SELECT name
FROM employees
WHERE city = 'Bengaluru'

ORDER BY name;`)
    )
  ),

  lesson(
    'union-all',
    section(
      'UNION ALL operator',
      paragraph(
        'UNION ALL combines the result rows of two or more SELECT queries and retains duplicate rows. Unlike UNION, it does not remove duplicates.'
      ),
      code(`SELECT name
FROM employees
WHERE department = 'IT'

UNION ALL

SELECT name
FROM employees
WHERE city = 'Bengaluru';`)
    ),
    section(
      'UNION and UNION ALL',
      table(
        ['UNION', 'UNION ALL'],
        [
          ['Combines the rows from both queries.', 'Combines the rows from both queries.'],
          ['Removes duplicate rows.', 'Retains duplicate rows.'],
          ['May require extra work to eliminate duplicates.', 'Can avoid the duplicate-removal work.'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        'Both queries must return the same number of columns.',
        'Corresponding columns must have compatible data types.',
        'UNION ALL preserves repeated rows, including rows repeated across input queries.',
        'The final row order is not guaranteed unless ORDER BY is used.',
        'Use UNION ALL when duplicates are meaningful or when they do not need to be removed.',
      ])
    )
  ),

  lesson(
    'intersect',
    section(
      'INTERSECT operator',
      paragraph(
        'INTERSECT returns rows that appear in the results of both SELECT queries. Duplicate rows are removed by default.'
      ),
      code(`SELECT name
FROM employees
WHERE department = 'IT'

INTERSECT

SELECT name
FROM employees
WHERE city = 'Bengaluru';`)
    ),
    section(
      'How INTERSECT works',
      paragraph(
        'The first query returns names of employees in IT. The second returns names of employees in Bengaluru. INTERSECT returns names that are present in both results.'
      )
    ),
    section(
      'Requirements and duplicate handling',
      list([
        'Both SELECT queries must return the same number of columns.',
        'Corresponding columns must have compatible data types.',
        'INTERSECT removes duplicate rows by default.',
        'PostgreSQL also supports INTERSECT ALL when duplicate counts need to be retained.',
      ])
    ),
    section(
      'INTERSECT and WHERE',
      paragraph(
        'INTERSECT combines the results of separate queries. It is not the same syntax as using AND in a single WHERE clause, even though both can sometimes express an overlap between conditions.'
      )
    )
  ),

  lesson(
    'except',
    section(
      'EXCEPT operator',
      paragraph(
        'EXCEPT returns rows that appear in the result of the first SELECT query but do not appear in the result of the second SELECT query. Duplicate rows are removed by default.'
      ),
      code(`SELECT name
FROM employees
WHERE department = 'IT'

EXCEPT

SELECT name
FROM employees
WHERE city = 'Bengaluru';`)
    ),
    section(
      'How EXCEPT works',
      paragraph(
        'The first query returns names of employees in IT. The second returns names of employees in Bengaluru. EXCEPT returns names that occur in the first result but not in the second.'
      )
    ),
    section(
      'Requirements and duplicate handling',
      list([
        'Both SELECT queries must return the same number of columns.',
        'Corresponding columns must have compatible data types.',
        'EXCEPT removes duplicate rows by default.',
        'PostgreSQL also supports EXCEPT ALL when duplicate counts need to be retained.',
        'The order of the two queries matters: EXCEPT is not interchangeable when the queries are reversed.',
      ])
    ),
    section(
      'Set operator summary',
      table(
        ['Operator', 'Result'],
        [
          ['UNION', 'Rows from either query, without duplicates.'],
          ['UNION ALL', 'Rows from either query, including duplicates.'],
          ['INTERSECT', 'Rows present in both query results.'],
          ['EXCEPT', 'Rows from the first query that are absent from the second.'],
        ]
      )
    )
  ),
]
