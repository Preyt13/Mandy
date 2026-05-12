import Product from "../models/product.js";

export const createProduct = async (data) => {
    const product = await Product.create(data);
    return product;
};

export const getAllProducts = async() => {
    return await Product.find();
};

export const getProductById = async (id) => {
    return await Product.findById(id);
};

export const updateProduct = async (id,data) => {
    const product = await Product.findByIdAndUpdate(id,data, {
        new : true
    });

    if(!product) throw new Error("Product not found !!");
    return product;
};

export const deleteProduct = async (id) => {
    const product = await Product.findByIdAndDelete(id);

    if(!product) throw new Error("Product not found !!!");
    return {message: "Product deleted"};
};
