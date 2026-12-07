# What is Database?
- It is a collection of data in a format that can be easily accessed.

## Why databases?
    - can store large data.
    - features like security, scalability, etc.
    - Easier to insert, update or delete data.

## Types of Databases
- SQL
- NoSQL

### SQL
- Relational Database                    
 (data Stored in Tables)                 
- eg - MySQL,Oracle,PostgreSQL, etc      


### NoSQL
- Non Relational Database
- (data stored in document/key-values/graphs etc)
- eg - MongoDb, Neo4j, etc


## SQL (Structured Query Language)
- SQL is programming language used to interect with Relational Databases.

___

### General Order
```text
SELECT column(s)
FROM table_name
WHERE condition
GROUP BY column(s)
HAVING condition
ORDER BY column(s) ASC;
```
___

# SQL Commands

1) Create new database
```sql
CREATE DATABASE databaseName;
```

2) Delete database
```sql
DROP DATABASE databaseName;
```

3) Use or go in into database
```sql
USE databaseName;
```

4) Create table into database after Use database
 Syntax
``` Sql
CREATE TABLE tableName(
    rollno int,
    name varchar(size),
    age int,
);
```
- eg. 
```sql
CREATE TABLE Student(
    rollno int,
    name varchar(30),
    age int,
);
```

5) Show database or show tables
```sql
SHOW DATABASES;
SHOW TABLES;
```

___

### SQL Data Types

| Datatypes | Description | Usage |
| :--- | :--- | :--- |
| `INT` | Stores whole numbers without decimals. | `rollno INT` (e.g., `101`) |
| `BIGINT` | Stores very large whole numbers. | `phone_number BIGINT` |
| `DECIMAL(p, s)` | Stores exact fixed-point decimal numbers. | `gpa DECIMAL(3, 2)` (e.g., `3.85`) |
| `FLOAT` | Stores approximate floating-point numbers. | `percentage FLOAT` (e.g., `89.5`) |
| `VARCHAR(n)` | Stores variable-length text up to `n` characters. | `name VARCHAR(30)` (e.g., `'adam'`) |
| `CHAR(n)` | Stores fixed-length text of `n` characters. | `grade CHAR(1)` (e.g., `'A'`) |
| `TEXT` | Stores long-form text strings. | `address TEXT` |
| `DATE` | Stores calendar dates (`YYYY-MM-DD`). | `dob DATE` (e.g., `'2004-05-15'`) |
| `TIME` | Stores time values (`HH:MM:SS`). | `class_time TIME` (e.g., `'09:30:00'`) |
| `DATETIME` | Stores both date and time together. | `created_at DATETIME` |
| `BOOLEAN` | Stores `TRUE` or `FALSE` values. | `is_active BOOLEAN` |


### Constraints
- Rules for data in table
```text
NOT NULL - Columns can not have the null value.
UNIQUE - all values in columns are different
DEFAULT - sets a default value of a columns
CHECK - it can limit the values allowed in a column
```

### Most Important Constraints
**PRIMARY KEY** make a column unique & not null but used only for one
- It is a columns (or set of columns) in a table that uniquely identifies each row.(a unique id)
- There is only 1 pk & it should be NOT null.
```sql
CREATE TABLE Teacher(
    id INT PRIMARY KEY,
    name VARCHAR(30)
);
```
**FOREIGN KEY** prevent actions that would destroy links between tables
- A foreign key is a columns (or set of columns) in a table that refers to the primary key in another table
- FKs can have duplicate & null values.
- There can be multiple Fks.
```sql
CREATE TABLE Student(
    id INT UNIQUE,
    name VARCHAR(30) NOT NULL,
    tearchId INT FOREIGN KEY REFERENCES Teacher(id)
);
```

___

## Tables Queries
- Create - help to create Schema/Columns
- Insert  - help to insert row(tuple)
- Update - help to update values
- Alter - help to change schema (table)
- Truncate - help to delete data and make it empty
- Delete - help to delete entire table

___

