
import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import studentRoutes from "./routes/studentRoutes.js"

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/students", studentRoutes)

// Server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
