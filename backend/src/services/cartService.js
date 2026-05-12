import Cart from "../models/cart.js";
import { getProductById } from "./productService.js";
import mongoose from "mongoose";

export const getCartByUser = async (userId) => {
    let cart = await Cart.findOne({user: userId}).populate("items.product");

    if(!cart) {
        cart = await Cart.create({user:userId , items:[]});
    }
    return cart;
};

export const addToCart = async(userId,productId,quantity) => {

    const product = await getProductById(productId);
    if (!product) {
        throw new Error("Product not found");
    }

    let cart = await Cart.findOne({user:userId});

    if(!cart) {
        cart = await Cart.create({user:userId , items: []});
    }

    const productIdStr = new mongoose.Types.ObjectId(productId).toString();
    const qty = quantity || 1;

    const itemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productIdStr
    );

    if (itemIndex > -1) {
    const newQty = cart.items[itemIndex].quantity + qty;

    if (newQty > product.stock) {
        throw new Error(`Only ${product.stock} items in stock`);
    }

    cart.items[itemIndex].quantity = newQty;
    } else {
        if (qty > product.stock) {
        throw new Error(`Only ${product.stock} items in stock`);
    }
    cart.items.push({product:productId,quantity:qty});
    
    }
    await cart.save();
    return await cart.populate("items.product");
};

export const removeFromCart = async (userId,productId) => {
    const cart = await Cart.findOne({user:userId});

    if(!cart) throw new Error("Cart not found !!!");

    cart.items = cart.items.filter(
        (item) => item.product.toString() !== productIdStr
    );
    await cart.save();

    return await cart.populate("items.product")
}