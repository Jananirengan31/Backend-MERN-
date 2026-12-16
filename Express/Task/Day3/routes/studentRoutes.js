
import express from "express"

import {
    getStudents,
    getStudentById,
    addStudent
} from "../controllers/studentControllers.js"

const router = express.Router()

// GET - All Students
router.get("/", getStudents)

// GET - Student By ID
router.get("/:id", getStudentById)

// POST - Add Student
router.post("/", addStudent)

export default router
