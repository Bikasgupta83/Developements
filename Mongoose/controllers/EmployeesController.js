const Employees = require('../models/Employee');

const createEmployee = async () => {
  try {
    const employees = await Employees.insertMany([
      { employeeName: "abc@gmail.com", department: "Engineering", salary: 60000, role: "Software Engineer" },
      { employeeName: "def@gmail.com", department: "Marketing", salary: 20000, role: "Intern" },
      { employeeName: "ijk@gmail.com", department: "R&D", salary: 32000, role: "Search Team" },
      { employeeName: "lmn@gmail.com", department: "Engineering", salary: 90000, role: "Software Development" },
    ]);

    console.log("New employee data:", employees);
  } catch (error) {
    console.log("Error:", error);
  }
};


const deleteCollection = async(req,res)=>{
    try {
        const deleted = await Employees.deleteMany({});
        
        console.log(deleted)
    } catch (error) {
        console.log("Error : ", error);
    }
}


const empFinder = async (id) => {
    try {
        const found = await Employees.findById(id);
        
        if (!found) {
            console.log("No Employee found");
            return;
        }

        console.log("Found:", found);
    } catch (error) {
        console.log("Error:", error.message);
    }
};


const handlerUpdate = async (id, name) => {
    try {
        const update = await Employees.updateOne(
            { _id: id },
            { employeeName: name }
        );

        if (update.matchedCount === 0) {
            console.log("No employee found with that ID");
            return;
        }

        console.log("Updated successfully:", update);
    } catch (error) {
        console.log("Error:", error.message);
    }
};


const handlerDeleteOne = async () =>{
    try {
        let deleted = await Employees.deleteOne({employeeName: 'bikas'})
        
        if(!deleted.acknowledged){
            console.log('Failed to deleted')
        }

        console.log('Deleted Successfully!')
    } catch (error) {
        console.log('Error', error);
    }
}

module.exports = {
    createEmployee,
    deleteCollection,
    empFinder,
    handlerUpdate,
    handlerDeleteOne
}