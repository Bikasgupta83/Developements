require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');
const { deleteCollection, createEmployee, empFinder, handlerUpdate, handlerDeleteOne } = require('./controllers/EmployeesController');

dns.setServers(['8.8.8.8', '8.8.4.4']);

async function main() {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database Connected Successfully!");

    // await deleteCollection();

    // await createEmployee();

    // await empFinder('6b10640a3582509e433aa816');  

    // await handlerUpdate('6b10640a3582509e433aa816',"bikas")
    
    // await empFinder('6b10640a3582509e433aa816');  

    // await handlerDeleteOne();

    await mongoose.disconnect();
}

main().catch((error) => {
    console.log("Connection Error:", error);
});
