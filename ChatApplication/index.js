require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dns = require('dns');
const authRoutes = require('./Rotues/authRoutes');
const userRoutes = require('./Rotues/userRoutes');
const chatRoutes = require('./Rotues/chatRoutes');

const app = express();
const PORT = process.env.PORT;

dns.setServers(['8.8.8.8', '8.8.4.4']);


app.use(cors());
app.use(express.json());

async function main() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database Connected")
  } catch (error) {
    console.log(error)
  }
}

main()


app.get('/',(req,res)=>{
    res.send("Root Path");
})
app.use('/api/auth', authRoutes)
app.use('/api', userRoutes)
app.use('/api',chatRoutes);


app.listen(PORT, () => {
  console.log("App listening at port", PORT);
});
