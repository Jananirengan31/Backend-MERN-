import Student from "../models/studentModel.js";

const createStudent = async (req, res) => {

    try {

        const student = new Student(req.body);

        await student.save();

        res.status(201).json({
            message: "Student Created Successfully",
            data: student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export default createStudent;