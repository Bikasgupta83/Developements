const { default: mongoose } = require("mongoose");

const UserSchema = new mongoose.Schema({
    username:{type:String,required:true,trim:true,lowercase:true,unique:true},
    password:{type:String,required:true},
},{timestamps:true})

const User = mongoose.model('User',UserSchema);
module.exports = User