
import { useState, useEffect } from "react";

const Student = () => {

    const [students, setStudents] = useState(
        JSON.parse(localStorage.getItem("students")) || []
    );

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [course, setCourse] = useState("");

    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");

    // Save data in LocalStorage
    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(students));
    }, [students]);

    // Add and Update Student
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !email || !age || !course) {
            alert("Please fill all fields");
            return;
        }

        if (editId !== null) {
            setStudents(students.map((student) =>
                student.id === editId
                    ? { ...student, name, email, age, course }
                    : student
            ));

            setEditId(null);
        } 
        else {
            const newStudent = {
                id: Date.now(),
                name,
                email,
                age,
                course
            };

            setStudents([...students, newStudent]);
        }

        setName("");
        setEmail("");
        setAge("");
        setCourse("");
    };

    // Edit Student
    const handleEdit = (student) => {
        setName(student.name);
        setEmail(student.email);
        setAge(student.age);
        setCourse(student.course);
        setEditId(student.id);
    };

    // Delete Student
    const handleDelete = (id) => {
        setStudents(students.filter((student) =>
            student.id !== id
        ));
    };

    // Search Student
    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-3xl font-bold text-center mb-8">
                Student Management
            </h1>

            {/* Student Form */}

            <form
                onSubmit={handleSubmit}
                className="flex gap-3 items-center mb-8"
            >

                <input
                    type="text"
                    placeholder="Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-3 rounded w-1/4 bg-white"
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-3 rounded w-1/4 bg-white"
                />

                <input
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="border p-3 rounded w-1/4 bg-white"
                />

                <input
                    type="text"
                    placeholder="Course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="border p-3 rounded w-1/4 bg-white"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-5 py-3 rounded"
                >
                    {editId !== null ? "Update" : "Add"}
                </button>

            </form>

            {/* Search */}

            <div className="flex justify-between items-center mb-5">

                <input
                    type="text"
                    placeholder="Search student..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border p-3 rounded bg-white"
                />

                <h2 className="font-bold text-lg">
                    Total Students: {students.length}
                </h2>

            </div>

            {/* Student Table */}

            <table className="w-full bg-white border-collapse">

                <thead>
                    <tr className="bg-blue-600 text-white">
                        <th className="p-3">ID</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Age</th>
                        <th className="p-3">Course</th>
                        <th className="p-3">Action</th>
                    </tr>
                </thead>

                <tbody>

                    {filteredStudents.map((student, index) => (

                        <tr key={student.id} className="text-center border-b">

                            <td className="p-3">{index + 1}</td>
                            <td className="p-3">{student.name}</td>
                            <td className="p-3">{student.email}</td>
                            <td className="p-3">{student.age}</td>
                            <td className="p-3">{student.course}</td>

                            <td className="p-3 flex justify-center gap-3">

                                <button
                                    onClick={() => handleEdit(student)}
                                    className="bg-green-500 text-white px-3 py-1 rounded"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(student.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                    {filteredStudents.length === 0 && (
                        <tr>
                            <td colSpan="6" className="p-5 text-center">
                                No students found
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
};

export default Student;