### 1) Create Table
- Syntax
```sql
CREATE TABLE table_name(
    column_name1 datatype constraint,
    column_name2 datatype constraint,
)
```
- Example :
```sql
CREATE TABLE table_name(
    id INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(50) UNIQUE,
    age INT,
    follower INT DEFAULT 0,
    following INT DEFAULT 0,
    CONSTRAINT age_check(optional) CHECK (age >= 18)
);
```

___

### 2) Insert into Table
```sql
INSERT INTO table_name 
(colName1,colName2) 
VALUES 
(col1_v1,col1_v2),
(col2_v1,col2_v2);
```

___

### 3) Update (to update existing rows)
- Before run update query exicute this below query
- SET SQL_SAFE_UPDATES = 0;
```sql
-- syntax
UPDATE table_name SET col1 = val1, col2 = val2 WHERE condition;

-- query
UPDATE Student SET name='Ryan' WHERE id=102;
```

___

### 4) Delete (to delete the existing rows)

```sql
--syntax
DELETE FROM table_name WHERE condition;

--query
DELETE FROM Student WHERE id=101;
```

___

### 5) Alter (to change the schema)
* **ADD COLUMN**
```sql
--- syntax
ALTER TABLE table_name ADD COLUMN column_name datatype contraint;

--Query
ALTER TABLE Student ADD COLUMN city VARCHAR(100) DEFAULT "MUMBAI";
```
* **DROP COLUMN**
```SQL
--Syntax
ALTER TABLE table_name DROP COLUMN column_name;

--Query
ALTER TABLE Student DROP COLUMN city;
```

* **RENAME COLUMN**
```SQL
--Syntax
ALTER TABLE table_name CHANGE COLUMN old_column_name new_column_name datatype constraint;

--Query
ALTER TABLE Students CHANGE COLUMN city cities VARCHAR(100) DEFAULT NULL;
```

* **RENAME TABLE**
```SQL
--syntax
ALTER TABLE table_name RENAME TO new_table_name;

--query
ALTER TABLE Student RENAME TO Students;
```

* **MODIFY COLUMN (modify datatype/ constraint)**
```sql
--- Syntax
ALTER TABLE table_name MODIFY col_name new_datatype new_constraint;


--query
ALTER TABLE Students MODIFY cities VARCHAR(50) DEFAULT "MUMBAI";
```

* **TRUNCATE (to delete table's data)**
```sql
--Syntax
TRUNCATE TABLE table_name;

--Query
TRUNCATE TABLE Students;
```

___

### Select Query
```sql
SELECT * FROM table_name;
SELECT id, name FROM table_name;
SELECT * FROM table_name WHERE age >= 18;
SELECT name FROM table_name WHERE age >= 18;

```

___

### WHERE Clause
- to define some condition

```sql
SELECT col1,col2 FROM table_name WHERE CONDITION;
```

### Operators
* **Arthimetic Operators** : +(addition), -(substraction), *(Multiplication), /(division), %(modulus)
* **Comparision Operators** : = , !=, >, >= , <, <=
* **Logical Operators** : AND, OR, NOT, IN, BETWEEN, ALL, LIKE, ANY
* **Bitwise Operators** : & (Bitwise AND), | (Bitwise OR)

### Frequently used Operators in where clause
* **AND** : (to check for both conditions to be true)
* **OR** : (to check for one of the condition to be true)
* **BETWEEN** : (select for a given range)
* **IN** : (matched any values from a list)
* **NOT** : (to negate the given condition)


1) AND
```sql
SELECT * FROM table_name WHERE age >= 18 AND city = "Mumbai";
SELECT id, name, city, age FROM table_name WHERE age >= 18 AND city="Mumbai";
```

2) OR
```sql
SELECT * FROM table_name WHERE age >= 18 OR city="Mumbai";
SELECT id,name FROM table_name WHERE age >=18 OR city="Mumbai";
```

3) BETWEEN
```sql
SELECT * FROM table_name WHERE age BETWEEN 18 AND 20;
SELECT id,name, age table_name WHERE age BETWEEN 18 AND 20;
```

