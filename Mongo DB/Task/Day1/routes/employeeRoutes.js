import express from "express";
import createEmployee from "../controllers/employeeController.js";

const employeeRoutes = express.Router();

employeeRoutes.post("/employees", createEmployee);

export default employeeRoutes;