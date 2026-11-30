
export const chapter01Lessons = [
  // 01 — What is SQL?
  {
    slug: 'what-is-sql',
    sections: [
      {
        heading: 'Introduction',
        blocks: [
          {
            type: 'paragraph',
            text: 'SQL stands for Structured Query Language. It is a language used to communicate with relational database management systems (RDBMS). We use SQL to create database structures, retrieve data, insert new records, modify existing records and delete records.',
          },
          {
            type: 'paragraph',
            text: 'For example, an application may store employee information in a database. SQL allows the application or a database user to retrieve an employee name, update a salary or add a new employee record.',
          },
        ],
      },
      {
        heading: 'Why is SQL used?',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'To create database objects such as tables and views.',
              'To retrieve information stored in tables.',
              'To insert new records.',
              'To update existing records.',
              'To delete records.',
              'To define rules that maintain valid data.',
              'To manage transactions and database permissions.',
            ],
          },
        ],
      },
      {
        heading: 'A simple SQL example',
        blocks: [
          {
            type: 'paragraph',
            text: 'Suppose an employees table stores employee details. The following query retrieves the names of all employees.',
          },
          {
            type: 'code',
            language: 'sql',
            code: `SELECT employee_name
FROM employees;`,
          },
          {
            type: 'paragraph',
            text: 'SELECT specifies the column to retrieve. FROM specifies the table from which the data is retrieved.',
          },
        ],
      },
      {
        heading: 'Is SQL a programming language?',
        blocks: [
          {
            type: 'paragraph',
            text: 'SQL is primarily a declarative database language. We describe what data we want or what database operation we want to perform. The database system determines how to execute the request.',
          },
          {
            type: 'paragraph',
            text: 'SQL is not a general-purpose programming language like Python, C or Java. However, database systems provide procedural extensions that allow developers to write variables, conditions, loops and functions that work with SQL.',
          },
        ],
      },
    ],
  },

  // 02 — Uses of SQL
  {
    slug: 'uses-of-sql',
    sections: [
      {
        heading: 'Purpose of SQL',
        blocks: [
          {
            type: 'paragraph',
            text: 'SQL is used to interact with a database. Applications use it to store information, retrieve information and modify stored information.',
          },
          {
            type: 'paragraph',
            text: 'For example, when a user registers on a website, the application can insert the submitted details into a database. When the user opens their profile, the application can retrieve those details using SQL.',
          },
        ],
      },
      {
        heading: 'CRUD operations',
        blocks: [
          {
            type: 'paragraph',
            text: 'CRUD represents four basic operations performed on stored data.',
          },
          {
            type: 'table',
            columns: ['Operation', 'Purpose', 'Common SQL statement'],
            rows: [
              ['Create', 'Add a new record.', 'INSERT'],
              ['Read', 'Retrieve existing records.', 'SELECT'],
              ['Update', 'Modify existing records.', 'UPDATE'],
              ['Delete', 'Remove existing records.', 'DELETE'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Remember that CRUD Create means creating a record. CREATE TABLE is a separate SQL command used to create a database structure.',
          },
        ],
      },
      {
        heading: 'SQL in application development',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'Registration: store a new user record.',
              'Login: retrieve a user record to verify submitted information.',
              'Profile management: retrieve and update user details.',
              'Shopping applications: store orders and update order information.',
              'Reporting: retrieve and summarize business information.',
              'Backend validation: check whether application data has been stored correctly.',
            ],
          },
        ],
      },
      {
        heading: 'Backend data validation',
        blocks: [
          {
            type: 'paragraph',
            text: 'Backend validation means checking information on the server side rather than trusting only the values submitted by the user interface.',
          },
          {
            type: 'paragraph',
            text: 'SQL queries can help verify whether submitted information exists in the database, whether a record was saved and whether stored values meet the required conditions. Database constraints provide another layer of protection against invalid data.',
          },
        ],
      },
    ],
  },

  // 03 — History of SQL
  {
    slug: 'history-of-sql',
    sections: [
      {
        heading: 'Beginning of SQL',
        blocks: [
          {
            type: 'paragraph',
            text: 'SQL originated at IBM during research into relational databases. The relational model introduced by Edgar F. Codd provided the foundation for organizing data into related tables.',
          },
          {
            type: 'paragraph',
            text: 'Donald D. Chamberlin and Raymond F. Boyce worked on an IBM language called SEQUEL. It was designed to allow users to work with relational data through a language that was easier to use than directly handling the underlying data structures.',
          },
        ],
      },
      {
        heading: 'Important events',
        blocks: [
          {
            type: 'table',
            columns: ['Year', 'Event'],
            rows: [
              ['1970', 'Edgar F. Codd published the relational model for databases.'],
              ['1974', 'Chamberlin and Boyce published early work on SEQUEL at IBM.'],
              ['1977', 'The name SEQUEL was shortened to SQL.'],
              ['1986', 'ANSI adopted the first SQL standard, SQL-86.'],
              ['1987', 'ISO adopted an international SQL standard.'],
            ],
          },
        ],
      },
      {
        heading: 'People associated with SQL',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'Edgar F. Codd: introduced the relational model that influenced relational database systems.',
              'Donald D. Chamberlin: contributed to the early design and development of SEQUEL at IBM.',
              'Raymond F. Boyce: collaborated with Chamberlin on the early SEQUEL language.',
            ],
          },
        ],
      },
      {
        heading: 'Why SQL became widely used',
        blocks: [
          {
            type: 'paragraph',
            text: 'SQL became widely accepted because it provided a common way to work with relational databases. Database products adopted SQL while adding their own features and syntax variations.',
          },
        ],
      },
    ],
  },

  // 04 — SQL Standards
  {
    slug: 'sql-standards',
    sections: [
      {
        heading: 'What is an SQL standard?',
        blocks: [
          {
            type: 'paragraph',
            text: 'An SQL standard defines rules for the language, including its syntax and behaviour. It provides a common specification that database products can implement.',
          },
          {
            type: 'paragraph',
            text: 'The American National Standards Institute (ANSI) and the International Organization for Standardization (ISO) are associated with SQL standardization.',
          },
        ],
      },
      {
        heading: 'Why are SQL standards important?',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'They provide common rules for SQL syntax.',
              'They make it easier to understand SQL across database products.',
              'They help developers move SQL knowledge between database systems.',
              'They provide a basis for database vendors to implement language features.',
            ],
          },
        ],
      },
      {
        heading: 'SQL dialects',
        blocks: [
          {
            type: 'paragraph',
            text: 'A SQL dialect is a version of SQL implemented by a particular database system. Database products support many common SQL statements, but some features, functions and syntax differ.',
          },
          {
            type: 'table',
            columns: ['Database system', 'SQL implementation'],
            rows: [
              ['PostgreSQL', 'PostgreSQL SQL'],
              ['Oracle Database', 'Oracle SQL'],
              ['MySQL', 'MySQL SQL'],
              ['Microsoft SQL Server', 'T-SQL'],
              ['IBM Db2', 'Db2 SQL'],
            ],
          },
        ],
      },
      {
        heading: 'Standard SQL and database-specific features',
        blocks: [
          {
            type: 'paragraph',
            text: 'A query written using common SQL features may work across multiple database systems. However, database-specific functions, data types and commands may require changes when moving between systems.',
          },
          {
            type: 'paragraph',
            text: 'In this learning environment, PostgreSQL is the execution database. Therefore, executable examples in these Notes will use PostgreSQL syntax unless a topic is explicitly identified as belonging to another database system.',
          },
        ],
      },
    ],
  },

  // 05 — Data and Database
  {
    slug: 'data-and-database',
    sections: [
      {
        heading: 'Data',
        blocks: [
          {
            type: 'paragraph',
            text: 'Data is a value or collection of values that describes a real-world object, person, event or activity.',
          },
          {
            type: 'paragraph',
            text: 'For example, an employee may have an employee ID, name, department, salary and joining date. These individual values represent data about that employee.',
          },
          {
            type: 'table',
            columns: ['Employee ID', 'Name', 'Department', 'Salary'],
            rows: [
              ['101', 'Ravi', 'IT', '60000'],
              ['102', 'Priya', 'HR', '50000'],
              ['103', 'Arjun', 'Finance', '70000'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Each value in this example is data. Together, the values describe employee records.',
          },
        ],
      },
      {
        heading: 'Database',
        blocks: [
          {
            type: 'paragraph',
            text: 'A database is an organized collection of related data. It stores information in a way that makes it easier to access, manage, retrieve and update.',
          },
          {
            type: 'paragraph',
            text: 'An employee database may contain employee details, department information, salary information and attendance records.',
          },
        ],
      },
      {
        heading: 'Why do we use databases?',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'To store information in an organized manner.',
              'To retrieve required information quickly.',
              'To insert, update and delete records.',
              'To maintain relationships between related information.',
              'To control who can access and modify information.',
              'To reduce unnecessary duplication and maintain data consistency.',
            ],
          },
        ],
      },
      {
        heading: 'Database operations',
        blocks: [
          {
            type: 'paragraph',
            text: 'Applications commonly perform CRUD operations on databases: Create, Read, Update and Delete. These operations allow applications to manage the information they store.',
          },
        ],
      },
    ],
  },

  // 06 — DBMS
  {
    slug: 'dbms',
    sections: [
      {
        heading: 'What is DBMS?',
        blocks: [
          {
            type: 'paragraph',
            text: 'DBMS stands for Database Management System. It is software used to create, store, organize, retrieve and manage data in a database.',
          },
          {
            type: 'paragraph',
            text: 'Users and applications interact with a DBMS to perform database operations without having to manage the underlying storage details themselves.',
          },
        ],
      },
      {
        heading: 'Main functions of a DBMS',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'Database creation and management.',
              'Data insertion, retrieval, modification and deletion.',
              'Data security and access control.',
              'Data integrity and validation.',
              'Concurrent access by multiple users.',
              'Backup and recovery support.',
              'Transaction management.',
            ],
          },
        ],
      },
      {
        heading: 'How a DBMS works',
        blocks: [
          {
            type: 'paragraph',
            text: 'An application sends a request to the DBMS. The DBMS processes the request, accesses the required data and returns the result or reports an error.',
          },
          {
            type: 'code',
            language: 'text',
            code: `Application
     |
     v
Database Management System
     |
     v
Stored Database
     |
     v
Query Result`,
          },
        ],
      },
      {
        heading: 'Examples of database management systems',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'PostgreSQL',
              'Oracle Database',
              'MySQL',
              'Microsoft SQL Server',
              'IBM Db2',
              'MongoDB',
            ],
          },
          {
            type: 'paragraph',
            text: 'These products do not all use the same data model. PostgreSQL, Oracle, MySQL, SQL Server and Db2 are relational database systems. MongoDB is a document-oriented database system.',
          },
        ],
      },
    ],
  },

  // 07 — RDBMS
  {
    slug: 'rdbms',
    sections: [
      {
        heading: 'What is RDBMS?',
        blocks: [
          {
            type: 'paragraph',
            text: 'RDBMS stands for Relational Database Management System. It is a type of database management system based on the relational model.',
          },
          {
            type: 'paragraph',
            text: 'An RDBMS organizes data into tables. Tables can be related to one another using keys and constraints.',
          },
        ],
      },
      {
        heading: 'How does an RDBMS organize data?',
        blocks: [
          {
            type: 'paragraph',
            text: 'A table stores information using rows and columns. Each table represents a particular subject, such as employees or departments.',
          },
          {
            type: 'table',
            columns: ['Department ID', 'Department Name'],
            rows: [
              ['10', 'IT'],
              ['20', 'HR'],
              ['30', 'Finance'],
            ],
          },
          {
            type: 'table',
            columns: ['Employee ID', 'Employee Name', 'Department ID'],
            rows: [
              ['101', 'Ravi', '10'],
              ['102', 'Priya', '20'],
              ['103', 'Arjun', '30'],
            ],
          },
          {
            type: 'paragraph',
            text: 'The Department ID column connects the employee records to their departments. A primary key identifies a department, and a foreign key in the employee table refers to that department.',
          },
        ],
      },
      {
        heading: 'Main features of an RDBMS',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'Stores relational data in tables.',
              'Uses rows and columns to organize records.',
              'Supports relationships between tables.',
              'Uses primary keys and foreign keys.',
              'Supports constraints to maintain valid data.',
              'Uses SQL for common database operations.',
              'Supports transactions and concurrent access.',
            ],
          },
        ],
      },
      {
        heading: 'Examples of RDBMS',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'PostgreSQL',
              'Oracle Database',
              'MySQL',
              'Microsoft SQL Server',
              'IBM Db2',
              'MariaDB',
            ],
          },
        ],
      },
    ],
  },

  // 08 — DBMS vs RDBMS
  {
    slug: 'dbms-vs-rdbms',
    sections: [
      {
        heading: 'Basic difference',
        blocks: [
          {
            type: 'paragraph',
            text: 'DBMS is the general term for software that manages databases. RDBMS is a type of DBMS that follows the relational model and organizes data into related tables.',
          },
          {
            type: 'paragraph',
            text: 'Therefore, every RDBMS is a DBMS, but not every DBMS is an RDBMS.',
          },
        ],
      },
      {
        heading: 'Comparison',
        blocks: [
          {
            type: 'table',
            columns: ['Basis', 'DBMS', 'RDBMS'],
            rows: [
              ['Meaning', 'Database Management System.', 'Relational Database Management System.'],
              ['Data model', 'Can use different data models.', 'Uses the relational model.'],
              ['Data organization', 'Depends on the database model.', 'Organizes relational data into tables.'],
              ['Relationships', 'Depends on the database model.', 'Uses relationships between tables.'],
              ['Keys', 'Depends on the database model.', 'Uses primary keys and foreign keys.'],
              ['Constraints', 'Depends on the database model.', 'Supports relational constraints.'],
              ['Query language', 'Depends on the database system.', 'Relational systems commonly use SQL.'],
            ],
          },
        ],
      },
      {
        heading: 'Example',
        blocks: [
          {
            type: 'paragraph',
            text: 'PostgreSQL is an RDBMS because it organizes data into relations and supports keys, constraints and SQL queries. MongoDB is a DBMS that primarily organizes data as documents rather than relational tables.',
          },
        ],
      },
      {
        heading: 'Remember',
        blocks: [
          {
            type: 'paragraph',
            text: 'The important difference is the data model. Do not identify an RDBMS only by saying that it stores data in files or tables. Database systems use physical files internally; an RDBMS is defined by how it logically organizes and relates data.',
          },
        ],
      },
    ],
  },

  // 09 — Tables, Rows and Columns
  {
    slug: 'relational-tables',
    sections: [
      {
        heading: 'Table',
        blocks: [
          {
            type: 'paragraph',
            text: 'A table is a structure used to organize related data into rows and columns. Each table normally represents one type of information, such as employees, departments, products or orders.',
          },
        ],
      },
      {
        heading: 'Rows',
        blocks: [
          {
            type: 'paragraph',
            text: 'A row represents one record in a table. For example, one row in an employees table contains the details of one employee.',
          },
        ],
      },
      {
        heading: 'Columns',
        blocks: [
          {
            type: 'paragraph',
            text: 'A column represents one attribute of the records stored in a table. Examples include employee ID, employee name, department and salary.',
          },
        ],
      },
      {
        heading: 'Cells',
        blocks: [
          {
            type: 'paragraph',
            text: 'A cell is the position where a particular row and column meet. It contains one value for that record and attribute.',
          },
          {
            type: 'table',
            columns: ['Employee ID', 'Name', 'Department', 'Salary'],
            rows: [
              ['101', 'Ravi', 'IT', '60000'],
              ['102', 'Priya', 'HR', '50000'],
            ],
          },
          {
            type: 'list',
            ordered: false,
            items: [
              'Table: employees',
              'Rows: the two employee records shown above.',
              'Columns: Employee ID, Name, Department and Salary.',
              'Cell: the value Ravi at the intersection of the first row and Name column.',
            ],
          },
        ],
      },
      {
        heading: 'Create a table in PostgreSQL',
        blocks: [
          {
            type: 'code',
            language: 'sql',
            code: `CREATE TABLE employees (
    employee_id INTEGER,
    employee_name VARCHAR(100),
    department VARCHAR(50),
    salary NUMERIC(10, 2)
);`,
          },
          {
            type: 'paragraph',
            text: 'This statement creates an employees table with four columns. Each column has a data type that determines the kind of values it can store.',
          },
        ],
      },
      {
        heading: 'Important points',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'Every table has columns that define its structure.',
              'Rows contain records of the same table structure.',
              'Each column has a data type.',
              'A table can contain many rows.',
              'A query result is not guaranteed to have a particular row order unless ORDER BY is used.',
            ],
          },
        ],
      },
    ],
  },

  // 10 — Data Integrity
  {
    slug: 'data-integrity',
    sections: [
      {
        heading: 'What is data integrity?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Data integrity means maintaining the accuracy, validity and consistency of data in a database.',
          },
          {
            type: 'paragraph',
            text: 'A database should prevent invalid records from being stored. For example, an employee should not refer to a department that does not exist when the database requires that relationship.',
          },
        ],
      },
      {
        heading: 'Why is data integrity important?',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'Prevents invalid values from being stored.',
              'Avoids duplicate values where uniqueness is required.',
              'Maintains valid relationships between tables.',
              'Keeps information consistent.',
              'Improves the reliability of reports and application results.',
            ],
          },
        ],
      },
      {
        heading: 'How is data integrity maintained?',
        blocks: [
          {
            type: 'paragraph',
            text: 'A relational database uses data types and constraints to restrict the values that can be stored.',
          },
          {
            type: 'table',
            columns: ['Rule', 'Purpose'],
            rows: [
              ['Data type', 'Restricts the kind of value a column can store.'],
              ['NOT NULL', 'Prevents a column from storing NULL.'],
              ['UNIQUE', 'Prevents duplicate values for the constrained key.'],
              ['CHECK', 'Requires a Boolean condition to be satisfied.'],
              ['PRIMARY KEY', 'Identifies each row uniquely and does not allow NULL.'],
              ['FOREIGN KEY', 'Requires referenced values to satisfy a relationship.'],
            ],
          },
        ],
      },
      {
        heading: 'Example using constraints',
        blocks: [
          {
            type: 'code',
            language: 'sql',
            code: `CREATE TABLE departments (
    department_id INTEGER PRIMARY KEY,
    department_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE employees (
    employee_id INTEGER PRIMARY KEY,
    employee_name VARCHAR(100) NOT NULL,
    salary NUMERIC(10, 2) CHECK (salary >= 0),
    department_id INTEGER
        REFERENCES departments(department_id)
);`,
          },
          {
            type: 'paragraph',
            text: 'The department table requires a unique department ID and department name. The employee table requires an employee ID and name, prevents negative salaries and restricts department references to existing departments.',
          },
        ],
      },
      {
        heading: 'Types of data integrity',
        blocks: [
          {
            type: 'list',
            ordered: false,
            items: [
              'Entity integrity: each record can be identified uniquely, commonly using a primary key.',
              'Referential integrity: relationships between tables remain valid through foreign keys.',
              'Domain integrity: values follow the allowed data type, range or condition for a column.',
              'User-defined integrity: additional business rules are enforced to meet application requirements.',
            ],
          },
        ],
      },
    ],
  },
]