4) IN
```sql
SELECT * FROM table_name WHERE gmail IN ('abc@gmail.com', 'cde@gmail.com', 'xyz@gmail.com');
SELECT id, name, gmail FROM table_name WHERE gmail IN ('abc@gmail.com','cde@gmail.com','xyz@gmail.com');
```

5) NOT
```sql
-- Negating a single condition
SELECT * FROM table_name WHERE NOT city = 'Mumbai';
SELECT id, name, city FROM table_name WHERE NOT city = 'Mumbai';

-- NOT BETWEEN (excludes a given range)
SELECT * FROM table_name WHERE age NOT BETWEEN 18 AND 20;
SELECT id, name, age FROM table_name WHERE age NOT BETWEEN 18 AND 20;

-- NOT IN (excludes values from a list)
SELECT * FROM table_name WHERE gmail NOT IN ('abc@gmail.com', 'cde@gmail.com', 'xyz@gmail.com');
SELECT id, name, gmail FROM table_name WHERE gmail NOT IN ('abc@gmail.com', 'cde@gmail.com', 'xyz@gmail.com');

-- NOT LIKE (excludes a specific text pattern)
SELECT * FROM table_name WHERE name NOT LIKE 'A%';
SELECT id, name FROM table_name WHERE name NOT LIKE 'A%';

-- IS NOT NULL (excludes empty/null values)
SELECT * FROM table_name WHERE gmail IS NOT NULL;
SELECT id, name, gmail FROM table_name WHERE gmail IS NOT NULL;

-- Combining NOT with AND / OR (use parentheses)
SELECT * FROM table_name WHERE NOT (city = 'Mumbai' OR age < 18);
SELECT id, name, city, age FROM table_name WHERE NOT (city = 'Mumbai' AND age < 18);
```

___

### Limit Clause
- Sets an upper limit of (tuples) rows to be returned

```sql
-- Syntax
SELECT * FROM table_name LIMIT number;

SELECT * FROM table_name LIMIT 2;
SELECT id,name,city FROM table_name LIMIT 2;

-- Combining WHERE AND LIMIT
SELECT * FROM table_name WHERE age >= 18 LIMIT 2;
SELECT id,name,city FROM table_name WHERE age >=18 LIMIT 2;
```

___ 

### Order by clause
- To sort in ascending (ASC) or descending order (DESC)

```sql
-- Syntax
SELECT * FROM table_name ORDER BY col_name(s) ASC;

SELECT * FROM table_name ORDER BY id ASC;
SELECT * FROM table_name ORDER BY id DESC;
```


___

## Aggregate Functions
- Aggregate function perform a calculation on a set of values, and return a single value.
* COUNT()
* MAX()
* MIN()
* SUM()
* AVG()

```sql
SELECT COUNT(id) FROM table_name;
SELECT COUNT(id) FROM table_name WHERE teacherId=101;

SELECT MAX(age) FROM table_name;
SELECT MAX(age) FROM table_name WHERE age >=18;

SELECT MIN(AGE) FROM table_name;
SELECT MIN(AGE) FROM table_name WHERE age >= 18;

SELECT SUM(marks) FROM table_name;
SELECT SUM(marks) FROM table_name WHERE age>=18;
```

___

### Group by clause
- Groups row that have the same values into summary rows.
- It collect data from multiple records and groups the result by one or more column.
- Generally we use group by with some aggragation function.

```sql
--- Syntax
SELECT col1,col2 FROM table_name GROUP BY col_name(s);

SELECT COUNT(ID) FROM Student GROUP BY teacherId;
SELECT teacherId, COUNT(ID) AS student_count FROM Student GROUP BY teacherId;
```

___

### Having Clause
- Similar to WHERE i.e applies some condition on rows. But it is used when we want to apply any condition after grouping.
- WHERE is for the table, HAVING is for a group.
- Grouping is necessary for HAVING.
```sql
---syntax
SELECT Col1,col2 FROM table_name GROUP BY col_name(s) HAVING condition;

SELECT teacherId, COUNT(ID) AS Student_Count FROM Student GROUP BY teacherId HAVING COUNT(id) > 2;
```

___
