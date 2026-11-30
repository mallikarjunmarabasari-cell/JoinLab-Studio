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

export const chapter09Lessons = [
  lesson(
    'pseudocolumns',
    section(
      'Pseudocolumns',
      paragraph(
        'A pseudocolumn is a database-provided value that can be referenced in a query like a column, even though it is not an ordinary column defined by the user in the table. Pseudocolumns are database-specific; different database systems provide different ones.'
      )
    ),
    section(
      'Oracle pseudocolumns',
      paragraph(
        'The Oracle examples in the classroom notes introduce ROWID and ROWNUM. ROWID identifies a row using its physical row location information. ROWNUM assigns a number to rows as Oracle selects them.'
      ),
      table(
        ['Oracle pseudocolumn', 'Purpose'],
        [
          ['ROWID', 'Identifies a row using its physical row address.'],
          ['ROWNUM', 'Numbers rows as they are selected by a query.'],
        ]
      )
    ),
    section(
      'PostgreSQL system columns',
      paragraph(
        'PostgreSQL has its own system columns. Examples include ctid, tableoid, xmin, and xmax. These are not Oracle ROWID or ROWNUM equivalents.'
      ),
      code(`-- Inspect PostgreSQL system columns
SELECT
    tableoid,
    ctid,
    xmin,
    xmax,
    empid,
    name
FROM employees
LIMIT 5;`)
    ),
    section(
      'Important points',
      list([
        'Pseudocolumns and system columns depend on the database system.',
        'They are not ordinary user-defined table columns.',
        'Do not assume that a pseudocolumn from Oracle exists in PostgreSQL.',
        'Use a declared primary key to identify application records reliably.',
        'The following lessons explain ROWID and ROWNUM from the Oracle learning path and their PostgreSQL differences.',
      ])
    )
  ),

  lesson(
    'rowid',
    section(
      'ROWID',
      paragraph(
        'ROWID is an Oracle pseudocolumn that represents the physical row address of a row. It can be used to locate a row in an Oracle table.'
      ),
      code(`-- Oracle SQL
SELECT ROWID, empno, ename
FROM emp;`)
    ),
    section(
      'Purpose of ROWID',
      list([
        'It identifies the physical location of a row in an Oracle table.',
        'It can help locate a row efficiently.',
        'It is generated and managed by Oracle rather than being a normal column created by the user.',
      ])
    ),
    section(
      'ROWID is not a permanent business identifier',
      paragraph(
        'A physical row location is different from a logical application identifier. Operations that move or reorganize rows can change a row address. Do not use ROWID as a replacement for a primary key in application design.'
      )
    ),
    section(
      'PostgreSQL comparison: ctid',
      paragraph(
        'PostgreSQL does not provide Oracle ROWID. Its ctid system column identifies the physical location of a particular row version within a table. It can change after an UPDATE or table-rewriting operation such as VACUUM FULL, so it is not a stable row identifier.'
      ),
      code(`-- PostgreSQL
SELECT ctid, empid, name
FROM employees;`)
    ),
    section(
      'Important points',
      list([
        'ROWID belongs to Oracle SQL.',
        'ctid belongs to PostgreSQL and is not a direct substitute for a permanent ROWID.',
        'A row can receive a different ctid after an update.',
        'Use a primary key such as empid to identify application records.',
      ])
    )
  ),

  lesson(
    'rownum',
    section(
      'ROWNUM',
      paragraph(
        'ROWNUM is an Oracle pseudocolumn that assigns a number to rows as Oracle selects them. It is commonly used in Oracle examples to restrict the number of rows returned.'
      ),
      code(`-- Oracle SQL
SELECT *
FROM emp
WHERE ROWNUM <= 5;`)
    ),
    section(
      'ROWNUM and sorting in Oracle',
      paragraph(
        'In Oracle, ROWNUM is assigned before an ORDER BY in the same query block determines the final sorted order. To find the five highest-paid employees, the ordered result must be formed in an inner query before the outer query applies ROWNUM.'
      ),
      code(`-- Oracle SQL
SELECT *
FROM (
    SELECT *
    FROM emp
    ORDER BY sal DESC
)
WHERE ROWNUM <= 5;`)
    ),
    section(
      'PostgreSQL does not have ROWNUM',
      paragraph(
        'PostgreSQL does not provide an Oracle-style ROWNUM pseudocolumn. For a simple top-N result, use ORDER BY with LIMIT.'
      ),
      code(`-- PostgreSQL
SELECT empid, name, salary
FROM employees
ORDER BY salary DESC, empid
LIMIT 5;`)
    ),
    section(
      'PostgreSQL row numbering',
      paragraph(
        'Use the ROW_NUMBER() window function when each returned row needs an assigned sequence number. It is covered in the next topic.'
      )
    ),
    section(
      'Important points',
      list([
        'ROWNUM is specific to Oracle.',
        'It is not an ordinary stored column.',
        'In Oracle, applying ROWNUM before sorting can produce a different result from sorting first and then limiting.',
        'Use ORDER BY and LIMIT for simple PostgreSQL top-N queries.',
        'Use ROW_NUMBER() when you need a row number as part of the result.',
      ])
    )
  ),

  lesson(
    'row-number-function',
    section(
      'ROW_NUMBER function',
      paragraph(
        'ROW_NUMBER() is a PostgreSQL window function that assigns a sequential number to each row in a result set. Numbering starts at 1 within each window partition.'
      ),
      code(`SELECT
    empid,
    name,
    salary,
    ROW_NUMBER() OVER (
        ORDER BY salary DESC, empid
    ) AS row_number
FROM employees;`)
    ),
    section(
      'OVER clause',
      paragraph(
        'The OVER clause defines the window used by the function. ORDER BY inside OVER determines the order in which row numbers are assigned. Adding a unique tie-breaker such as empid makes the order deterministic when salaries are equal.'
      )
    ),
    section(
      'ROW_NUMBER with PARTITION BY',
      paragraph(
        'PARTITION BY divides the rows into groups. ROW_NUMBER starts again from 1 in each partition.'
      ),
      code(`SELECT
    empid,
    name,
    department,
    salary,
    ROW_NUMBER() OVER (
        PARTITION BY department
        ORDER BY salary DESC, empid
    ) AS department_row_number
FROM employees;`)
    ),
    section(
      'ROW_NUMBER and top-N per group',
      paragraph(
        'A subquery or CTE can calculate row numbers first and then filter them in an outer query. This is useful for retrieving the top employees in each department.'
      ),
      code(`WITH ranked_employees AS (
    SELECT
        empid,
        name,
        department,
        salary,
        ROW_NUMBER() OVER (
            PARTITION BY department
            ORDER BY salary DESC, empid
        ) AS row_number
    FROM employees
)
SELECT
    empid,
    name,
    department,
    salary
FROM ranked_employees
WHERE row_number <= 2
ORDER BY department, row_number;`)
    ),
    section(
      'Important points',
      list([
        'ROW_NUMBER() requires an OVER clause.',
        'It returns a BIGINT value in PostgreSQL.',
        'PARTITION BY restarts numbering for each group.',
        'ORDER BY controls the numbering order inside the window.',
        'ROW_NUMBER assigns a different number to each row, even when the ordering values are tied.',
      ])
    )
  ),

  lesson(
    'normalization',
    section(
      'Database normalization',
      paragraph(
        'Normalization is the process of organizing relational data into well-structured tables to reduce unnecessary duplication and avoid problems when inserting, updating, or deleting data.'
      )
    ),
    section(
      'Why normalization is useful',
      list([
        'It reduces repeated storage of the same information.',
        'It helps maintain consistent data.',
        'It prevents update anomalies caused by storing one fact in many places.',
        'It prevents insertion and deletion problems caused by mixing unrelated facts in one table.',
        'It makes relationships between entities clearer.',
      ])
    ),
    section(
      'Example of a poorly structured table',
      table(
        ['Student ID', 'Student name', 'Course ID', 'Course name', 'Instructor'],
        [
          ['1', 'Asha', 'C01', 'SQL', 'Ravi'],
          ['1', 'Asha', 'C02', 'Python', 'Meera'],
          ['2', 'Kiran', 'C01', 'SQL', 'Ravi'],
        ]
      ),
      paragraph(
        'Student names, course names, and instructor information are repeated. Repeated facts can become inconsistent when one copy is changed but another is not.'
      )
    ),
    section(
      'Normalization and decomposition',
      paragraph(
        'Normalization often decomposes a relation into smaller related relations. A good decomposition should be lossless, meaning that joining the decomposed tables can reconstruct the original information without introducing incorrect combinations. Preserving important dependencies is also desirable.'
      )
    ),
    section(
      'Normal forms covered in this chapter',
      table(
        ['Normal form', 'Main idea'],
        [
          ['1NF', 'Values are atomic within each row and column.'],
          ['2NF', 'No partial dependency of non-prime attributes on a candidate key.'],
          ['3NF', 'Removes certain transitive dependencies; formally, every non-trivial dependency has a superkey determinant or a prime dependent attribute.'],
          ['BCNF', 'Every determinant of a non-trivial functional dependency is a superkey.'],
          ['4NF', 'Removes certain non-trivial multivalued dependencies.'],
          ['5NF', 'Handles non-trivial join dependencies and lossless decomposition.'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        'Normalization is a database design process, not a SQL command.',
        'A table is decomposed based on the dependencies among its attributes.',
        'The normal forms build on earlier requirements.',
        'Normalization should preserve the meaning of the original data.',
        'The correct design depends on the real relationships and business rules of the data.',
      ])
    )
  ),

  lesson(
    'functional-dependency',
    section(
      'Functional dependency',
      paragraph(
        'A functional dependency describes a relationship between attributes in a table. If one attribute or a set of attributes determines another attribute, the dependency is written as X → Y.'
      ),
      code(`student_id → student_name

course_id → course_name`)
    ),
    section(
      'Meaning of X → Y',
      paragraph(
        'X functionally determines Y when each valid X value is associated with exactly one Y value in the relation. The same X value cannot be associated with two different Y values at the same time under that dependency.'
      )
    ),
    section(
      'Example',
      table(
        ['Student ID', 'Student name', 'Course ID', 'Course name'],
        [
          ['1', 'Asha', 'C01', 'SQL'],
          ['1', 'Asha', 'C02', 'Python'],
          ['2', 'Kiran', 'C01', 'SQL'],
        ]
      ),
      paragraph(
        'In this example, student_id determines student_name, and course_id determines course_name. Neither student_id nor course_id alone identifies an enrollment row because one student can take several courses.'
      )
    ),
    section(
      'Candidate keys and superkeys',
      paragraph(
        'A candidate key is a minimal set of attributes that uniquely identifies a row. A superkey is any set of attributes that uniquely identifies a row, including a candidate key with additional attributes.'
      )
    ),
    section(
      'Important points',
      list([
        'A functional dependency is based on the meaning and rules of the data, not just the sample rows currently stored.',
        'The determinant is the attribute set on the left side of the dependency.',
        'The dependent attribute or set of attributes appears on the right side.',
        'Functional dependencies help identify candidate keys and normalization problems.',
      ])
    )
  ),

  lesson(
    'first-normal-form',
    section(
      'First Normal Form (1NF)',
      paragraph(
        'A relation is in First Normal Form when each row and column intersection contains one atomic value, rather than a list or repeating group of values.'
      )
    ),
    section(
      'Example that violates 1NF',
      table(
        ['Student ID', 'Student name', 'Phone numbers'],
        [
          ['1', 'Asha', '9876000001, 9876000002'],
          ['2', 'Kiran', '9876000003'],
        ]
      ),
      paragraph(
        'The Phone numbers column contains more than one value for a student in the same cell. It is not a single atomic value for this design.'
      )
    ),
    section(
      'A 1NF-style structure',
      table(
        ['Student ID', 'Student name', 'Phone number'],
        [
          ['1', 'Asha', '9876000001'],
          ['1', 'Asha', '9876000002'],
          ['2', 'Kiran', '9876000003'],
        ]
      ),
      paragraph(
        'Each row now contains one phone number. In a practical design, a separate StudentPhone table with a foreign key to Student can represent the one-to-many relationship more clearly.'
      )
    ),
    section(
      'Important points',
      list([
        'Each column should contain values of a consistent domain.',
        'Each cell should contain one value for the intended data model.',
        'Avoid repeating groups and comma-separated lists when the individual items need to be queried or related.',
        'Use separate related rows or tables to represent multi-valued relationships.',
        'SQL tables can contain duplicate rows unless constraints prevent them; the relational model itself treats a relation as a set of tuples.',
      ])
    )
  ),

  lesson(
    'second-normal-form',
    section(
      'Second Normal Form (2NF)',
      paragraph(
        'A relation is in Second Normal Form when it is in 1NF and every non-prime attribute is fully functionally dependent on every candidate key. In simple terms, a non-key attribute must not depend on only part of a composite candidate key.'
      )
    ),
    section(
      'Example',
      paragraph(
        'Consider an enrollment relation with a composite candidate key made from student_id and course_id.'
      ),
      table(
        ['student_id', 'course_id', 'student_name', 'course_name', 'grade'],
        [
          ['1', 'C01', 'Asha', 'SQL', 'A'],
          ['1', 'C02', 'Asha', 'Python', 'B'],
          ['2', 'C01', 'Kiran', 'SQL', 'A'],
        ]
      )
    ),
    section(
      'Dependencies in the example',
      list([
        'The combination (student_id, course_id) identifies an enrollment.',
        'student_id alone determines student_name.',
        'course_id alone determines course_name.',
        'The grade depends on the student and the course together.',
      ])
    ),
    section(
      'Removing partial dependencies',
      paragraph(
        'Student name and course name depend on only part of the composite key. Move those facts into their own tables and keep the enrollment-specific fact in the enrollment table.'
      ),
      code(`Students(
    student_id PRIMARY KEY,
    student_name
)

Courses(
    course_id PRIMARY KEY,
    course_name
)

Enrollments(
    student_id,
    course_id,
    grade,
    PRIMARY KEY (student_id, course_id)
)`)
    ),
    section(
      'Important points',
      list([
        'The relation must first satisfy 1NF.',
        '2NF is concerned with partial dependency on a proper subset of a candidate key.',
        'Partial dependency is relevant when a candidate key contains multiple attributes.',
        'A relation whose candidate keys are all single attributes is automatically in 2NF if it is already in 1NF.',
      ])
    )
  ),

  lesson(
    'partial-dependency',
    section(
      'Partial dependency',
      paragraph(
        'A partial dependency occurs when a non-prime attribute depends on only a proper subset of a composite candidate key, rather than depending on the complete candidate key.'
      )
    ),
    section(
      'Example',
      paragraph(
        'Suppose the candidate key for an enrollment relation is (student_id, course_id).'
      ),
      table(
        ['Attribute', 'Dependency'],
        [
          ['student_name', 'student_id → student_name'],
          ['course_name', 'course_id → course_name'],
          ['grade', '(student_id, course_id) → grade'],
        ]
      )
    ),
    section(
      'Why it is partial',
      paragraph(
        'student_name depends only on student_id, and course_name depends only on course_id. Each determinant is only part of the composite candidate key. These are partial dependencies.'
      )
    ),
    section(
      'How to remove partial dependency',
      code(`Students(
    student_id PRIMARY KEY,
    student_name
)

Courses(
    course_id PRIMARY KEY,
    course_name
)

Enrollments(
    student_id,
    course_id,
    grade
)`)
    ),
    section(
      'Important points',
      list([
        'Partial dependency is defined in relation to a composite candidate key.',
        'The dependent attribute is non-prime in the 2NF test.',
        'A dependency on the complete candidate key is not partial.',
        'Removing partial dependencies is one of the requirements for 2NF.',
      ])
    )
  ),

  lesson(
    'third-normal-form',
    section(
      'Third Normal Form (3NF)',
      paragraph(
        'A relation is in Third Normal Form when it is in 2NF and satisfies the 3NF dependency rule. A common introductory explanation is that non-key attributes should not depend transitively on a candidate key through another non-key attribute.'
      )
    ),
    section(
      'Example',
      table(
        ['empid', 'employee_name', 'department_id', 'department_name'],
        [
          ['101', 'Asha', 'D01', 'HR'],
          ['102', 'Kiran', 'D02', 'IT'],
          ['103', 'Meera', 'D01', 'HR'],
        ]
      ),
      paragraph(
        'Assume empid identifies an employee, and department_id determines department_name. The department name is repeated for every employee in that department.'
      )
    ),
    section(
      'Dependencies',
      code(`empid → department_id

department_id → department_name

Therefore:
empid → department_name`)
    ),
    section(
      'Removing the transitive dependency',
      paragraph(
        'Store department information separately from employee information. The employee table keeps department_id as a foreign key.'
      ),
      code(`Employees(
    empid PRIMARY KEY,
    employee_name,
    department_id
)

Departments(
    department_id PRIMARY KEY,
    department_name
)`)
    ),
    section(
      'Formal 3NF condition',
      paragraph(
        'For every non-trivial functional dependency X → A, either X must be a superkey or A must be a prime attribute, meaning A is part of at least one candidate key. This formal rule is more precise than saying that every transitive dependency is forbidden.'
      )
    ),
    section(
      'Important points',
      list([
        'A relation must satisfy 1NF and 2NF before it can be in 3NF.',
        '3NF controls how non-prime attributes depend on candidate keys.',
        'Separating department details avoids repeating department names in every employee row.',
        'Use primary keys and foreign keys to preserve the relationship between the decomposed tables.',
      ])
    )
  ),

  lesson(
    'transitive-dependency',
    section(
      'Transitive dependency',
      paragraph(
        'A transitive dependency occurs when one attribute determines a second attribute, and that second attribute determines a third attribute. Therefore, the first attribute indirectly determines the third.'
      ),
      code(`A → B
B → C

Therefore:
A → C`)
    ),
    section(
      'Example',
      table(
        ['empid', 'employee_name', 'department_id', 'department_name'],
        [
          ['101', 'Asha', 'D01', 'HR'],
          ['102', 'Kiran', 'D02', 'IT'],
          ['103', 'Meera', 'D01', 'HR'],
        ]
      ),
      paragraph(
        'Assume empid is the employee key and department_id determines department_name. The employee key indirectly determines the department name through department_id.'
      )
    ),
    section(
      'Functional dependencies',
      code(`empid → department_id

department_id → department_name

So:
empid → department_name`)
    ),
    section(
      'Why this can cause problems',
      list([
        'The same department name is stored repeatedly.',
        'Changing a department name may require updating many employee rows.',
        'An inconsistent update can leave different names for the same department.',
        'Department information may be difficult to store before an employee is assigned to it.',
      ])
    ),
    section(
      'Removing the dependency',
      paragraph(
        'Move department_name into a Departments table and reference it from Employees using department_id. This is the design change used in the 3NF example.'
      )
    )
  ),

  lesson(
    'bcnf',
    section(
      'Boyce-Codd Normal Form (BCNF)',
      paragraph(
        'Boyce-Codd Normal Form is a stronger form of 3NF. A relation is in BCNF when, for every non-trivial functional dependency X → Y, X is a superkey.'
      )
    ),
    section(
      'Meaning of determinant',
      paragraph(
        'The determinant is the attribute or set of attributes on the left side of a functional dependency. In BCNF, every determinant of a non-trivial dependency must be able to identify a complete row.'
      )
    ),
    section(
      'BCNF and 3NF',
      table(
        ['3NF', 'BCNF'],
        [
          ['Allows a non-superkey determinant in a dependency when the dependent attribute is prime.', 'Requires every non-trivial determinant to be a superkey.'],
          ['Some 3NF relations may still have redundancy.', 'Removes additional redundancy caused by dependencies that violate BCNF.'],
          ['Less restrictive.', 'More restrictive than 3NF.'],
        ]
      )
    ),
    section(
      'Illustrative example',
      paragraph(
        'Consider a relation StudentSubjectInstructor with the rules that each student studies a subject with an instructor, and each instructor teaches only one subject.'
      ),
      table(
        ['student', 'subject', 'instructor'],
        [
          ['Asha', 'SQL', 'Ravi'],
          ['Kiran', 'SQL', 'Ravi'],
          ['Meera', 'Python', 'Anu'],
        ]
      ),
      paragraph(
        'The dependencies are (student, subject) → instructor and instructor → subject. Candidate keys are (student, subject) and (student, instructor). The dependency instructor → subject has a determinant that is not a superkey, so it violates BCNF. It can still satisfy 3NF because subject is a prime attribute.'
      )
    ),
    section(
      'Decomposition',
      code(`InstructorSubject(
    instructor PRIMARY KEY,
    subject
)

StudentInstructor(
    student,
    instructor
)`)
    ),
    section(
      'Important points',
      list([
        'Every BCNF relation satisfies 3NF.',
        'A relation in 3NF is not necessarily in BCNF.',
        'BCNF examines every non-trivial functional dependency.',
        'The determinant must be a superkey.',
        'A decomposition must preserve the meaning of the original relation and should be lossless.',
      ])
    )
  ),

  lesson(
    'fourth-and-fifth-normal-forms',
    section(
      'Fourth Normal Form (4NF) and Fifth Normal Form (5NF)',
      paragraph(
        '4NF and 5NF address advanced forms of redundancy that can remain after the earlier normal forms. They deal with multivalued dependencies and join dependencies.'
      )
    ),
    section(
      'Fourth Normal Form (4NF)',
      paragraph(
        'A relation is in 4NF when it is in BCNF and every non-trivial multivalued dependency has a superkey as its determinant.'
      ),
      paragraph(
        'A multivalued dependency occurs when one determinant is associated with multiple independent values of another attribute.'
      )
    ),
    section(
      '4NF example',
      table(
        ['student_id', 'hobby', 'language'],
        [
          ['1', 'Chess', 'Kannada'],
          ['1', 'Chess', 'English'],
          ['1', 'Music', 'Kannada'],
          ['1', 'Music', 'English'],
        ]
      ),
      paragraph(
        'Suppose a student can have several hobbies and speak several languages, and the hobbies are independent of the languages. Keeping both lists in one relation creates every hobby-language combination.'
      ),
      code(`StudentHobby(
    student_id,
    hobby
)

StudentLanguage(
    student_id,
    language
)`)
    ),
    section(
      'Fifth Normal Form (5NF)',
      paragraph(
        'A relation is in 5NF, also called Project-Join Normal Form, when its non-trivial join dependencies are implied by its candidate keys. It focuses on decompositions into three or more relations that can be joined back without creating incorrect combinations.'
      )
    ),
    section(
      'Illustrative 5NF idea',
      paragraph(
        'Suppose a business records which suppliers can supply which parts to which projects. Under certain business rules, the valid supplier-part-project combinations may be represented through smaller pairwise relations. A decomposition is valid only when joining those relations reconstructs exactly the valid original combinations.'
      ),
      table(
        ['Decomposed relation', 'Attributes'],
        [
          ['SupplierPart', 'Supplier, Part'],
          ['SupplierProject', 'Supplier, Project'],
          ['PartProject', 'Part, Project'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        '4NF addresses non-trivial multivalued dependencies.',
        '5NF addresses non-trivial join dependencies.',
        'The decomposition must be justified by the actual business rules.',
        'Joining decomposed relations must not introduce spurious rows.',
        'These forms are advanced design tools; most introductory application schemas focus first on 1NF, 2NF, and 3NF.',
      ])
    )
  ),

  lesson(
    'common-table-expressions',
    section(
      'Common Table Expressions (CTEs)',
      paragraph(
        'A Common Table Expression is a named query result defined using the WITH clause. A CTE exists for the duration of one SQL statement and can be referenced by the main query.'
      ),
      code(`WITH department_summary AS (
    SELECT
        department,
        AVG(salary) AS average_salary
    FROM employees
    GROUP BY department
)
SELECT department, average_salary
FROM department_summary
WHERE average_salary > 60000
ORDER BY department;`)
    ),
    section(
      'Why CTEs are useful',
      list([
        'They divide a complicated query into smaller named steps.',
        'They make query logic easier to read.',
        'They allow a query result to be referenced more than once in the same statement.',
        'They can be used with SELECT and data-modifying statements such as INSERT, UPDATE, and DELETE.',
      ])
    ),
    section(
      'Multiple CTEs',
      paragraph(
        'A WITH clause can define more than one CTE. A later CTE can use an earlier CTE, and the final query can use the named results.'
      ),
      code(`WITH department_summary AS (
    SELECT
        department,
        AVG(salary) AS average_salary
    FROM employees
    GROUP BY department
),
high_salary_departments AS (
    SELECT department, average_salary
    FROM department_summary
    WHERE average_salary > 60000
)
SELECT *
FROM high_salary_departments
ORDER BY department;`)
    ),
    section(
      'CTE versus subquery',
      table(
        ['CTE', 'Subquery'],
        [
          ['Named with WITH.', 'Written inside another query expression.'],
          ['Can make a multi-step query easier to read.', 'Can be concise for a small one-time calculation.'],
          ['Can be referenced multiple times in a statement.', 'Usually written at the place where its result is needed.'],
        ]
      )
    ),
    section(
      'Materialization in PostgreSQL',
      paragraph(
        'PostgreSQL can fold eligible non-recursive CTEs into the surrounding query so the planner can optimize them together. MATERIALIZED can request separate calculation, while NOT MATERIALIZED can allow merging. Materialization is a planning and execution choice, not a guarantee that every CTE is stored as a permanent or temporary table.'
      )
    ),
    section(
      'Important points',
      list([
        'A CTE is defined with WITH.',
        'Its scope is one SQL statement.',
        'A CTE is not a permanent table or view.',
        'A CTE is useful for readability, reuse, and breaking up complex query logic.',
        'The planner determines how an eligible CTE is executed unless materialization behavior is specified.',
      ])
    )
  ),

  lesson(
    'recursive-ctes',
    section(
      'Recursive CTEs',
      paragraph(
        'A recursive CTE is a WITH query that refers to its own result. It repeatedly builds new rows from previously produced rows until the recursive condition produces no more rows.'
      ),
      code(`WITH RECURSIVE numbers(n) AS (
    SELECT 1

    UNION ALL

    SELECT n + 1
    FROM numbers
    WHERE n < 5
)
SELECT n
FROM numbers;`)
    ),
    section(
      'Two parts of a recursive CTE',
      table(
        ['Part', 'Purpose'],
        [
          ['Anchor term', 'Produces the initial rows. It does not refer to the recursive CTE.'],
          ['Recursive term', 'Produces additional rows using the previous recursive result.'],
        ]
      )
    ),
    section(
      'How the example works',
      list([
        'The anchor term starts with the value 1.',
        'The recursive term adds 1 to the previously produced value.',
        'The condition n < 5 stops further generation after reaching 5.',
        'The final query displays the generated values.',
      ], true)
    ),
    section(
      'Recursive CTE for a hierarchy',
      paragraph(
        'Recursive CTEs are useful for hierarchical structures such as employee reporting relationships, category trees, and parent-child records. This example creates a small organization in a CTE, then lists each employee with their hierarchy level.'
      ),
      code(`WITH RECURSIVE
org_chart(id, manager_id, name) AS (
    VALUES
        (1, NULL::integer, 'Asha'),
        (2, 1, 'Kiran'),
        (3, 1, 'Meera'),
        (4, 2, 'Ravi')
),
hierarchy AS (
    SELECT
        id,
        manager_id,
        name,
        1 AS level
    FROM org_chart
    WHERE manager_id IS NULL

    UNION ALL

    SELECT
        e.id,
        e.manager_id,
        e.name,
        h.level + 1
    FROM org_chart AS e
    INNER JOIN hierarchy AS h
        ON e.manager_id = h.id
)
SELECT id, manager_id, name, level
FROM hierarchy
ORDER BY level, id;`)
    ),
    section(
      'Cycle considerations',
      paragraph(
        'Hierarchical data can contain cycles, such as a record becoming its own ancestor. A recursive query without cycle protection can continue producing rows indefinitely. Ensure that the data is valid and use PostgreSQL cycle detection features or explicit path tracking when traversing arbitrary graphs.'
      )
    ),
    section(
      'Important points',
      list([
        'A recursive CTE uses WITH RECURSIVE.',
        'It contains an anchor term and a recursive term.',
        'UNION or UNION ALL combines the two terms.',
        'A termination condition is essential for recursive examples such as number generation.',
        'Recursive queries are evaluated iteratively by PostgreSQL.',
      ])
    )
  ),

  lesson(
    'window-functions',
    section(
      'Window functions',
      paragraph(
        'A window function performs a calculation across a set of rows related to the current row. Unlike ordinary aggregate queries with GROUP BY, window functions keep the individual input rows in the result.'
      ),
      code(`SELECT
    empid,
    name,
    department,
    salary,
    AVG(salary) OVER (
        PARTITION BY department
    ) AS department_average
FROM employees;`)
    ),
    section(
      'OVER clause',
      paragraph(
        'The OVER clause defines the window of rows used by a window function. It can contain PARTITION BY, ORDER BY, and a window frame.'
      ),
      table(
        ['Component', 'Purpose'],
        [
          ['OVER', 'Marks the function as a window function and defines its window.'],
          ['PARTITION BY', 'Divides rows into independent groups.'],
          ['ORDER BY', 'Defines the order of rows within each window.'],
          ['Frame clause', 'Defines which rows around the current row are included in a frame-based calculation.'],
        ]
      )
    ),
    section(
      'Common window functions',
      table(
        ['Function', 'Purpose'],
        [
          ['ROW_NUMBER()', 'Assigns a unique sequential row number.'],
          ['RANK()', 'Assigns ranks with gaps after ties.'],
          ['DENSE_RANK()', 'Assigns ranks without gaps after ties.'],
          ['LAG()', 'Reads a value from a preceding row.'],
          ['LEAD()', 'Reads a value from a following row.'],
          ['FIRST_VALUE()', 'Returns the first value in the window frame.'],
          ['LAST_VALUE()', 'Returns the last value in the window frame.'],
          ['NTILE()', 'Divides rows into a requested number of buckets.'],
        ]
      )
    ),
    section(
      'Ranking employees within each department',
      code(`SELECT
    empid,
    name,
    department,
    salary,
    RANK() OVER (
        PARTITION BY department
        ORDER BY salary DESC
    ) AS salary_rank
FROM employees
ORDER BY department, salary_rank;`)
    ),
    section(
      'Window aggregate versus GROUP BY',
      table(
        ['GROUP BY aggregate', 'Window aggregate'],
        [
          ['Returns one result row per group.', 'Keeps the individual rows.'],
          ['Combines rows into groups.', 'Calculates across related rows while retaining row detail.'],
          ['Example: AVG(salary) with GROUP BY department.', 'Example: AVG(salary) OVER (PARTITION BY department).'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        'A window function uses an OVER clause.',
        'PARTITION BY is optional. Without it, the window can include all input rows.',
        'ORDER BY inside OVER determines window ordering; it does not guarantee the final query output order.',
        'Use an outer ORDER BY to control the final result order.',
        'Window functions are evaluated after WHERE, GROUP BY, and HAVING at their query level, so filtering their results requires an outer query or CTE.',
      ])
    )
  ),

  lesson(
    'explain-query-plan',
    section(
      'EXPLAIN and query plans',
      paragraph(
        'EXPLAIN displays the execution plan that PostgreSQL generates for a SQL statement. A query plan describes how PostgreSQL intends to retrieve or modify data, including the scan methods and join algorithms it expects to use.'
      ),
      code(`EXPLAIN
SELECT name, salary
FROM employees
WHERE department = 'IT';`)
    ),
    section(
      'What a query plan can show',
      table(
        ['Plan element', 'Meaning'],
        [
          ['Seq Scan', 'Reads rows by scanning the table.'],
          ['Index Scan', 'Uses an index to locate rows and then retrieves matching table rows.'],
          ['Bitmap Heap Scan', 'Uses a bitmap of matching row locations to read table pages.'],
          ['Nested Loop', 'Joins by scanning one input for matching rows from the other input.'],
          ['Hash Join', 'Builds a hash structure for one input and matches rows from the other.'],
          ['Merge Join', 'Joins sorted inputs using their ordering.'],
        ]
      )
    ),
    section(
      'Estimated plan details',
      paragraph(
        'A plan can show estimated startup cost, total cost, estimated rows, and average row width. Cost values are planner cost units, not elapsed milliseconds. Estimated rows and costs help the planner compare alternative plans.'
      )
    ),
    section(
      'EXPLAIN ANALYZE',
      paragraph(
        'EXPLAIN ANALYZE actually executes the statement and reports observed row counts and execution times in addition to the plan estimates.'
      ),
      code(`EXPLAIN ANALYZE
SELECT name, salary
FROM employees
WHERE department = 'IT';`)
    ),
    section(
      'EXPLAIN with BUFFERS',
      paragraph(
        'The BUFFERS option reports details about shared and other buffer activity. It is useful when studying database I/O behavior. ANALYZE also enables buffer reporting by default unless it is disabled.'
      ),
      code(`EXPLAIN (ANALYZE, BUFFERS)
SELECT name, salary
FROM employees
WHERE department = 'IT';`)
    ),
    section(
      'Important safety point',
      paragraph(
        'EXPLAIN without ANALYZE shows a plan without executing the statement. EXPLAIN ANALYZE executes the statement. It can therefore perform INSERT, UPDATE, DELETE, or other side effects if used with a modifying statement. For initial learning, use it with SELECT queries.'
      )
    ),
    section(
      'How to read a plan',
      list([
        'Start with the top-level operation and read its child nodes.',
        'Identify whether PostgreSQL chose a sequential scan or an index-based scan.',
        'For joins, inspect the join algorithm and the inputs it uses.',
        'Compare estimated rows with actual rows when ANALYZE is enabled.',
        'Do not assume that an index scan is always faster; the best plan depends on table size, selectivity, statistics, and data distribution.',
      ])
    )
  ),
]

