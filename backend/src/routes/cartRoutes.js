import express from "express";

import {
    getCart,
    addItem,
    removeItem
} from "../controllers/cartController.js";

import {protect} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect,getCart);
router.post("/add",protect,addItem);
router.post("/remove",protect,removeItem);

export default router;