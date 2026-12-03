const mongoose = require('mongoose');
const { randomUUID } = require('crypto');

const EmployeeSchema = new mongoose.Schema({
    empid: {type: 'UUID', default: () => randomUUID()},
    employeeName: {type:String,required:true,unique:true},
    department: {type:String, required:true},
    salary:{type:Number,required:true},
    role:{type:String,required:true},
},{timestamps:true})

module.exports = mongoose.model("Employees",EmployeeSchema);