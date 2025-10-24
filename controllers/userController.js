const User = require('../models/User');
const bcrypt = require('bcryptjs');

const userRegister = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const userEmail = await User.findOne({ email });
        if (userEmail) {
            return res.status(400).json({ message: "Email already taken" });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            email,
            password: hashPassword
        });

        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// login
const userLogin = async(req,res)=>{
    const {email,password} = req.body;

    try {
        const user = await User.findOne({email});
        if(!user || !(await bcrypt.compare(password, user.password))){
            return res.status(401).json({error: "Invalid username or password"})
        }
        res.status(200).json({success: "Login successful"})
        console.log(email);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
}

module.exports = { userRegister,userLogin };
