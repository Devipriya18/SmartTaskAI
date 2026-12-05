
import { useState, useEffect } from "react";
import "./App.css";

import {
  getTasks,
  addTask as createTask,
  updateTask,
  deleteTask as removeTask,
  analyzeTask as analyzeWithAI,
} from "./api";

function App() {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [tasks, setTasks] = useState([]);
  const [aiResult, setAiResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load tasks from backend
  const loadTasks = async () => {
    try {
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Add task
  const handleAddTask = async () => {
    if (!task.trim()) {
      alert("Please enter a task!");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await createTask({
        title: task.trim(),
        description: "",
        priority: priority,
        status: "pending",
      });

      setTask("");
      await loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Analyze task using Gemini AI
  const handleAnalyzeTask = async () => {
    if (!description.trim()) {
      alert("Please describe your work first!");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAiResult("");

      const data = await analyzeWithAI(description);
      setAiResult(data.result || data.error || "No result received");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    try {
      setError("");
      await removeTask(id);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  // Complete task
  const handleCompleteTask = async (item) => {
    try {
      setError("");

      await updateTask(item._id, {
        title: item.title,
        description: item.description || "",
        priority: item.priority,
        status: "completed",
      });

      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredTasks = tasks.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      item.status === filter.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  const pendingCount = tasks.filter(
    (item) => item.status === "pending"
  ).length;

  const completedCount = tasks.filter(
    (item) => item.status === "completed"
  ).length;

  return (
    <div className="app">
      <header className="header">
        <h1>SmartTask AI</h1>
        <p>Manage your tasks intelligently</p>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Welcome to SmartTask AI 👋</h2>
          <p>
            Organize your work and manage your daily tasks easily.
          </p>
        </section>

        {error && (
          <p className="empty">
            Error: {error}
          </p>
        )}

        <section className="task-input">
          <h2>Describe Your Work</h2>

          <textarea
            placeholder="Describe your work here..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button onClick={handleAnalyzeTask} disabled={loading}>
            {loading ? "Please wait..." : "Analyze Task"}
          </button>

          {aiResult && (
            <div className="ai-result">
              <h3>AI Analysis Result</h3>
              <p>{aiResult}</p>
            </div>
          )}
        </section>

        <section className="task-input">
          <h2>Add Your Task</h2>

          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>

          <button onClick={handleAddTask} disabled={loading}>
            Add Task
          </button>
        </section>

        <section className="dashboard">
          <div className="card">
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>

          <div className="card">
            <h3>Pending Tasks</h3>
            <p>{pendingCount}</p>
          </div>

          <div className="card">
            <h3>Completed Tasks</h3>
            <p>{completedCount}</p>
          </div>
        </section>

        <section className="task-list">
          <h2>My Tasks</h2>

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Tasks</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>

          {filteredTasks.length === 0 ? (
            <p className="empty">No matching tasks found.</p>
          ) : (
            filteredTasks.map((item) => (
              <div className="task-item" key={item._id}>
                <div>
                  <h3>{item.title}</h3>

                  <p>
                    {item.status.replace("_", " ")}
                  </p>

                  <span
                    className={`priority-badge priority-${item.priority}`}
                  >
                    {item.priority} Priority
                  </span>
                </div>

                <div className="actions">
                  {item.status !== "completed" && (
                    <button
                      onClick={() => handleCompleteTask(item)}
                    >
                      Complete
                    </button>
                  )}

                  <button
                    className="delete"
                    onClick={() => handleDeleteTask(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
