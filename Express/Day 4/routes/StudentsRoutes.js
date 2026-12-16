import express from "express"
import studentControllers from "./studentControllers.js";

const students = express.Router()

students.post("/api",studentControllers)


export default students;