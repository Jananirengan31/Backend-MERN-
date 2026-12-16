
let students = [
    { id: 1, name: "Arun", course: "CSE" },
    { id: 2, name: "Priya", course: "IT" },
    { id: 3, name: "Rahul", course: "ECE" }
]

// GET - All Students
const getStudents = (req, res) => {

    res.json(students)

}

// GET - Student By ID
const getStudentById = (req, res) => {

    const id = Number(req.params.id)

    const student = students.find(student => student.id === id)

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    res.json(student)

}

// POST - Add Student
const addStudent = (req, res) => {

    const { name, age, course } = req.body

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(student => student.id)) + 1
            : 1,
        name,
        age,
        course
    }

    students.push(newStudent)

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    })

}

export { getStudents, getStudentById, addStudent }
