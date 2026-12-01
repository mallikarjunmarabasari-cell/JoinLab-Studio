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

export const chapter08Lessons = [
  lesson(
    'joins-overview',
    section(
      'SQL joins',
      paragraph(
        'A JOIN combines rows from two or more tables using a join condition. Joins help retrieve related information stored in separate tables.'
      ),
      code(`SELECT
    m.title,
    t.theater_name,
    t.city
FROM movies AS m
INNER JOIN theaters AS t
    ON m.movie_id = t.movie_id;`)
    ),
    section(
      'Why joins are used',
      list([
        'A database stores related information in separate tables.',
        'A join connects rows using matching values in columns.',
        'It allows one query to display information from multiple tables.',
        'It avoids unnecessarily repeating the same information across tables.',
      ])
    ),
    section(
      'Main join types',
      table(
        ['Join type', 'Purpose'],
        [
          ['CROSS JOIN', 'Returns every possible combination of rows.'],
          ['INNER JOIN', 'Returns rows that satisfy the join condition.'],
          ['LEFT JOIN', 'Preserves every row from the left table and matching rows from the right.'],
          ['RIGHT JOIN', 'Preserves every row from the right table and matching rows from the left.'],
          ['FULL OUTER JOIN', 'Preserves rows from both tables, whether matched or unmatched.'],
          ['SELF JOIN', 'Joins a table to another instance of the same table.'],
        ]
      )
    ),
    section(
      'Common join columns',
      paragraph(
        'A join commonly uses a primary key from one table and a foreign key from another table. However, a declared foreign-key constraint is not required to write a JOIN. The ON condition determines which rows match.'
      )
    )
  ),

  lesson(
    'cartesian-product',
    section(
      'Cartesian product',
      paragraph(
        'A Cartesian product combines every row from the first table with every row from the second table. Every possible pair of rows is included.'
      )
    ),
    section(
      'Number of result rows',
      paragraph(
        'If the first table contains M rows and the second table contains N rows, their Cartesian product contains M multiplied by N rows.'
      ),
      code(`-- If movies has 10 rows and theaters has 10 rows:
-- Cartesian product = 10 * 10 = 100 rows`)
    ),
    section(
      'Illustration',
      table(
        ['Movie', 'Theater'],
        [
          ['KGF', 'Urvashi'],
          ['KGF', 'PVR'],
          ['KGF', 'INOX'],
          ['Kantara', 'Urvashi'],
          ['Kantara', 'PVR'],
          ['Kantara', 'INOX'],
        ]
      ),
      paragraph(
        'Each movie is paired with every theater in this example. These pairings do not necessarily represent actual screenings or relationships.'
      )
    ),
    section(
      'Important points',
      list([
        'A Cartesian product does not require a matching column or join condition.',
        'It includes all possible row combinations.',
        'The number of rows can grow quickly when large tables are combined.',
        'It is useful when every combination is genuinely required, but it can be accidental when a join condition is forgotten.',
      ])
    )
  ),

  lesson(
    'cross-join',
    section(
      'CROSS JOIN',
      paragraph(
        'CROSS JOIN is the SQL syntax used to produce the Cartesian product of two tables. It combines each row of the first table with every row of the second table.'
      ),
      code(`SELECT
    m.title,
    t.theater_name
FROM movies AS m
CROSS JOIN theaters AS t;`)
    ),
    section(
      'Syntax',
      code(`SELECT column_list
FROM table1
CROSS JOIN table2;`)
    ),
    section(
      'Number of rows',
      paragraph(
        'The result contains M multiplied by N rows when table1 has M rows and table2 has N rows. For the supplied Movies and Theaters datasets, which each contain 10 rows, the result contains 100 rows.'
      )
    ),
    section(
      'CROSS JOIN does not use ON',
      paragraph(
        'A CROSS JOIN intentionally returns every possible combination, so it does not require an ON condition. Do not confuse it with an INNER JOIN that filters combinations using a matching condition.'
      )
    ),
    section(
      'Important points',
      list([
        'CROSS JOIN is also called a Cartesian join.',
        'It can be used even when the tables have no relationship.',
        'It returns all possible row combinations.',
        'Use it only when those combinations are actually needed.',
      ])
    )
  ),

  lesson(
    'inner-join',
    section(
      'INNER JOIN',
      paragraph(
        'INNER JOIN returns only the row combinations that satisfy the specified join condition. Rows that do not have a matching row in the other table are excluded.'
      ),
      code(`SELECT
    m.title,
    t.theater_name,
    t.city
FROM movies AS m
INNER JOIN theaters AS t
    ON m.movie_id = t.movie_id;`)
    ),
    section(
      'How INNER JOIN works',
      list([
        'The database considers rows from both tables.',
        'It checks the join condition for possible row pairs.',
        'Pairs for which the condition is TRUE are included in the result.',
        'Rows without a matching pair are not included.',
      ], true)
    ),
    section(
      'INNER JOIN and EQUI JOIN',
      paragraph(
        'An equi join is a join whose matching condition uses the equality operator (=). An INNER JOIN using an equality condition is an equi join. INNER JOIN can also use other valid comparison conditions, so the two terms are not identical.'
      ),
      code(`-- Equality-based INNER JOIN (equi join)
SELECT m.title, t.theater_name
FROM movies AS m
INNER JOIN theaters AS t
    ON m.movie_id = t.movie_id;`)
    ),
    section(
      'INNER keyword is optional',
      paragraph(
        'In PostgreSQL, JOIN without a join-type keyword means INNER JOIN. Both forms below have the same meaning.'
      ),
      code(`SELECT m.title, t.theater_name
FROM movies AS m
JOIN theaters AS t
    ON m.movie_id = t.movie_id;

SELECT m.title, t.theater_name
FROM movies AS m
INNER JOIN theaters AS t
    ON m.movie_id = t.movie_id;`)
    )
  ),

  lesson(
    'join-condition',
    section(
      'Join condition',
      paragraph(
        'A join condition specifies how rows from two tables are matched. It is commonly written in the ON clause and compares columns or expressions from the tables being joined.'
      ),
      code(`SELECT m.title, t.theater_name
FROM movies AS m
INNER JOIN theaters AS t
    ON m.movie_id = t.movie_id;`)
    ),
    section(
      'ON clause',
      paragraph(
        'ON is used to write the Boolean condition that determines whether a pair of rows matches. Qualifying column names with table aliases makes the condition easier to understand.'
      ),
      code(`SELECT m.title, t.theater_name
FROM movies AS m
JOIN theaters AS t
    ON m.movie_id = t.movie_id
   AND t.capacity >= 300;`)
    ),
    section(
      'USING clause',
      paragraph(
        'USING is a shorter form of an equality join condition when both tables have a column with the same name. PostgreSQL displays the shared join column only once in the result.'
      ),
      code(`SELECT title, theater_name, city
FROM movies
JOIN theaters
USING (movie_id);`)
    ),
    section(
      'ON and USING',
      table(
        ['ON', 'USING'],
        [
          ['Writes the comparison explicitly.', 'Uses the names of shared columns.'],
          ['Can compare columns with different names.', 'The join columns must have the same name.'],
          ['Both join-key columns are present in SELECT * output.', 'The shared join-key column appears once in the output.'],
          ['Supports more complex conditions.', 'Provides a concise equality-based join condition.'],
        ]
      )
    ),
    section(
      'Join condition versus WHERE condition',
      paragraph(
        'ON defines which rows match across tables. WHERE filters the resulting rows. For an INNER JOIN, some conditions can be written in either place, but with an OUTER JOIN the location of a filter can change the result.'
      ),
      code(`-- Keep every movie, and match only theaters
-- with a capacity of at least 300
SELECT m.title, t.theater_name, t.capacity
FROM movies AS m
LEFT JOIN theaters AS t
    ON m.movie_id = t.movie_id
   AND t.capacity >= 300;`)
    ),
    section(
      'Important points',
      list([
        'Use qualified names such as m.movie_id when more than one table has the same column name.',
        'The ON expression must evaluate to TRUE for a pair of rows to match.',
        'NULL in a join key does not match another NULL using ordinary equality.',
        'PostgreSQL also supports NATURAL JOIN, but it is usually safer to write ON or USING explicitly because shared column names can change over time.',
        'The old Oracle (+) outer-join notation is not PostgreSQL syntax. Use ANSI JOIN syntax in this project.',
      ])
    )
  ),

  lesson(
    'joining-two-tables',
    section(
      'Joining two tables',
      paragraph(
        'A two-table join combines information from two tables using a matching condition. A common example is joining a parent table to a related child table.'
      ),
      code(`SELECT
    m.movie_id,
    m.title,
    m.genre,
    t.theater_name,
    t.city,
    t.screen_type
FROM movies AS m
INNER JOIN theaters AS t
    ON m.movie_id = t.movie_id
ORDER BY m.title, t.theater_name;`)
    ),
    section(
      'Steps for joining two tables',
      list([
        'Identify the two tables containing the required information.',
        'Identify the columns used to relate the tables.',
        'Choose the appropriate join type.',
        'Write the join condition in ON or USING.',
        'Select the required output columns.',
      ], true)
    ),
    section(
      'Why aliases are used',
      paragraph(
        'The aliases m and t are short names for movies and theaters. They make column references shorter and avoid ambiguity when both tables contain a column with the same name, such as movie_id.'
      )
    ),
    section(
      'One-to-many relationships',
      paragraph(
        'A movie can be associated with more than one theater. In that situation, one movie row can match several theater rows, and the movie information appears once for each matching theater in the joined result.'
      )
    ),
    section(
      'Important points',
      list([
        'A join condition is needed when matching related rows.',
        'A primary-key-to-foreign-key relationship commonly produces one-to-many or one-to-one joins.',
        'The number of result rows depends on how many matching rows exist.',
        'A join does not automatically guarantee one result row per row in either source table.',
      ])
    )
  ),

  lesson(
    'joining-three-or-more-tables',
    section(
      'Joining three or more tables',
      paragraph(
        'A query can join three or more tables by adding another JOIN clause for each additional table. Each join should connect the next table through an appropriate relationship.'
      ),
      code(`-- HR sample schema
SELECT
    r.region_name,
    c.country_name,
    l.city
FROM regions AS r
INNER JOIN countries AS c
    ON r.region_id = c.region_id
INNER JOIN locations AS l
    ON c.country_id = l.country_id
ORDER BY r.region_name, c.country_name, l.city;`)
    ),
    section(
      'Understanding the relationships',
      list([
        'regions is related to countries through region_id.',
        'countries is related to locations through country_id.',
        'The query follows these relationships to retrieve the region, country, and city together.',
      ])
    ),
    section(
      'General structure',
      code(`SELECT column_list
FROM table1 AS a
JOIN table2 AS b
    ON a.key_column = b.key_column
JOIN table3 AS c
    ON b.next_key = c.next_key;`)
    ),
    section(
      'How many join conditions are required?',
      paragraph(
        'For a simple chain connecting N tables, N - 1 relationships are sufficient. For example, a chain of three tables normally needs two join relationships. More complex queries can require additional conditions, and the correct conditions depend on the data model.'
      )
    ),
    section(
      'Important points',
      list([
        'Join each table using the correct relationship.',
        'Use table aliases to keep a longer query readable.',
        'Qualify column names when multiple tables contain the same column name.',
        'A missing join condition can create an unintended Cartesian product.',
        'The HR example assumes the standard regions, countries, and locations table structure is available in the database.',
      ])
    )
  ),

  lesson(
    'outer-joins',
    section(
      'Outer joins',
      paragraph(
        'An outer join returns matching rows and also preserves selected unmatched rows from one or both tables. When a row has no match, the columns belonging to the other table are filled with NULL values.'
      )
    ),
    section(
      'Types of outer joins',
      table(
        ['Join type', 'Rows preserved'],
        [
          ['LEFT OUTER JOIN', 'All rows from the left table and matching rows from the right table.'],
          ['RIGHT OUTER JOIN', 'All rows from the right table and matching rows from the left table.'],
          ['FULL OUTER JOIN', 'All rows from both tables, including unmatched rows.'],
        ]
      )
    ),
    section(
      'Example idea',
      paragraph(
        'Suppose a movie has no theater associated with it. An INNER JOIN omits that movie. A LEFT JOIN can preserve the movie and display NULL for the theater columns.'
      )
    ),
    section(
      'INNER JOIN versus OUTER JOIN',
      table(
        ['INNER JOIN', 'OUTER JOIN'],
        [
          ['Returns only matching row combinations.', 'Can also preserve unmatched rows.'],
          ['Unmatched rows are excluded.', 'Unmatched rows appear with NULL values on the missing side.'],
          ['Useful when only matches are required.', 'Useful when unmatched records must remain visible.'],
        ]
      )
    ),
    section(
      'Important points',
      list([
        'LEFT, RIGHT, and FULL are the three main outer-join forms.',
        'The OUTER keyword is optional in PostgreSQL.',
        'NULL values in the result indicate missing matching rows, not necessarily NULL values stored in the source table.',
        'The WHERE clause can remove unmatched rows if it filters columns from the nullable side of an outer join.',
      ])
    )
  ),

  lesson(
    'left-join',
    section(
      'LEFT OUTER JOIN',
      paragraph(
        'LEFT JOIN returns every row from the left table and matching rows from the right table. If a left-table row has no match, the result still includes it and the right-table columns contain NULL.'
      ),
      code(`SELECT
    m.title,
    t.theater_name,
    t.city
FROM movies AS m
LEFT OUTER JOIN theaters AS t
    ON m.movie_id = t.movie_id
ORDER BY m.title;`)
    ),
    section(
      'LEFT JOIN is a shorter form',
      paragraph(
        'In PostgreSQL, LEFT JOIN and LEFT OUTER JOIN have the same meaning. The OUTER keyword can be omitted.'
      ),
      code(`SELECT m.title, t.theater_name
FROM movies AS m
LEFT JOIN theaters AS t
    ON m.movie_id = t.movie_id;`)
    ),
    section(
      'Finding movies without a matching theater',
      paragraph(
        'A left join can be used to find rows from the left table that have no matching row on the right. Check a right-table column that cannot be NULL for a matched row, such as its primary key.'
      ),
      code(`SELECT m.movie_id, m.title
FROM movies AS m
LEFT JOIN theaters AS t
    ON m.movie_id = t.movie_id
WHERE t.theater_id IS NULL;`)
    ),
    section(
      'Important points',
      list([
        'All rows from the left table are preserved.',
        'Matching right-table rows are included.',
        'Unmatched right-table columns are filled with NULL.',
        'Reversing the table order changes which table is preserved.',
        'A right-table filter placed in WHERE can remove unmatched left rows. Place a match restriction in ON when those left rows must remain.',
      ])
    )
  ),

  lesson(
    'right-join',
    section(
      'RIGHT OUTER JOIN',
      paragraph(
        'RIGHT JOIN returns every row from the right table and matching rows from the left table. If a right-table row has no match, it is still included and the left-table columns contain NULL.'
      ),
      code(`SELECT
    m.title,
    t.theater_name,
    t.city
FROM movies AS m
RIGHT OUTER JOIN theaters AS t
    ON m.movie_id = t.movie_id
ORDER BY t.theater_name;`)
    ),
    section(
      'RIGHT JOIN is a shorter form',
      paragraph(
        'RIGHT JOIN and RIGHT OUTER JOIN have the same meaning in PostgreSQL. The OUTER keyword is optional.'
      ),
      code(`SELECT m.title, t.theater_name
FROM movies AS m
RIGHT JOIN theaters AS t
    ON m.movie_id = t.movie_id;`)
    ),
    section(
      'RIGHT JOIN and LEFT JOIN',
      paragraph(
        'A RIGHT JOIN can usually be rewritten as a LEFT JOIN by swapping the order of the two tables. The preserved table becomes the left table in the rewritten query.'
      ),
      code(`-- RIGHT JOIN
SELECT m.title, t.theater_name
FROM movies AS m
RIGHT JOIN theaters AS t
    ON m.movie_id = t.movie_id;

-- Equivalent LEFT JOIN
SELECT m.title, t.theater_name
FROM theaters AS t
LEFT JOIN movies AS m
    ON t.movie_id = m.movie_id;`)
    ),
    section(
      'Important points',
      list([
        'All rows from the right table are preserved.',
        'Matching left-table values are included.',
        'Unmatched left-table columns are filled with NULL.',
        'RIGHT JOIN is not the same as FULL OUTER JOIN because it does not preserve unmatched rows from the left table.',
        'Many developers prefer rewriting RIGHT JOIN as LEFT JOIN to keep query reading order consistent.',
      ])
    )
  ),

  lesson(
    'full-join',
    section(
      'FULL OUTER JOIN',
      paragraph(
        'FULL OUTER JOIN returns all matching rows and preserves unmatched rows from both tables. When a row has no match on the other side, the missing side is filled with NULL values.'
      ),
      code(`SELECT
    m.movie_id,
    m.title,
    t.theater_id,
    t.theater_name,
    t.city
FROM movies AS m
FULL OUTER JOIN theaters AS t
    ON m.movie_id = t.movie_id
ORDER BY m.movie_id, t.theater_id;`)
    ),
    section(
      'How FULL OUTER JOIN works',
      list([
        'Matching rows from both tables are included.',
        'Unmatched rows from the left table are included with NULL values for the right-table columns.',
        'Unmatched rows from the right table are included with NULL values for the left-table columns.',
      ], true)
    ),
    section(
      'Compare the outer joins',
      table(
        ['Join type', 'Left table', 'Right table'],
        [
          ['LEFT JOIN', 'All rows preserved.', 'Matching rows only.'],
          ['RIGHT JOIN', 'Matching rows only.', 'All rows preserved.'],
          ['FULL OUTER JOIN', 'All rows preserved.', 'All rows preserved.'],
        ]
      )
    ),
    section(
      'Finding unmatched rows from either side',
      code(`SELECT
    m.title,
    t.theater_name
FROM movies AS m
FULL OUTER JOIN theaters AS t
    ON m.movie_id = t.movie_id
WHERE m.movie_id IS NULL
   OR t.theater_id IS NULL;`)
    ),
    section(
      'Important points',
      list([
        'FULL OUTER JOIN preserves unmatched rows from both tables.',
        'The missing side of an unmatched result is represented by NULL values.',
        'FULL JOIN is an accepted shorter form of FULL OUTER JOIN.',
        'Unlike a LEFT or RIGHT join, swapping the two input tables does not change which sides are preserved.',
      ])
    )
  ),

  lesson(
    'self-join',
    section(
      'SELF JOIN',
      paragraph(
        'A self join joins a table to another instance of the same table. It is useful when a row needs to be compared with or related to another row in the same table.'
      )
    ),
    section(
      'Why aliases are required',
      paragraph(
        'The same table must be given different aliases so the query can distinguish between its two instances. Each alias represents a separate reference to the same underlying table.'
      ),
      code(`SELECT
    m1.title AS first_movie,
    m2.title AS second_movie,
    m1.genre
FROM movies AS m1
INNER JOIN movies AS m2
    ON m1.genre = m2.genre
   AND m1.movie_id < m2.movie_id
ORDER BY m1.genre, m1.title, m2.title;`)
    ),
    section(
      'Understanding the example',
      list([
        'm1 and m2 are two aliases for the movies table.',
        'The join condition compares the genre of the two movie rows.',
        'The movie_id comparison prevents a movie from being matched with itself.',
        'The less-than comparison avoids returning the same pair in reverse order.',
      ], true)
    ),
    section(
      'Common self-join use cases',
      list([
        'Finding employees who report to other employees in an employee table.',
        'Comparing records with the same salary or date.',
        'Finding pairs of products that belong to the same category.',
        'Finding different movies that belong to the same genre.',
      ])
    ),
    section(
      'Important points',
      list([
        'A self join uses the same physical table more than once in one query.',
        'Different table aliases are essential for clear column references.',
        'The same table can be joined to itself using INNER JOIN or an outer join.',
        'The join condition determines how the records are related.',
      ])
    )
  ),
]
