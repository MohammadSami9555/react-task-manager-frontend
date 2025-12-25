import { useState } from "react";
import { createTask } from "../api/tasks";
import { useNavigate } from "react-router-dom";

export default function TaskCreate() {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Enter task");

    await createTask({ title, completed: false });
    navigate("/tasks");
  };

  return (
    <div className="app-card">
      <h2>➕ Create Task</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter task name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />
        <button className="add-btn" type="submit">
          Add Task
        </button>
      </form>
    </div>
  );
}
