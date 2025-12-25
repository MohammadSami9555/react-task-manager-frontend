import { useEffect, useState } from "react";
import { getTasks, deleteTask, updateTask } from "../api/tasks";
import { useNavigate } from "react-router-dom";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  const handleDelete = async (id) => {
    const oldTasks = [...tasks];
    setTasks(tasks.filter((t) => t.id !== id));

    try {
      await deleteTask(id);
    } catch {
      setTasks(oldTasks);
      alert("Delete failed");
    }
  };

  const toggleCompleted = async (task) => {
    const updated = { ...task, completed: !task.completed };

    // Optimistic UI
    setTasks(
      tasks.map((t) => (t.id === task.id ? updated : t))
    );

    try {
      await updateTask(task.id, { completed: updated.completed });
    } catch {
      // rollback if API fails
      setTasks(tasks);
      alert("Update failed");
    }
  };

  return (
  <div className="app-card">
    <h2>📝 Task Manager</h2>

    <button className="add-btn" onClick={() => navigate("/create")}>
      ➕ Add Task
    </button>

    {tasks.map((task) => (
      <div className="task-item" key={task.id}>
        <label style={{ display: "flex", alignItems: "center" }}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleCompleted(task)}
          />
          <span className={task.completed ? "completed" : ""}>
            {task.title}
          </span>
        </label>

        <button
          className="delete-btn"
          onClick={() => handleDelete(task.id)}
        >
          ✖
        </button>
      </div>
    ))}
  </div>
);
}
