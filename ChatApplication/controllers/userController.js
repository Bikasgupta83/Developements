const User = require("../models/userSchema")

const getAllUser = async (req,res) =>{
    try {
        const allUser = await User.find({}).select("_id username");

        if(allUser.length==0){
            return res.status(404).json({
                success:false,
                message:"No user exist"
            })
        }
        
        return res.status(200).json({
            success:true,
            message: "All users",
            data: allUser
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message: "Failed to fetch user please try agin"
        })
    }
}

const getSpecificUser = async (req,res) =>{
    try {
        const {id} = req.params;

        const found = await User.findById(id).select("_id username");

        if(!found){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "User found",
            data: found
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Please try again later"
        })
    }
}


const searchUserbyUsername = async(req,res)=>{
    try {
        const {username} = req.query;

        const found = await User.findOne({username:username}).select("_id username");

        if(!found){
            return res.status(404).json({
                success:false,
                message:"User not found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"User found",
            data: found
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Failed to Search"
        })
    }
}


module.exports = {
    getAllUser,
    getSpecificUser,
    searchUserbyUsername,
}