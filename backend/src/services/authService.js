import user from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const generateToken = (userId) => {
    return jwt.sign({id: userId},process.env.JWT_SECRET, {
        expiresIn : "7d"
    });
};

export const registerUser = async (data) => {
    const {name,email,password} = data;

    const existingUser = await User.findOne({email});
    if(existingUser) {
        throw new Error("User already exists !!");
    }

    const hashedPassword = await bcrypt.hash(password , 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });

    return {
        _id : user._id,
        name : user.name,
        email : user.email,
        token : generateToken(user._id)
    };
};

export const loginUser = async (data) => {
    const { email , password } = data;

    const user = await User.findOne({email});

    if(!user){
        throw new Error("Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password , user.password);
    if(!isMatch) {
        throw new Error("Invalid credentials");
    }

    return {
        _id : user._id,
        name : user.name,
        email : user.email,
        token : generateToken(user._id)
    };
};