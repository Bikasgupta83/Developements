const User = require('../models/User');

const createUser = async (req,res) => {
    try {
        const user1 = new User({
            username: "Bikas",
            email: "b.kgupta83560@gmail.com",
            password: "B.kgupta83@#",
            confirmPassword: "B.kgupta83@#",
        })

        console.log(user1)
    } catch (error) {
        console.log("Error",error);
    }
}

module.exports = {createUser}