require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const employeeRoutes = require('./Route/employeeRoute');
const { default: mongoose } = require('mongoose');
const dns = require('dns');
const cors = require('cors');


dns.setServers(['8.8.8.8'],['8.8.4.4']);

main().then((res)=> console.log("connected Successfully")).catch((err)=> console.log(err));

async function main(){
    await mongoose.connect(process.env.MONGODB_URI);
}

app.use(cors());
app.use(express.json());

app.use('/', employeeRoutes);

app.listen(PORT, () => {
    console.log("App is listening at port", PORT);
});
