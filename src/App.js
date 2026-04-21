import React, { useState } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0d0d0d;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Sans', sans-serif;
    padding: 24px;
  }

  .app {
    width: 100%;
    max-width: 520px;
  }

  .header {
    margin-bottom: 36px;
  }

  .header h1 {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 3rem;
    color: #f5f0e8;
    line-height: 1;
    letter-spacing: -2px;
  }

  .header h1 span {
    color: #e8ff47;
  }

  .header p {
    margin-top: 8px;
    color: #666;
    font-size: 0.9rem;
    font-weight: 300;
  }

  .input-row {
    display: flex;
    gap: 10px;
    margin-bottom: 28px;
  }

  .input-row input {
    flex: 1;
    background: #1a1a1a;
    border: 1.5px solid #2a2a2a;
    border-radius: 12px;
    padding: 14px 18px;
    color: #f5f0e8;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.95rem;
    outline: none;
    transition: border-color 0.2s;
  }

  .input-row input::placeholder { color: #444; }
  .input-row input:focus { border-color: #e8ff47; }

  .input-row button {
    background: #e8ff47;
    color: #0d0d0d;
    border: none;
    border-radius: 12px;
    padding: 14px 20px;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 1.3rem;
    cursor: pointer;
    transition: transform 0.15s, background 0.2s;
  }

  .input-row button:hover { transform: scale(1.08); background: #fff000; }
  .input-row button:active { transform: scale(0.97); }

  .filters {
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
  }

  .filters button {
    background: transparent;
    border: 1.5px solid #2a2a2a;
    border-radius: 8px;
    padding: 6px 16px;
    color: #555;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    cursor: pointer;
    transition: all 0.18s;
  }

  .filters button.active {
    border-color: #e8ff47;
    color: #e8ff47;
    background: rgba(232,255,71,0.07);
  }

  .task-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .task {
    background: #1a1a1a;
    border: 1.5px solid #222;
    border-radius: 14px;
    padding: 16px 18px;
    display: flex;
    align-items: center;
    gap: 14px;
    animation: slideIn 0.22s ease;
    transition: border-color 0.2s, opacity 0.2s;
  }

  .task.done {
    opacity: 0.45;
    border-color: #1e1e1e;
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .check-btn {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    border: 2px solid #333;
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.18s;
    color: transparent;
    font-size: 14px;
  }

  .check-btn:hover { border-color: #e8ff47; }

  .task.done .check-btn {
    background: #e8ff47;
    border-color: #e8ff47;
    color: #0d0d0d;
  }

  .task-text {
    flex: 1;
    color: #f5f0e8;
    font-size: 0.95rem;
    transition: color 0.2s;
  }

  .task.done .task-text {
    text-decoration: line-through;
    color: #444;
  }

  .del-btn {
    background: transparent;
    border: none;
    color: #333;
    font-size: 1.1rem;
    cursor: pointer;
    padding: 4px 6px;
    border-radius: 6px;
    transition: color 0.18s, background 0.18s;
    line-height: 1;
  }

  .del-btn:hover { color: #ff4f4f; background: rgba(255,79,79,0.1); }

  .empty {
    text-align: center;
    color: #333;
    font-size: 0.9rem;
    padding: 40px 0;
    font-style: italic;
  }

  .footer {
    margin-top: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.8rem;
    color: #333;
  }

  .clear-btn {
    background: transparent;
    border: none;
    color: #444;
    font-size: 0.8rem;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    transition: color 0.18s;
  }

  .clear-btn:hover { color: #ff4f4f; }
`;

export default function TodoApp() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React.js basics", done: true },
    { id: 2, text: "Build this To-Do app", done: false },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks([...tasks, { id: Date.now(), text: trimmed, done: false }]);
    setInput("");
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const clearDone = () => setTasks(tasks.filter((t) => !t.done));

  const filtered = tasks.filter((t) =>
    filter === "active" ? !t.done : filter === "done" ? t.done : true
  );

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <>
      <style>{style}</style>
      <div className="app">
        <div className="header">
          <h1>TO<span>-DO</span></h1>
          <p>{tasks.length - doneCount} task{tasks.length - doneCount !== 1 ? "s" : ""} remaining</p>
        </div>

        <div className="input-row">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a new task..."
          />
          <button onClick={addTask}>+</button>
        </div>

        <div className="filters">
          {["all", "active", "done"].map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="task-list">
          {filtered.length === 0 ? (
            <p className="empty">No tasks here.</p>
          ) : (
            filtered.map((task) => (
              <div key={task.id} className={`task${task.done ? " done" : ""}`}>
                <button className="check-btn" onClick={() => toggleTask(task.id)}>
                  {task.done ? "✓" : ""}
                </button>
                <span className="task-text">{task.text}</span>
                <button className="del-btn" onClick={() => deleteTask(task.id)}>✕</button>
              </div>
            ))
          )}
        </div>

        <div className="footer">
          <span>{doneCount} of {tasks.length} done</span>
          {doneCount > 0 && (
            <button className="clear-btn" onClick={clearDone}>
              Clear completed
            </button>
          )}
        </div>
      </div>
    </>
  );
}