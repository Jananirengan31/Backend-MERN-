import express from "express";
import createProduct from "../controllers/productController.js";

const productRoutes = express.Router();

productRoutes.post("/products", createProduct);

export default productRoutes;