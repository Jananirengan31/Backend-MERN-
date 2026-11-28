
import { useState, useEffect, useRef } from "react";

const StudentForm = () => {
  const nameRef = useRef();
  const emailRef = useRef();
  const ageRef = useRef();
  const courseRef = useRef();

  const [students, setStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(savedStudents);
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleSubmit = () => {
    const student = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      age: ageRef.current.value,
      course: courseRef.current.value
    };

    if (!student.name || !student.email || !student.age || !student.course) {
      alert("Please fill all fields");
      return;
    }

    if (editIndex === null) {
      setStudents([...students, student]);
    } else {
      const updatedStudents = [...students];
      updatedStudents[editIndex] = student;
      setStudents(updatedStudents);
      setEditIndex(null);
    }

    clearInputs();
  };

  const clearInputs = () => {
    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";
    courseRef.current.value = "";
    nameRef.current.focus();
  };

  const handleEdit = (index) => {
    const student = students[index];

    nameRef.current.value = student.name;
    emailRef.current.value = student.email;
    ageRef.current.value = student.age;
    courseRef.current.value = student.course;

    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  return (
    <>
    <div>
      <h2>Student Management System</h2>

      <input ref={nameRef} placeholder="Name" />
      <input ref={emailRef} placeholder="Email" />
      <input ref={ageRef} type="number" placeholder="Age" />
      <input ref={courseRef} placeholder="Course" />

      <button onClick={handleSubmit}>
        {editIndex === null ? "Add Student" : "Update Student"}
      </button>

      <h3>Total Students: {students.length}</h3>

      {students.map((student, index) => (
        <div key={index}>
          <p>Name: {student.name}</p>
          <p>Email: {student.email}</p>
          <p>Age: {student.age}</p>
          <p>Course: {student.course}</p>

          <button onClick={() => handleEdit(index)}>Edit</button>
          <button onClick={() => handleDelete(index)}>Delete</button>
        </div>
      ))}
    </div>
  
  </>);
};

export default StudentForm;
