import User from "../Model/user.model.js";
import bcryptjs from "bcryptjs";

export const signup = async (req, res) => {
    try {
        const { Fullname, email, password } = req.body;

        const user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({
                message: "User already exists"
            });
        }
        const hashPassword= await bcryptjs.hash(password,10)

        const createUser = new User({
            Fullname,
            email,
            password:hashPassword,
        });

        await createUser.save();

        res.status(201).json({
            message: "User created successfully",
            user:{
                _id:createUser._id,
                fullname:createUser.Fullname,
                email:createUser.email,
            }
        });

    } catch (error) {
        console.log("error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Step 1: Find user
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        // Step 2: Check user exists
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Step 3: Compare password
        const isMatch = await bcryptjs.compare(
            password,
            user.password
        );

        // Step 4: Check password
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Step 5: Login successful
        return res.status(200).json({
            message: "Login successfully",
            user: {
                _id: user._id,
                Fullname: user.Fullname,
                email: user.email
            }
        });

    } catch (error) {
        console.log("Error:", error.message);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
