
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("smartTasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("smartTasks", JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = tasks.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  const addTask = () => {
    if (!task.trim()) {
      alert("Please enter a task!");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: task,
      priority: priority,
      status: "Pending",
    };

    setTasks((prev) => [...prev, newTask]);
    setTask("");
  };

  const analyzeTask = () => {
    if (!description.trim()) {
      alert("Please describe your work first!");
      return;
    }

    const generatedTasks = description
      .split(/[.!?]/)
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const newTasks = generatedTasks.map((item, index) => ({
      id: Date.now() + index,
      title: item,
      priority: "Medium",
      status: "Pending",
    }));

    setTasks((prev) => [...prev, ...newTasks]);
    setDescription("");
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((item) => item.id !== id));
  };

  const completeTask = (id) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: "Completed" }
          : item
      )
    );
  };

  return (
    <div className="app">
      <header className="header">
        <h1>SmartTask AI</h1>
        <p>Manage your tasks intelligently</p>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Welcome to SmartTask AI 👋</h2>
          <p>Organize your work and manage your daily tasks easily.</p>
        </section>

        <section className="task-input">
          <h2>Describe Your Work</h2>

          <textarea
            placeholder="Describe your work here..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button onClick={analyzeTask}>
            Analyze Task
          </button>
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
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

          <button onClick={addTask}>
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
            <p>{tasks.filter((t) => t.status === "Pending").length}</p>
          </div>

          <div className="card">
            <h3>Completed Tasks</h3>
            <p>{tasks.filter((t) => t.status === "Completed").length}</p>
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
              <div className="task-item" key={item.id}>
                <div>
                  <h3>{item.title}</h3>

                  <p>{item.status}</p>

                  <span
                    className={`priority-badge priority-${item.priority.toLowerCase()}`}
                  >
                    {item.priority} Priority
                  </span>
                </div>

                <div className="actions">
                  {item.status === "Pending" && (
                    <button onClick={() => completeTask(item.id)}>
                      Complete
                    </button>
                  )}

                  <button
                    className="delete"
                    onClick={() => deleteTask(item.id)}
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
