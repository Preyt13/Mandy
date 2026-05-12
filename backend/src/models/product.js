import mongoose from "mongoose";

const productSchema = new mongoose.Schema( 
    {
        name : {
            type : String,
            required : true,
            trim : true
        },
        description: {
            type: String,
            required : true
        },
        price: {
            type: Number,
            required: true
        },
        category: {
            type: String,
            enum : ["fruit","vegetable","spices","animal products" , "spread" , "beverages" , "oil" , "grains" , "personal care"],
            required : true
        },
        stock: {
            type: Number,
            required: true,
            default: 0
        },
        imageUrl: {
            type: String
        }
    },
    {timestamps : true}
);

const Product = mongoose.model("Product", productSchema);

export default Product;