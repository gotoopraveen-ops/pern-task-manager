import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Tasks({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      const data = await api.getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const task = await api.createTask(newTitle.trim());
      setTasks([task, ...tasks]);
      setNewTitle("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleDone(task) {
    const updated = await api.updateTask(task.id, { is_done: !task.is_done });
    setTasks(tasks.map((t) => (t.id === task.id ? updated : t)));
  }

  async function removeTask(id) {
    await api.deleteTask(id);
    setTasks(tasks.filter((t) => t.id !== id));
  }

  return (
    <div className="tasks-page">
      <header>
        <h1>My Tasks</h1>
        <button onClick={onLogout} className="logout-btn">Log out</button>
      </header>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleAdd} className="add-task-form">
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.is_done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={task.is_done}
                onChange={() => toggleDone(task)}
              />
              {task.title}
            </label>
            <button onClick={() => removeTask(task.id)} className="delete-btn">✕</button>
          </li>
        ))}
        {tasks.length === 0 && <p className="empty-state">No tasks yet — add one above.</p>}
      </ul>
    </div>
  );
}
