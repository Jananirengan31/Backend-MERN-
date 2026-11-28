
import { useState, useEffect, useRef } from "react";

const Todo = () => {
  const taskRef = useRef();

  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = () => {
    const value = taskRef.current.value.trim();

    if (!value) {
      alert("Enter a task");
      return;
    }

    if (editId === null) {
      setTasks([...tasks, {
        id: Date.now(),
        name: value,
        completed: false
      }]);
    } else {
      setTasks(tasks.map(task =>
        task.id === editId ? { ...task, name: value } : task
      ));

      setEditId(null);
    }

    taskRef.current.value = "";
    taskRef.current.focus();
  };

  const handleEdit = (task) => {
    taskRef.current.value = task.name;
    setEditId(task.id);
    taskRef.current.focus();
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const completed = tasks.filter(task => task.completed).length;
  const pending = tasks.length - completed;

  return (
    <>
    <div>
      <h2>Todo List</h2>

      <input ref={taskRef} placeholder="Enter task" />

      <button onClick={handleSubmit}>
        {editId === null ? "Add Task" : "Update Task"}
      </button>

      <h3>Total Tasks: {tasks.length}</h3>
      <h3>Completed: {completed}</h3>
      <h3>Pending: {pending}</h3>

      {tasks.map(task => (
        <div key={task.id}>
          <p>
            {task.name} - {task.completed ? "Completed" : "Pending"}
          </p>

          <button onClick={() => toggleStatus(task.id)}>
            {task.completed ? "Mark Pending" : "Mark Completed"}
          </button>

          <button onClick={() => handleEdit(task)}>Edit</button>
          <button onClick={() => handleDelete(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  </>
  );
};

export default Todo;
