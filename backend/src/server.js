import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import {protect} from "./middleware/authMiddleware.js";
import {adminOnly} from "./middleware/authMiddleware.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoute.js";


dotenv.config();
connectDB();

const app = express();

//Middleware
app.use(cors());
app.use(express.json());

//Test route
app.get("/" , (req,res)=>{
    res.send("API is up and running !!!");
});

//Port
const PORT = process.env.PORT || 5000;

//Auth
app.use("/api/auth" , authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart" , cartRoutes);
app.use("/api/orders" , orderRoutes);

//Temp protection test
app.get("/api/test/protected", protect, (req, res) => {
  res.json({
    message: "Access granted",
    user: req.user
  });
});

app.get("/api/test/admin", protect, adminOnly, (req, res) => {
  res.json({ message: "Admin access granted" });
});


app.listen(PORT, ()=> {
    console.log(`Server running on Port ${PORT}`);
});