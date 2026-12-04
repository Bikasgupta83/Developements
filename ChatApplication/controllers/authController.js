const User = require("../models/userSchema");

const signup = async (req, res) => {
    try {
        const { username, password } = req.body;

        let found = await User.findOne({ username: username });

        if (found) {
            return res.status(409).json({
                success: false,
                message: "User already Exist"
            })
        }

        const createRes = await User.create({
            username: username,
            password: password
        })

        return res.status(201).json({
            success: true,
            message: "New users create succesfully",
            data: {
                _id: createRes._id,
                username: createRes.username
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to create new user",
            error: error.message
        });
    }
}

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }

        const found = await User.findOne({ username: username });

        if (!found) {
            return res.status(404).json({
                success: false,
                message: "User does not exist plz create new user"
            })
        }


        if (password !== found.password) {
            return res.status(400).json({
                success: false,
                message: "Entered username and password wrong",
            })
        }

        return res.status(200).json({
            success: true,
            message: "Logged in Successfully",
            data: {
                _id: found._id,
                username: found.username
            }
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to login",
            error: error.message
        });
    }
}

const authMe = async (req,res)=>{
    try {
        const payload = req.body;

        const found = await User.findOne({username:payload.username});

        if(!found){
            return res.status(404).json({
                success:false,
                message:"Please first logged in"
            })
        }

        return res.status(200).json({
            success:true,
            message: "User found"
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message: "Failed to fetch user auth"
        })
    }   
}

const updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }

        const found = await User.findById(id);

        if (!found) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const updateRes = await User.findByIdAndUpdate(
            id,
            {
                username,
                password
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updateRes) {
            return res.status(400).json({
                success: false,
                message: "Failed to update profile"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: updateRes
        });

    } catch (error) {
        console.error("Update Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update. Please try later."
        });
    }
};


module.exports = {
    signup,
    login,
    authMe,
    updateProfile,
}