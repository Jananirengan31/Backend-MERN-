import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config()

const app = express()

const.use(cors())
const.use(express.json())

const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log(`Server in runnuing on http://localhost:${PORT}`);
    
})