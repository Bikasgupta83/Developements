# Mongoose
- A library that create a connection between MongoDB & Node.js javascript runtime environment.
- It is an ODM (Object Data Modeling) library.
- Mongoose uses Operation Buffering
- Mongooses lets you start using your models immediately, without waiting for moongooses to         established a connection to mongoDB.
___ 

# dotenv
## import 
require('dotenv').config();

## use
process.env.variableName -> process.env.MONGODB_URI

___

# DNS
- DNS Force Node.js to use Google DNS for SRV lookups

## import
const dns = require('dns')

## callback function
dns.setServers(['8.8.8.8', '8.8.4.4']);

___

# Schema
- Schema defines the shape of the documents within that collection.
- link : https://mongoosejs.com/docs/guide.html

## Schema DataType
- link : https://mongoosejs.com/docs/schematypes.html
- The permitted SchemaTypes are:
```Schema dataType
    String
    Number
    Date
    Buffer
    Boolean
    Mixed
    ObjectId
    Array
    Decimal128
    Map
    UUID
    Double
    Int32
```

## syntax
``` Schema
    new mongoose.Schema({
      key:dataType
    })
```

## Example
```Schama example
    const userSchema = new mongoose.Schema({
        username: String,
        email: String,
        password: Mixed,
    })
```
___

___

# Schema Validations
- Basically, rules enforced on schema fields before Mongoose saves a document to MongoDB.
- Note: `unique: true` is technically a MongoDB index helper rather than a validator, though it prevents duplicate values.

## 1. Universal Validators (All SchemaTypes)
- **`required`**: `Boolean` or `[Boolean, 'Custom error message']` — Blocks saving if the field is missing, `null`, or `undefined`.
- **`default`**: `Value` or `Function` — Sets a fallback value if none is provided (e.g., `default: () => randomUUID()`).
- **`immutable`**: `Boolean` — Prevents the field from being modified after the document is first created.
- **`validate`**: `Function` or `{ validator: fn, message: '...' }` — Custom validation logic that returns `true` (valid) or `false` (invalid).

## 2. String Validators
- **`minLength`**: `Number` or `[Number, 'Message']` — Minimum allowed character count.
- **`maxLength`**: `Number` or `[Number, 'Message']` — Maximum allowed character count.
- **`match`**: `RegExp` — Checks if the string matches a regular expression pattern (e.g., email format).
- **`enum`**: `Array` or `{ values: [...], message: '...' }` — Restricts the field to a fixed list of allowed values.
- **`trim`**: `Boolean` *(Sanitizer)* — Removes leading and trailing whitespace before validating.
- **`lowercase` / `uppercase`**: `Boolean` *(Sanitizer)* — Converts text casing before validating.

## 3. Number & Date Validators
- **`min`**: `Number` or `Date` — Value must be greater than or equal to the minimum.
- **`max`**: `Number` or `Date` — Value must be less than or equal to the maximum.
- **`enum`**: `Array` *(Numbers only)* — Restricts the number to specific allowed values.

## Example (`EmployeeSchema` with Validations)
```javascript
const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
    empid: { 
        type: 'UUID', 
        default: () => randomUUID(), 
        immutable: true 
    },
    employeeName: { 
        type: String, 
        required: [true, 'Employee email/name is required'], 
        unique: true, 
        trim: true, 
        lowercase: true,
        match: \([/^\S+@\S+\.\S+\)\$/, 'Please enter a valid email address']
    },
    department: { 
        type: String, 
        required: true, 
        enum: {
            values: ['Engineering', 'Marketing', 'R&D', 'HR', 'Sales'],
            message: '{VALUE} is not a valid department'
        }
    },
    salary: { 
        type: Number, 
        required: true, 
        min: [10000, 'Salary cannot be less than 10,000'], 
        max: [1000000, 'Salary exceeds maximum limit']
    },
    role: { 
        type: String, 
        required: true, 
        minLength: [2, 'Role must be at least 2 characters'], 
        maxLength: 50,
        trim: true
    },
}, { timestamps: true });

module.exports = mongoose.model('Employees', EmployeeSchema);
```

