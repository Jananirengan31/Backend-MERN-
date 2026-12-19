import Product from "../models/productModel.js";

const createProduct = async (req, res) => {

    try {

        const product = new Product(req.body);

        await product.save();

        res.status(201).json({
            message: "Product Added Successfully",
            data: product
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export default createProduct;