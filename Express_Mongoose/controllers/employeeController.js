const Employee = require('../models/employeeModel');

const newEmployee = async (req, res) => {
    try {
        const newData = req.body;
        const newEmp = await Employee.create(newData);

        res.status(201).json({
            message: "Employee created successfully",
            data: newEmp
        });
    } catch (error) {
        console.log(error);
        res.status(400).json({
            message: "Error creating employee",
            error: error.message
        });
    }
};

const getAllEmployees = async (req, res) => {
    try {
        const employeesData = await Employee.find();

        if (employeesData.length === 0) {
            return res.status(404).json({
                message: "No employees found"
            });
        }

        const total_payroll = employeesData.reduce((sum, emp) => sum + (emp.salary || 0), 0);

        return res.status(200).json({
            message: "Found Employees",
            employees: employeesData.length,
            total_payroll: total_payroll,
            data: employeesData
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server error",
            error: error.message
        });
    }
};


const getSpecificEmployee = async (req,res) =>{
    try {
        let { id } = req.params;
        let getResponse = await Employee.findById(id);

        if(!getResponse){
            return res.status(404).json({
                message:"Employee not found",
            })
        }

        return res.status(200).json({
            message: "Employee Found",
            data: getResponse,
        })
    } catch (error) {
        return res.status(500).json({
            message:"Internal Server error",
            error: error,
        })
    }
}

const deleteEmployee = async (req, res) => {
    try {
        let { id } = req.params;
        let deleteResponse = await Employee.findByIdAndDelete(id);

        if (!deleteResponse) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        return res.status(200).json({
            message: "Deleted Successfully",
            data: deleteResponse,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error",
            error: error.message,
        });
    }
};

const deleteMany = async(req,res) =>{
    try {
        const { ids } = req.body;

        let deletResponse = await Employee.deleteMany({ _id:{$in: ids}})

        if(deletResponse.deletedCount === 0){
            return res.status(404).json({
                message:"Employee not found",
            })
        }

        return res.status(200).json({
            message: "Deleted Successfully",
            data: deletResponse,
        })
    } catch (error) {
        return res.status(500).json({
            message:"Internal Server Error",
            error: error,
        })
    }
}


const updateEmployee = async (req,res) =>{
    try {
        let {id} = req.params;
        let {empName,salary} = req.body;
        let updateResponse = await Employee.findByIdAndUpdate(id,{empName:empName,salary:salary},{new:true});

        if(!updateResponse){
            return res.status(404).json({
                message:"Employee not found",
            })
        }

        return res.status(200).json({
            message: "Updated successfully",
            data:updateResponse,
        })
    } catch (error) {
        return res.status(500).json({
            message:"Internal server error",
            error: error,
        })
    }
}

module.exports = { 
    newEmployee, 
    getAllEmployees, 
    getSpecificEmployee, 
    deleteEmployee, 
    deleteMany,
    updateEmployee,
};
