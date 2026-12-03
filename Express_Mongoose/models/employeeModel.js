const mongoose = require("mongoose");
const { randomUUID } = require('crypto');

const employeeSchema = new mongoose.Schema({
    empId: { type: String, default: () => randomUUID() },
    empName: { type: String, required: true, trim: true, unique: true },
    salary: { type: Number, required: true },
}, { timestamps: true });


const Employee = mongoose.model('Employee', employeeSchema);
module.exports = Employee;
