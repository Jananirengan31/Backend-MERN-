import Employee from "../models/employeeModel.js";

const createEmployee = async (req, res) => {

    try {

        const employee = new Employee(req.body);

        await employee.save();

        res.status(201).json({
            message: "Employee Created Successfully",
            data: employee
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export default createEmployee;
