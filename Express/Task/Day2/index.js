
import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import students from "./studentRoutes.js"
import products from "./productRoutes.js"

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/students", students)
app.use("/products", products)

// Server
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
