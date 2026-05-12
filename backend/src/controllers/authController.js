import { registerUser , loginUser } from "../services/authService.js";

export const register = async (req , res ) => {
    try{
        const user = await registerUser(req.body);
        res.status(201).json(user);
    }
    catch(error) {
        res.status(400).json({message: error.message});
    }
};

export const login = async (req,res) => {
    try {
        const user = await loginUser(req.body);
        res.json(user);
    }
    catch(error) {
        res.status(401).json({message: error.message});
    }
};