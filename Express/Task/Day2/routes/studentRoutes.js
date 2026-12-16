
import express from "express"

const students = express.Router()

let studentList = [
    { id: 1, name: "Arun", age: 21, course: "CSE" },
    { id: 2, name: "Priya", age: 22, course: "IT" },
    { id: 3, name: "Rahul", age: 20, course: "ECE" }
]

// GET - Get all students
students.get("/", (req, res) => {

    res.status(200).json(studentList)

})

// POST - Add a new student
students.post("/", (req, res) => {

    const { name, age, course } = req.body

    const newStudent = {
        id: studentList.length > 0
            ? Math.max(...studentList.map(student => student.id)) + 1
            : 1,
        name,
        age,
        course
    }

    studentList.push(newStudent)

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    })

})

// GET - Get student by ID
students.get("/:id", (req, res) => {

    const id = Number(req.params.id)

    const student = studentList.find(student => student.id === id)

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    res.status(200).json(student)

})

// DELETE - Delete student by ID
students.delete("/:id", (req, res) => {

    const id = Number(req.params.id)

    const student = studentList.find(student => student.id === id)

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    studentList = studentList.filter(student => student.id !== id)

    res.status(200).json({
        message: "Student deleted successfully",
        student
    })

})

export default students
