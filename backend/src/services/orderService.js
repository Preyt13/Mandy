import Order from "../models/order.js";
import Cart from "../models/cart.js";
import Product from "../models/product.js";

export const createOrder = async (userId) => {
    const cart = await Cart.findOne({user:userId}).populate("items.product");

    if(!cart || cart.items.length === 0) {
        throw new Error("Cart is empty");
    } 

    let totalAmount = 0;

    for(const item of cart.items) {
        const product = await Product.findById(item.product._id);

        if(!product) {
            throw new Error("Product not found !!!");
        }

        if(item.quantity > product.stock) {
            throw new Error(
                `Insufficient stock for ${product.name}`
            );
        }
    }

    for(const item of cart.items) {
        const product = await Product.findById(item.product._id);
        
        product.stock -= item.quantity;
        await product.save();

        totalAmount += product.price * item.quantity;
    }

    const order = await Order.create({
        user: userId,
        items: cart.items.map((item) => ({
            product: item.product._id,
            quantity: item.quantity
        })),
        totalAmount
    });

    cart.items = [];
    await cart.save();

    return order;
};