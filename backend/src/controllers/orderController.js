import {createOrder} from "../services/orderService.js";
import Order from "../models/order.js";

export const placeOrder = async(req,res) => {
    try {
        const order = await createOrder(req.user._id);
        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({message:error.message});
    }
};

export const getMyOrders = async(req,res) => {
    const orders = await Order.find({user:req.user._id})
        .populate("items.product" , "name price");

        res.json(orders);
};