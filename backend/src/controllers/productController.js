import {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
} from "../services/productService.js";

export const create = async (req,res) => {
    try {
        const product = await createProduct(req.body);
        res.status(201).json(product);
    } catch(error) {
        res.status(400).json({message: error.message});
    }
};

export const getAll = async (req,res) => {
    const products = await getAllProducts();
    res.json(products);
};

export const getOne = async (req,res) => {
    const product = await getProductById(req.params.id);

    if(!product) {
    return res.status(404).json({message: "Product not found !!"});
    }

    res.json(product);
};

export const update = async (req,res) => {
    try {
        const product = await updateProduct(req.params.id,req.body);
        res.json(product);
    } catch(error) {
        res.status(404).json({message: error.message});
    }
};

export const remove = async (req,res) => {
    try {
        const result = await deleteProduct(req.params.id);
        res.json(result);
    } catch(error) {
        res.status(404).json({message: error.message});
    }
};

