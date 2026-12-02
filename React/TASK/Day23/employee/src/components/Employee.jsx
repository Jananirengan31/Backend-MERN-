
import React, { useState, useMemo } from "react";

const Employee = () => {

    const employees = [
        { id: 1, name: "Arun", department: "IT", salary: 45000 },
        { id: 2, name: "Priya", department: "HR", salary: 35000 },
        { id: 3, name: "Karthik", department: "IT", salary: 55000 },
        { id: 4, name: "Divya", department: "Finance", salary: 40000 },
        { id: 5, name: "Rahul", department: "HR", salary: 30000 },
        { id: 6, name: "Sneha", department: "IT", salary: 60000 },
        { id: 7, name: "Vijay", department: "Finance", salary: 50000 },
        { id: 8, name: "Meena", department: "HR", salary: 38000 },
        { id: 9, name: "Ajay", department: "IT", salary: 42000 },
        { id: 10, name: "Anitha", department: "Finance", salary: 48000 }
    ];

    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("true");
    const [sort, setSort] = useState("");
    const [theme, setTheme] = useState(false);

    const computedvalue = useMemo(() => {

        let copy = [...employees];

        copy = copy.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()));

        if (department !== "true") {
            copy = copy.filter((e) =>e.department === department);
        }

        if (sort === "low") { 
            copy.sort((a, b) => a.salary - b.salary);

        }

        if (sort === "high") { 
            copy.sort((a, b) => b.salary - a.salary);

        }

        return copy;

    }, [search, department, sort]);

    const totalSalary = computedvalue.reduce((total, e) => total + e.salary, 0 );

    return (
    );
    return (
    <div>
        <h2>Employee Management</h2>

        <button onClick={() => setTheme(!theme)}>Change Theme</button>

        <br /><br />

        <input type="text" placeholder="Search by name" value={search} onChange={(e) => setSearch(e.target.value)} />

        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option value="All">All Departments</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort Salary</option>
            <option value="low">Low to High</option>
            <option value="high">High to Low</option>
        </select>

        <h3>Total Employees: {filteredEmployees.length}</h3>
        <h3>Total Salary: ₹{totalSalary}</h3>

        {filteredEmployees.map((e) => (
            <div key={e.id}>
                <h3>{e.name}</h3>
                <p>Department: {e.department}</p>
                <p>Salary: ₹{e.salary}</p>
                <hr />
            </div>
        ))}
    </div>
);
};

export default Employee;
