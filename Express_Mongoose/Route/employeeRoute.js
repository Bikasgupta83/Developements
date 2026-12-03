const express = require('express');
const { newEmployee, getAllEmployees, deleteEmployee, getSpecificEmployee, updateEmployee, deleteMany } = require('../controllers/employeeController');
const router = express.Router();

router.post('/new-employee',newEmployee);
router.get('/get-all', getAllEmployees);
router.get('/get-specific-emp/:id', getSpecificEmployee);
router.delete('/delete/employee/:id', deleteEmployee);
router.delete('/delete-many', deleteMany)
router.put('/update-employee/:id',updateEmployee);

module.exports = router;