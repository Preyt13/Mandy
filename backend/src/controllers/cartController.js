import {
    getCartByUser,
    addToCart,
    removeFromCart
} from "../services/cartService.js";

export const getCart = async (req,res) => {
    const cart = await getCartByUser(req.user._id);
    res.json(cart);
};

export const addItem = async(req,res) => { 
    try {
        const {productId,quantity} = req.body;

        const cart = await addToCart(
            req.user._id,
            productId,
            quantity || 1
        );

        res.json(cart);
    } catch(error) {
        res.status(400).json({message: error.message});
    }
};

export const removeItem = async (req,res) => {
    try {
        const {productId} = req.body;
        const cart = await removeFromCart(req.user._id,productId);
        res.json(cart);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
};