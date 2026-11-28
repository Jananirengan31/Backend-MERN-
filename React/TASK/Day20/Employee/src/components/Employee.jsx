
import { useState, useEffect, useRef } from "react";

const Employee = () => {
  const nameRef = useRef();
  const departmentRef = useRef();
  const salaryRef = useRef();

  const [employees, setEmployees] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const handleSubmit = () => {
    const employee = {
      name: nameRef.current.value,
      department: departmentRef.current.value,
      salary: Number(salaryRef.current.value)
    };

    if (!employee.name || !employee.department || !employee.salary) {
      alert("Please fill all fields");
      return;
    }

    if (editIndex === null) {
      setEmployees([...employees, employee]);
    } else {
      const updated = [...employees];
      updated[editIndex] = employee;
      setEmployees(updated);
      setEditIndex(null);
    }

    clearInputs();
  };

  const clearInputs = () => {
    nameRef.current.value = "";
    departmentRef.current.value = "";
    salaryRef.current.value = "";
    nameRef.current.focus();
  };

  const handleEdit = (index) => {
    const emp = employees[index];

    nameRef.current.value = emp.name;
    departmentRef.current.value = emp.department;
    salaryRef.current.value = emp.salary;

    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setEmployees(employees.filter((_, i) => i !== index));
  };

  const filteredEmployees = employees.filter(emp => emp.salary > 25000);

  const totalSalary = employees.reduce(
    (total, emp) => total + emp.salary, 0
  );

  return (
    <>
    <div>
      <h2>Employee Salary Management</h2>

      <input ref={nameRef} placeholder="Employee Name" />
      <input ref={departmentRef} placeholder="Department" />
      <input ref={salaryRef} type="number" placeholder="Salary" />

      <button onClick={handleSubmit}>
        {editIndex === null ? "Add Employee" : "Update Employee"}
      </button>

      <h3>Total Salary: ₹{totalSalary}</h3>

      <h3>Employees earning above ₹25,000</h3>

      {filteredEmployees.map(emp => {
        const index = employees.indexOf(emp);

        return (
          <div key={index}>
            <p>Name: {emp.name}</p>
            <p>Department: {emp.department}</p>
            <p>Salary: ₹{emp.salary}</p>

            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        );
      })}
    </div>
  </>
  );
};

export default Employee;
