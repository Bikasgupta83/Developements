# Mongoose
- A library that create a connection between MongoDB & Node.js javascript runtime environment.
- It is an ODM (Object Data Modeling) library.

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