___

# Models
- Models in mongoose is a class with which we construct documents.

## Example
```Models
    const User = mongoose.model("User",UserSchema);
            ^                      ^
            |                      |
            model name          Collections name
```

## Code and Explanation
- new mongoose.Schema(...): Creates a blueprint that tells Mongoose what fields every user document will have and what rules they must follow.

- timestamps: true: An automatic option that adds two fields (createdAt and updatedAt) to every document and updates them whenever the user is created or modified.

- mongoose.model("User", UserSchema): Converts your blueprint (UserSchema) into a usable Model (User) that you can use to run database commands like User.create() or User.find().

- type: String: Enforces that the saved value must be text. If someone sends a number or boolean, Mongoose automatically converts it to a string (or throws an error if it cannot).

- required: true: Blocks the document from saving if this field is missing or empty.

- trim: true: Automatically removes extra spaces from the start and end of the text (e.g., "  john  " becomes "john").

- unique: true: Tells MongoDB to create a unique index so no two users can register with the same email address.

- lowercase: true: Automatically converts the text to all lowercase letters before saving (e.g., "John@Email.com" becomes "john@email.com").


```user schema
    const mongoose = require('mongoose');

    const UserSchema = new mongoose.Schema({
        username: {type: String, required: true, trim: true},
        email: {type: String, required: true, unique: true, lowercase: true},
        password: {type: String, required: true},
        confirmPassword: {type:String, required: true},
    },{timestamps: true})

    module.exports = mongoose.model("User",UserSchema);
```
___

# Insert Data from Javascript in mongoDB
___

## CRUD Operations (Mongoose Model Methods)

## 1. Create (Insert Data)
### Insert One
- `new Model({...})` creates a document in memory, and `.save()` persists it to MongoDB.
```javascript
const user1 = new User({
    username: "Bikas",
    email: "b.kgupta83560@gmail.com",
    password: "B.kgupta83@#",
    confirmPassword: "B.kgupta83@#",
});
await user1.save();
```

### Insert Many (`insertMany`)
- Inserts an array of multiple documents into the collection in a single database call.
```javascript
const employees = await Employees.insertMany([
  { employeeName: "abc@gmail.com", department: "Engineering", salary: 60000, role: "Software Engineer" },
  { employeeName: "def@gmail.com", department: "Marketing", salary: 20000, role: "Intern" },
  { employeeName: "ijk@gmail.com", department: "R&D", salary: 32000, role: "Search Team" },
  { employeeName: "lmn@gmail.com", department: "Engineering", salary: 90000, role: "Software Development" },
]);
```

## 2. Read (Find Data)
### Find by ID (`findById`)
- Searches the collection for a single document matching the given `_id`. Returns the document object if found, or `null` if no match exists.
```javascript
const found = await Employees.findById(id);
if (!found) {
    console.log("No Employee found");
}
```

## 3. Update Data
### Update One (`updateOne`)
- Finds the first document matching the filter (`{ _id: id }`) and updates the specified fields (`{ employeeName: name }`).
- Returns a result object with `matchedCount` (how many documents matched the filter) and `modifiedCount` (how many were actually changed), rather than the document itself.
```javascript
const update = await Employees.updateOne(
    { _id: id },
    { employeeName: name }
);

if (update.matchedCount === 0) {
    console.log("No employee found with that ID");
}
```

## 4. Delete Data
### Delete One (`deleteOne`)
- Deletes the first document that matches the given filter condition.
- Returns `{ acknowledged: true, deletedCount: 1 }` if a document was deleted (or `deletedCount: 0` if nothing matched).
```javascript
const deleted = await Employees.deleteOne({ employeeName: 'bikas' });
if (deleted.deletedCount === 0) {
    console.log("No matching employee found to delete");
}
```

### Delete Many (`deleteMany`)
- Deletes all documents matching the filter. Passing an empty object `{}` removes every document in the collection.
```javascript
const deleted = await Employees.deleteMany({});
```
