import { Routes, Route, Navigate } from "react-router-dom";
import TaskList from "./pages/TaskList";
import TaskDetail from "./pages/TaskDetail";
import TaskCreate from "./pages/TaskCreate";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/tasks" />} />
      <Route path="/tasks" element={<TaskList />} />
      <Route path="/tasks/:id" element={<TaskDetail />} />
      <Route path="/create" element={<TaskCreate />} />
    </Routes>
  );
}

export default App;
