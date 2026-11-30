export const notePracticeLinks = {
    // Chapter 04 — DQL and Query Fundamentals
    'sql-query-structure': [
        { datasetSlug: 'employee-practice', practiceSlug: 'view-all-employees' },
    ],
    'select-and-from': [
        { datasetSlug: 'employee-practice', practiceSlug: 'view-all-employees' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'view-movie-details' },
    ],
    projection: [
        { datasetSlug: 'employee-practice', practiceSlug: 'choose-employee-columns' },
        { datasetSlug: 'scott-hr', practiceSlug: 'view-scott-employees' },
    ],
    'select-all-columns': [
        { datasetSlug: 'employee-practice', practiceSlug: 'view-all-employees' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'view-movie-details' },
    ],
    'select-specific-columns': [
        { datasetSlug: 'employee-practice', practiceSlug: 'choose-employee-columns' },
        { datasetSlug: 'scott-hr', practiceSlug: 'view-scott-employees' },
    ],
    expressions: [
        { datasetSlug: 'scott-hr', practiceSlug: 'annual-salary-for-smith' },
    ],
    'column-aliases': [
        { datasetSlug: 'employee-practice', practiceSlug: 'salary-summary' },
        { datasetSlug: 'scott-hr', practiceSlug: 'annual-salary-for-smith' },
    ],
    selection: [
        { datasetSlug: 'employee-practice', practiceSlug: 'filter-it-employees' },
    ],
    'where-clause': [
        { datasetSlug: 'employee-practice', practiceSlug: 'filter-it-employees' },
        { datasetSlug: 'scott-hr', practiceSlug: 'filter-clerks-under-1500' },
    ],
    'comparison-conditions': [
        { datasetSlug: 'employee-practice', practiceSlug: 'high-salary-employees' },
        { datasetSlug: 'scott-hr', practiceSlug: 'filter-clerks-under-1500' },
    ],

    // Chapter 05 — SQL Operators
    'arithmetic-operators': [
        { datasetSlug: 'scott-hr', practiceSlug: 'annual-salary-for-smith' },
    ],
    'comparison-operators': [
        { datasetSlug: 'employee-practice', practiceSlug: 'high-salary-employees' },
        { datasetSlug: 'scott-hr', practiceSlug: 'filter-clerks-under-1500' },
    ],
    'logical-operators': [
        { datasetSlug: 'employee-practice', practiceSlug: 'salary-and-age-filter' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'telugu-or-action-movies' },
    ],
    'and-operator': [
        { datasetSlug: 'employee-practice', practiceSlug: 'salary-and-age-filter' },
        { datasetSlug: 'scott-hr', practiceSlug: 'filter-clerks-under-1500' },
    ],
    'or-operator': [
        { datasetSlug: 'movies-theaters', practiceSlug: 'telugu-or-action-movies' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'theaters-by-capacity-or-imax' },
    ],
    'in-operator': [
        { datasetSlug: 'employee-practice', practiceSlug: 'employees-in-cities' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'filter-action-thriller-movies' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'theaters-by-capacity-or-imax' },
    ],
    'between-operator': [
        { datasetSlug: 'employee-practice', practiceSlug: 'salary-and-age-filter' },
    ],
    'like-operator': [
        { datasetSlug: 'employee-practice', practiceSlug: 'search-employee-names' },
    ],
    'pattern-matching': [
        { datasetSlug: 'employee-practice', practiceSlug: 'search-employee-names' },
    ],

    // Chapter 04 — Sorting and limiting
    'order-by': [
        { datasetSlug: 'employee-practice', practiceSlug: 'top-three-salaries' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'sort-movie-titles' },
    ],
    'limit-and-offset': [
        { datasetSlug: 'employee-practice', practiceSlug: 'top-three-salaries' },
    ],

    // Chapter 06 — Aggregate Functions and Grouping
    'aggregate-functions': [
        { datasetSlug: 'employee-practice', practiceSlug: 'salary-summary' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'maximum-theater-capacity' },
    ],
    'count-function': [
        { datasetSlug: 'employee-practice', practiceSlug: 'salary-summary' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'count-theaters-by-screen-type' },
        { datasetSlug: 'scott-hr', practiceSlug: 'employee-count-by-department-excluding-president' },
    ],
    'avg-function': [
        { datasetSlug: 'employee-practice', practiceSlug: 'salary-summary' },
        { datasetSlug: 'employee-practice', practiceSlug: 'department-salary-average' },
    ],
    'min-function': [
        { datasetSlug: 'employee-practice', practiceSlug: 'salary-summary' },
    ],
    'max-function': [
        { datasetSlug: 'employee-practice', practiceSlug: 'salary-summary' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'maximum-theater-capacity' },
    ],
    'group-by': [
        { datasetSlug: 'employee-practice', practiceSlug: 'department-salary-average' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'count-theaters-by-screen-type' },
        { datasetSlug: 'scott-hr', practiceSlug: 'employee-count-by-department-excluding-president' },
    ],
    'having-clause': [
        { datasetSlug: 'employee-practice', practiceSlug: 'high-paying-departments' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'find-repeated-genres' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'producers-with-multiple-movies' },
        { datasetSlug: 'movies-theaters', practiceSlug: 'languages-with-multiple-movies' },
        { datasetSlug: 'scott-hr', practiceSlug: 'departments-with-average-salary-under-3000' },
    ],

    // Chapter 07 — Subqueries
    'subquery-introduction': [
        { datasetSlug: 'employee-practice', practiceSlug: 'above-average-earners' },
        { datasetSlug: 'scott-hr', practiceSlug: 'employees-in-jones-department' },
    ],
    'subquery-execution': [
        { datasetSlug: 'employee-practice', practiceSlug: 'above-average-earners' },
        { datasetSlug: 'scott-hr', practiceSlug: 'employees-earning-more-than-adams' },
    ],
    'single-row-subqueries': [
        { datasetSlug: 'scott-hr', practiceSlug: 'employees-in-jones-department' },
        { datasetSlug: 'scott-hr', practiceSlug: 'employees-earning-more-than-adams' },
    ],

    // Chapter 08 — Joins
    'joins-overview': [
        { datasetSlug: 'movies-theaters', practiceSlug: 'join-theaters-with-movies' },
        { datasetSlug: 'scott-hr', practiceSlug: 'salesmen-with-department-names' },
        { datasetSlug: 'scott-hr', practiceSlug: 'employee-manager-names-for-clerks' },
    ],
    'inner-join': [
        { datasetSlug: 'movies-theaters', practiceSlug: 'join-theaters-with-movies' },
        { datasetSlug: 'scott-hr', practiceSlug: 'salesmen-with-department-names' },
        { datasetSlug: 'scott-hr', practiceSlug: 'hr-employees-and-departments' },
    ],
    'join-condition': [
        { datasetSlug: 'movies-theaters', practiceSlug: 'join-theaters-with-movies' },
        { datasetSlug: 'scott-hr', practiceSlug: 'salesmen-with-department-names' },
    ],
    'joining-two-tables': [
        { datasetSlug: 'movies-theaters', practiceSlug: 'join-theaters-with-movies' },
        { datasetSlug: 'scott-hr', practiceSlug: 'hr-employees-and-departments' },
    ],
    'joining-three-or-more-tables': [
        { datasetSlug: 'scott-hr', practiceSlug: 'hr-employees-and-cities' },
    ],
    'self-join': [
        { datasetSlug: 'scott-hr', practiceSlug: 'employee-manager-names-for-clerks' },
    ],
}
