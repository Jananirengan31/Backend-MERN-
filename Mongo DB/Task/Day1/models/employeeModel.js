import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    department: {
        type: String,
        required: true
    },

    salary: {
        type: Number,
        required: true
    },

    skills: {
        type: [String],
        required: true
    },

    employmentStatus: {
        type: String,
        enum: ["Active", "Inactive", "Resigned"],
        default: "Active"
    }

});

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;
