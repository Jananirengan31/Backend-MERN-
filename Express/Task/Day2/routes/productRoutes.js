
import express from "express"

const products = express.Router()

let productList = [
    { id: 1, name: "iPhone 15", category: "mobile", price: 60000 },
    { id: 2, name: "Samsung S24", category: "mobile", price: 55000 },
    { id: 3, name: "HP Laptop", category: "laptop", price: 50000 },
    { id: 4, name: "Dell Laptop", category: "laptop", price: 45000 }
]

// GET - Get all products
// GET - Get products by category using req.query
products.get("/", (req, res) => {

    const category = req.query.category

    if (category) {

        const filteredProducts = productList.filter(
            product => product.category.toLowerCase() === category.toLowerCase()
        )

        return res.status(200).json(filteredProducts)

    }

    res.status(200).json(productList)

})

// GET - Get product by ID using req.params
products.get("/:id", (req, res) => {

    const id = Number(req.params.id)

    const product = productList.find(product => product.id === id)

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        })
    }

    res.status(200).json(product)

})

// POST - Add a new product using req.body
products.post("/", (req, res) => {

    const { name, category, price } = req.body

    const newProduct = {
        id: productList.length > 0
            ? Math.max(...productList.map(product => product.id)) + 1
            : 1,
        name,
        category,
        price
    }

    productList.push(newProduct)

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    })

})

export default products
