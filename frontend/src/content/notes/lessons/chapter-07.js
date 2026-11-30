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

export const chapter07Lessons = [
  lesson(
    'subquery-introduction',
    section(
      'Subqueries',
      paragraph(
        'A subquery is a SELECT query written inside another SQL statement. The query containing the subquery is called the outer query. The query written inside it is called the inner query or subquery.'
      ),
      code(`SELECT name, salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
);`)
    ),
    section(
      'Why subqueries are used',
      list([
        'To compare a value with a result calculated by another query.',
        'To find records based on values returned by another query.',
        'To calculate minimum, maximum, and Nth highest or lowest values.',
        'To check whether related records exist.',
        'To divide a complex retrieval requirement into smaller query steps.',
      ])
    ),
    section(
      'Basic structure',
      code(`SELECT column_name
FROM table_name
WHERE column_name comparison_operator (
    SELECT column_name
    FROM table_name
    WHERE condition
);`)
    ),
    section(
      'Where a subquery can be written',
      paragraph(
        'A subquery can appear in places such as WHERE, SELECT, and FROM. The rules depend on the type of subquery and the expression in which it is used.'
      ),
      code(`-- Subquery in WHERE
SELECT name, salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
);

-- Subquery in FROM
SELECT department, average_salary
FROM (
    SELECT department, AVG(salary) AS average_salary
    FROM employees
    GROUP BY department
) AS department_summary;`)
    )
  ),

  lesson(
    'subquery-execution',
    section(
      'How subqueries work',
      paragraph(
        'For an independent subquery, the inner query does not refer to columns from the outer query. It can be understood separately, and its result is used by the outer query.'
      ),
      code(`-- Inner query calculates one average value
SELECT AVG(salary)
FROM employees;

-- Outer query uses that value
SELECT name, salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
);`)
    ),
    section(
      'Logical steps',
      list([
        'The inner query produces a result.',
        'The outer query uses that result in its condition or expression.',
        'The outer query returns the final result.',
      ], true)
    ),
    section(
      'Independent and correlated subqueries',
      table(
        ['Independent subquery', 'Correlated subquery'],
        [
          ['Does not refer to columns from the outer query.', 'Refers to one or more columns from the outer query.'],
          ['Can be understood without the outer query.', 'Depends logically on values from the outer query.'],
          ['Its result does not depend on the current outer row.', 'Its result can differ for different outer rows.'],
        ]
      )
    ),
    section(
      'Logical execution is not the physical execution plan',
      paragraph(
        'The inner-query-first explanation is a useful way to understand an independent subquery. It does not guarantee that the database physically executes the inner query first or only once. PostgreSQL may transform or optimize a query into a different execution plan while preserving its result.'
      )
    )
  ),

  lesson(
    'single-row-subqueries',
    section(
      'Single-row subqueries',
      paragraph(
        'A single-row subquery returns one row and one column. Its result can be used as a single value in a comparison or expression. A scalar subquery is the common form used in these examples.'
      ),
      code(`SELECT name, salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
);`)
    ),
    section(
      'Using comparison operators',
      paragraph(
        'A single-row subquery can be used with operators such as =, <>, >, <, >=, and <= when the comparison types are compatible.'
      ),
      code(`-- Employees earning the highest salary
SELECT name, salary
FROM employees
WHERE salary = (
    SELECT MAX(salary)
    FROM employees
);

-- Employees earning less than the average salary
SELECT name, salary
FROM employees
WHERE salary < (
    SELECT AVG(salary)
    FROM employees
);`)
    ),
    section(
      'Important rules',
      list([
        'A scalar subquery must return one column.',
        'It must return no more than one row.',
        'If it returns more than one row, PostgreSQL raises a cardinality error.',
        'If it returns zero rows, its scalar result is NULL.',
        'An aggregate query without GROUP BY normally returns one row, even when there are no input rows.',
      ])
    )
  ),

  lesson(
    'multiple-row-subqueries',
    section(
      'Multiple-row subqueries',
      paragraph(
        'A multiple-row subquery returns more than one row. When a subquery returns several values, use an operator that can compare an expression with a set of values, such as IN, ANY, or ALL.'
      ),
      code(`SELECT name, department
FROM employees
WHERE department IN (
    SELECT department
    FROM employees
    WHERE city = 'Bengaluru'
);`)
    ),
    section(
      'Using IN with a subquery',
      paragraph(
        'IN checks whether a value matches at least one value returned by the subquery. The subquery on the right side of IN must return one column.'
      ),
      code(`SELECT name, salary
FROM employees
WHERE department IN (
    SELECT department
    FROM employees
    WHERE salary > 80000
);`)
    ),
    section(
      'Single-row and multiple-row comparison',
      table(
        ['Single-row subquery', 'Multiple-row subquery'],
        [
          ['Returns one row and one column when used as a scalar value.', 'Can return several rows, normally with one column for IN, ANY, or ALL.'],
          ['Can be compared with ordinary comparison operators.', 'Uses set comparison operators such as IN, ANY, or ALL.'],
          ['Example: salary > (SELECT AVG(salary) ...).', 'Example: department IN (SELECT department ...).'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        'A subquery used with IN, ANY, or ALL must return one column.',
        'The returned values must be compatible with the expression being compared.',
        'IN is equivalent to = ANY for a subquery.',
        'NULL values in the subquery result can make an unmatched comparison UNKNOWN.',
        'Use the appropriate operator based on whether the requirement is one value, any value, or every value.',
      ])
    )
  ),

  lesson(
    'nested-subqueries',
    section(
      'Nested subqueries',
      paragraph(
        'A nested subquery is a subquery written inside another subquery. This creates more than one level of queries and allows a result from one inner query to be used by another query.'
      ),
      code(`SELECT name, salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
    WHERE department = (
        SELECT department
        FROM employees
        WHERE empid = 101
    )
);`)
    ),
    section(
      'How the example works',
      list([
        'The innermost query finds the department of the employee whose empid is 101.',
        'The middle query calculates the average salary for that department.',
        'The outer query returns employees whose salary is greater than that average.',
      ], true)
    ),
    section(
      'Nested query structure',
      code(`SELECT ...
FROM ...
WHERE column_name > (
    SELECT ...
    FROM ...
    WHERE column_name = (
        SELECT ...
        FROM ...
        WHERE condition
    )
);`)
    ),
    section(
      'Important points',
      list([
        'A query can contain multiple levels of nested subqueries.',
        'Each subquery must satisfy the return-column and return-row requirements of the expression where it is used.',
        'The innermost query is logically evaluated as part of the nested expression, but the optimizer controls the physical execution plan.',
        'Deeply nested queries can become difficult to read. Use clear indentation and meaningful aliases.',
        'There is no universal SQL rule that every database supports exactly 255 nested queries.',
      ])
    )
  ),

  lesson(
    'any-and-all',
    section(
      'ANY and ALL operators',
      paragraph(
        'ANY and ALL compare one expression with the values returned by a subquery. They are used when a comparison must be evaluated against several rows.'
      ),
      table(
        ['Operator', 'Meaning'],
        [
          ['ANY', 'The comparison must be TRUE for at least one value returned by the subquery.'],
          ['ALL', 'The comparison must be TRUE for every value returned by the subquery.'],
        ]
      )
    ),
    section(
      'ANY example',
      paragraph(
        'The following query finds employees whose salary is greater than at least one salary in the HR department.'
      ),
      code(`SELECT name, salary
FROM employees
WHERE salary > ANY (
    SELECT salary
    FROM employees
    WHERE department = 'HR'
);`)
    ),
    section(
      'ALL example',
      paragraph(
        'The following query finds employees whose salary is greater than every salary in the HR department.'
      ),
      code(`SELECT name, salary
FROM employees
WHERE salary > ALL (
    SELECT salary
    FROM employees
    WHERE department = 'HR'
);`)
    ),
    section(
      'ANY, ALL, and IN',
      list([
        'expression = ANY (subquery) has the same meaning as expression IN (subquery).',
        'ANY requires at least one comparison to be TRUE.',
        'ALL requires every comparison to be TRUE.',
        'SOME is another name for ANY in PostgreSQL.',
        'The subquery must return one column.',
      ])
    ),
    section(
      'NULL and empty-result behavior',
      paragraph(
        'NULL values in the subquery can make a comparison UNKNOWN when no comparison is TRUE for ANY or FALSE for ALL. If the subquery returns no rows, ANY is FALSE and ALL is TRUE.'
      )
    )
  ),

  lesson(
    'subquery-max-min',
    section(
      'Subqueries for minimum and maximum values',
      paragraph(
        'A subquery can calculate a minimum or maximum value and pass that value to the outer query. This is useful when you need the record or records associated with the lowest or highest value.'
      )
    ),
    section(
      'Find the maximum salary',
      code(`SELECT MAX(salary) AS maximum_salary
FROM employees;`)
    ),
    section(
      'Find employees earning the maximum salary',
      code(`SELECT name, salary
FROM employees
WHERE salary = (
    SELECT MAX(salary)
    FROM employees
);`)
    ),
    section(
      'Find employees earning the minimum salary',
      code(`SELECT name, salary
FROM employees
WHERE salary = (
    SELECT MIN(salary)
    FROM employees
);`)
    ),
    section(
      'Filter before calculating a minimum or maximum',
      paragraph(
        'The inner query can apply a condition before calculating the aggregate value. The outer query can then retrieve the employee details matching that value.'
      ),
      code(`-- Highest salary in the IT department
SELECT name, salary
FROM employees
WHERE department = 'IT'
  AND salary = (
      SELECT MAX(salary)
      FROM employees
      WHERE department = 'IT'
  );`)
    ),
    section(
      'Important points',
      list([
        'MAX returns the largest non-NULL value.',
        'MIN returns the smallest non-NULL value.',
        'The outer query can return more than one employee when multiple employees share the same minimum or maximum salary.',
        'If all values are NULL or there are no input rows, the aggregate result is NULL.',
      ])
    )
  ),

  lesson(
    'nth-highest-lowest',
    section(
      'Nth highest and lowest values',
      paragraph(
        'A subquery can be nested to find the second, third, or another ranked distinct value. The idea is to find one extreme value, exclude it, and then find the next extreme value from the remaining values.'
      )
    ),
    section(
      'Find the second-highest distinct salary',
      code(`SELECT MAX(salary) AS second_highest_salary
FROM employees
WHERE salary < (
    SELECT MAX(salary)
    FROM employees
);`),
      paragraph(
        'The inner query finds the highest salary. The outer query excludes that value and finds the maximum salary among the remaining values.'
      )
    ),
    section(
      'Find the third-highest distinct salary',
      code(`SELECT MAX(salary) AS third_highest_salary
FROM employees
WHERE salary < (
    SELECT MAX(salary)
    FROM employees
    WHERE salary < (
        SELECT MAX(salary)
        FROM employees
    )
);`)
    ),
    section(
      'Find the second-lowest distinct salary',
      code(`SELECT MIN(salary) AS second_lowest_salary
FROM employees
WHERE salary > (
    SELECT MIN(salary)
    FROM employees
);`)
    ),
    section(
      'Find the third-lowest distinct salary',
      code(`SELECT MIN(salary) AS third_lowest_salary
FROM employees
WHERE salary > (
    SELECT MIN(salary)
    FROM employees
    WHERE salary > (
        SELECT MIN(salary)
        FROM employees
    )
);`)
    ),
    section(
      'Important points',
      list([
        'These MAX and MIN examples find distinct salary levels, not employee positions.',
        'If several employees share the highest salary, that salary is still treated as one distinct value.',
        'If the table has fewer than the requested number of distinct salary values, the result is NULL.',
        'For a general Nth-value requirement, window functions such as DENSE_RANK or an ordered DISTINCT result with LIMIT and OFFSET are easier to scale. Those approaches are separate from the nested MAX/MIN method.',
        'The number of nested levels grows with N, so deeply nested MAX/MIN queries become difficult to maintain.',
      ])
    )
  ),

  lesson(
    'correlated-subqueries',
    section(
      'Correlated subqueries',
      paragraph(
        'A correlated subquery is an inner query that refers to one or more columns from the outer query. Its result logically depends on the current outer-row values.'
      ),
      code(`SELECT
    e.name,
    e.department,
    e.salary
FROM employees AS e
WHERE e.salary > (
    SELECT AVG(e2.salary)
    FROM employees AS e2
    WHERE e2.department = e.department
);`)
    ),
    section(
      'How the example works',
      list([
        'The outer query considers an employee and provides that employee’s department value.',
        'The inner query calculates the average salary for that department.',
        'The outer query compares the employee salary with the department average.',
        'Employees earning more than their own department average are returned.',
      ], true)
    ),
    section(
      'Independent and correlated subqueries',
      table(
        ['Independent', 'Correlated'],
        [
          ['Does not reference an outer-query column.', 'References an outer-query column.'],
          ['Can be understood on its own.', 'Depends logically on an outer-row value.'],
          ['Example: compare salary with the overall average.', 'Example: compare salary with the average for the employee’s department.'],
        ]
      )
    ),
    section(
      'Does a correlated subquery always execute once per row?',
      paragraph(
        'It is commonly explained as being evaluated for each row considered by the outer query. That describes its logical dependency, not a guaranteed physical execution count. PostgreSQL can use an optimized plan that transforms or reuses work where possible.'
      )
    )
  ),

  lesson(
    'exists-and-not-exists',
    section(
      'EXISTS and NOT EXISTS',
      paragraph(
        'EXISTS checks whether a subquery returns at least one row. NOT EXISTS checks whether the subquery returns no rows. These operators are commonly used with correlated subqueries.'
      )
    ),
    section(
      'EXISTS',
      paragraph(
        'EXISTS is TRUE when the subquery returns at least one row. It is FALSE when the subquery returns no rows. The selected values inside the subquery are normally unimportant, so SELECT 1 is a common convention.'
      ),
      code(`-- Employees whose department has at least one other employee
SELECT e.name, e.department
FROM employees AS e
WHERE EXISTS (
    SELECT 1
    FROM employees AS other
    WHERE other.department = e.department
      AND other.empid <> e.empid
);`)
    ),
    section(
      'NOT EXISTS',
      paragraph(
        'NOT EXISTS is TRUE when the subquery returns no rows. The following query finds employees who do not have another employee in the same department.'
      ),
      code(`SELECT e.name, e.department
FROM employees AS e
WHERE NOT EXISTS (
    SELECT 1
    FROM employees AS other
    WHERE other.department = e.department
      AND other.empid <> e.empid
);`)
    ),
    section(
      'EXISTS and IN',
      paragraph(
        'IN checks whether a value matches a value returned by a subquery. EXISTS checks whether the subquery returns any row satisfying its conditions. Both can solve some similar problems, but they express different logic.'
      )
    ),
    section(
      'Important points',
      list([
        'EXISTS does not need the subquery to return a particular column value; it checks only whether at least one row exists.',
        'SELECT 1 is a common and readable convention inside EXISTS.',
        'NOT EXISTS is often useful for finding records without matching related rows.',
        'EXISTS and NOT EXISTS avoid the NULL behavior that can make NOT IN surprising.',
        'The inner query can refer to the outer query through table aliases.',
      ])
    )
  ),
]
