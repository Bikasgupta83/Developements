# MongoDB Shell (`mongosh`) Cheat Sheet

A structured reference guide for MongoDB concepts, database administration, CRUD operations, and query operators using the MongoDB Shell.

---

## 1. Core Concepts

* **Database:** A physical container for collections.
* **Collection:** A group of MongoDB documents (equivalent to a table in relational databases). Collections do not enforce a schema by default.
* **Document:** A set of key-value pairs stored in **BSON** format (equivalent to a row in relational databases).

### JSON vs. BSON

| Feature | JSON (JavaScript Object Notation) | BSON (Binary JSON) |
| :--- | :--- | :--- |
| **Format** | Text-based, human-readable | Binary-encoded, machine-readable |
| **Data Types** | Basic (`String`, `Number`, `Boolean`, `Array`, `Object`, `Null`) | Extended (`Date`, `ObjectId`, `Int32`, `Int64`, `Decimal128`, `BinData`) |
| **Speed & Size** | Slower to parse; compact text | Faster to traverse/index; slightly larger due to type/length prefixes |
| **Usage** | APIs, configuration files, shell input | Internal MongoDB storage and network transfer |

---

## 2. Database & Collection Commands

```javascript
// Start the MongoDB Shell
mongosh

// Display all existing databases (only shows DBs with at least one document)
show dbs

// Create a new database or switch to an existing one
use college

// Check the currently active database
db

// Display all collections in the current database
show collections

// Drop (delete) a specific collection
db.collectionName.drop()

// Drop (delete) the currently active database
db.dropDatabase()
```

---

## 3. CRUD Operations

### Create (Insert)
*If a collection does not exist, MongoDB automatically creates it upon your first insert.*

```javascript
// Insert a single document
db.ApnaCollege.insertOne({
  name: "Aakash",
  age: 25,
  marks: 90
})

// Insert multiple documents at once
db.ApnaCollege.insertMany([
  { name: "Aakash", age: 25, marks: 90 },
  { name: "Ujala", age: 24, marks: 93 }
])
```

### Read (Find)

```javascript
// Fetch all documents (returns a cursor/reference to the results)
db.ApnaCollege.find()

// Fetch documents matching a filter
db.ApnaCollege.find({ city: "Pune" })

// Fetch the first matching document (returns the actual document, not a cursor)
db.ApnaCollege.findOne({ name: "Aakash" })
```

#### Cursor Modifiers (Chaining)
```javascript
db.ApnaCollege.find()
  .sort({ marks: -1 }) // 1 for Ascending, -1 for Descending
  .limit(5)            // Return only the first 5 documents
  .skip(2)             // Skip the first 2 documents (useful for pagination)
  .count()             // Count matching documents (or use db.ApnaCollege.countDocuments({}))
```

#### Projection (Selecting Specific Fields)
```javascript
// Syntax: db.collection.find(<filter>, <projection>)
// 1 = include field, 0 = exclude field (_id is included by default unless set to 0)
db.ApnaCollege.find({ city: "Pune" }, { name: 1, marks: 1, _id: 0 })
```

### Update & Replace

```javascript
// Update the first matching document
// Syntax: db.collection.updateOne(<filter>, <update_action>, <options>)
db.ApnaCollege.updateOne(
  { name: "Aarav Kulkarni" },
  { $set: { gpa: 9.0 } }
)

// Update all matching documents
db.ApnaCollege.updateMany(
  { city: "Pune" },
  { $set: { isActive: true } }
)

// Upsert option: Update if found, otherwise insert as a new document
db.ApnaCollege.updateOne(
  { name: "Rohan Sharma" },
  { $set: { age: 22, city: "Delhi" } },
  { upsert: true }
)

// Replace an entire document (preserves the original _id, overwrites all other fields)
db.ApnaCollege.replaceOne(
  { name: "Tanvi Kelkar" },
  {
    name: "Bikas Gupta",
    age: 24,
    course: "Computer Science",
    year: 3,
    city: "Mumbai",
    gpa: 9.0,
    subjects: ["DPA", "Math", "IT"],
    isActive: false
  }
)
```

