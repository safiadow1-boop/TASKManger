import { useEffect, useState } from "react";

const API = `${import.meta.env.VITE_API_URL || ""}/api/tasks`;
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API)
      .then((r) => {
        if (!r.ok) throw new Error("Server error");
        return r.json();
      })
      .then((data) => setTasks(Array.isArray(data) ? data : []))
      .catch(() => setError("Can't reach the server. Is it running, and is MongoDB connected?"));
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error("Server error");
      const task = await res.json();
      setTasks((prev) => [task, ...prev]);
      setTitle("");
      setError("");
    } catch {
      setError("Couldn't add the task. Check that the server and MongoDB are running.");
    }
  };

  const toggleTask = async (task) => {
    const res = await fetch(`${API}/${task._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: !task.done }),
    });
    const updated = await res.json();
    setTasks(tasks.map((t) => (t._id === updated._id ? updated : t)));
  };

  const deleteTask = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className="app">
      <h1>Tasks</h1>
      <p className="count">{remaining} left to do</p>

      <div className="add">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="What needs doing?"
        />
        <button type="button" onClick={addTask}>Add task</button>
      </div>

      {error && <p className="error">{error}</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task._id} className={task.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task)}
              />
              <span>{task.title}</span>
            </label>
            <button className="del" onClick={() => deleteTask(task._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {!tasks.length && !error && <p className="empty">No tasks yet. Add your first one above.</p>}
    </main>
  );
}
