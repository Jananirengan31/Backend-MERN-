import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

    productName: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    stock: {
        type: Number,
        required: true
    },

    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    }

});

const Product = mongoose.model("Product", productSchema);

export default Product;