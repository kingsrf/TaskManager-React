import React, { useRef, useState } from "react";

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const nextId = useRef(1); // stable, unique incrementing id

  const addTask = (rawTitle) => {
    const trimmed = rawTitle.trim();
    if (!trimmed) return; // ignore empty/whitespace
    const newTask = {
      id: nextId.current++,
      title: trimmed,
      completed: false,
    };
    // immutable update using spread syntax
    setTasks((prev) => [...prev, newTask]);
    setTitle(""); // reset input
  };

  const toggleTaskCompletion = (id) => {
    // immutable update of an object inside an array
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const isAddDisabled = title.trim().length === 0;

  return (
    <div style={{ padding: "1rem", maxWidth: 520 }}>
      <h2>Task Manager</h2>

      <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
        <label htmlFor="task-title" style={{ display: "none" }}>
          Task Title
        </label>
        <input
          id="task-title"
          aria-label="Task Title"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={() => addTask(title)} disabled={isAddDisabled}>
          Add
        </button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.title}
            </span>{" "}
            <button onClick={() => toggleTaskCompletion(task.id)}>
              {task.completed ? "Undo" : "Complete"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
