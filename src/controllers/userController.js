const bcrypt = require("bcryptjs");

const User = require("../models/User");

const registerUser = async ( req, res ) => {
    try {
    const { name, email, passward } = req.body;
    
    const existingUser = await User.findOne({ email });
     
    if(existingUser){
        return res.status(400).json({
            message: "User already exist"
        });
    }

    const hashedPassword = await bcrypt.hash(passward, 10);

    const user = await User.create({
        name,
        email,
        passward: hashedPassword
    });

    res.status(201).json({
        message: "User registerd Successfully",
        user
    });
}
catch(error){
    res.status(500).json({
        message: error.message
    });
 }
};

module.exports = {
    registerUser
};


