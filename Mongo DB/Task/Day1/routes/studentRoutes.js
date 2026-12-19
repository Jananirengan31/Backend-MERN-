import express from "express";
import createStudent from "../controllers/studentController.js";

const studentRoutes = express.Router();

studentRoutes.post("/students", createStudent);

export default studentRoutes;