import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config()

const app = express()


const PORT = express.env.PORT ||3000 

app.listen(PORT,()=>{

    console.log(`Server is Running on https://localhost:${PORT}`);
    
})

app.get("/api/users", (req,res)=>{

    console.log(req)
})