### Delete

```javascript
// Delete the first document matching the filter
// Syntax: db.collection.deleteOne(<filter>, <options>)
db.ApnaCollege.deleteOne({ name: "Aakash" })

// Delete all documents matching the filter
// Syntax: db.collection.deleteMany(<filter>, <options>)
db.ApnaCollege.deleteMany({ isActive: false })

// Delete all documents in a collection (keeps the empty collection)
db.ApnaCollege.deleteMany({})
```

---

## 4. Query Operators

### Comparison Operators

| Operator | Description | Example |
| :--- | :--- | :--- |
| `$eq` | Matches values equal to a specified value | `{ age: { $eq: 24 } }` |
| `$ne` | Matches all values not equal to a specified value | `{ city: { $ne: "Mumbai" } }` |
| `$gt` | Matches values greater than a specified value | `{ marks: { $gt: 85 } }` |
| `$gte` | Matches values greater than or equal to a specified value | `{ marks: { $gte: 90 } }` |
| `$lt` | Matches values less than a specified value | `{ age: { $lt: 25 } }` |
| `$lte` | Matches values less than or equal to a specified value | `{ gpa: { $lte: 8.5 } }` |
| `$in` | Matches any of the values specified in an array | `{ city: { $in: ["Pune", "Mumbai"] } }` |
| `$nin` | Matches none of the values specified in an array | `{ city: { $nin: ["Delhi", "Goa"] } }` |

### Logical Operators

| Operator | Description | Example |
| :--- | :--- | :--- |
| `$and` | Joins query clauses with a logical `AND` (all must match) | `{ $and: [{ age: { $gt: 20 } }, { city: "Pune" }] }` |
| `$or` | Joins query clauses with a logical `OR` (at least one matches) | `{ $or: [{ gpa: { $eq: 8.4 } }, { city: "Pune" }] }` |
| `$nor` | Joins query clauses with a logical `NOR` (none can match) | `{ $nor: [{ isActive: false }, { gpa: { $lt: 7.0 } }] }` |
| `$not` | Inverts the effect of a query expression | `{ marks: { $not: { $gt: 90 } } }` |

### Array Query Operators

```javascript
// Match if the array contains AT LEAST ONE of the specified elements
db.ApnaCollege.find({ subjects: { $in: ["Thermodynamics", "CAD"] } })

// Match if the array contains ALL specified elements
db.ApnaCollege.find({ subjects: { $all: ["DPA", "Math"] } })

// Match arrays of a specific length
db.ApnaCollege.find({ subjects: { $size: 3 } })
```

### Element Operators

```javascript
// Match documents that have (or do not have) a specific field
db.ApnaCollege.find({ gpa: { $exists: true } })

// Match documents where a field is of a specific BSON type
db.ApnaCollege.find({ age: { $type: "number" } })
```

---

## 5. Common Update Operators

Used inside `updateOne()` and `updateMany()` to modify fields without overwriting the entire document:

| Operator | Action | Example |
| :--- | :--- | :--- |
| `$set` | Sets the value of a field (creates it if missing) | `{ $set: { gpa: 9.2 } }` |
| `$unset` | Removes a field from a document | `{ $unset: { isActive: "" } }` |
| `$inc` | Increments a numeric field by a specified amount | `{ $inc: { age: 1 } }` |
| `$rename` | Renames a field | `{ $rename: { "marks": "totalMarks" } }` |
| `$push` | Appends a value to an array | `{ $push: { subjects: "AI" } }` |
| `$addToSet` | Appends a value to an array only if it doesn't already exist | `{ $addToSet: { subjects: "AI" } }` |
| `$pull` | Removes all instances of a value from an array | `{ $pull: { subjects: "IT" } }` |