const [activeSection, setActiveSection] = useState("dashboard");
import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const priorities = ["High", "Medium", "Low"];
const categories = ["Work", "Study", "Personal"];

function formatDate(value) {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function sortByNewest(tasks) {
  return [...tasks].sort(
    (first, second) =>
      new Date(second.createdAt) - new Date(first.createdAt)
  );
}

function TaskPieChart({ completedTasks, pendingTasks }) {
  const hasTasks = completedTasks + pendingTasks > 0;

  const data = hasTasks
    ? [
        { name: "Completed", value: completedTasks, color: "#22c55e" },
        { name: "Pending", value: pendingTasks, color: "#f97316" },
      ]
    : [{ name: "No tasks", value: 1, color: "#94a3b8" }];

  return (
    <div className="pie-chart-wrap">
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            outerRadius={92}
            paddingAngle={4}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      {!hasTasks ? (
        <p className="chart-empty-text">
          Add a task to see completed vs pending breakdown.
        </p>
      ) : null}
    </div>
  );
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Work");
  const [dueDate, setDueDate] = useState("");

  // Local Storage Load
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const savedTheme = JSON.parse(localStorage.getItem("darkMode")) || false;

    setTasks(savedTasks);
    setDarkMode(savedTheme);
  }, []);

  // Save Tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Save Theme
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  // Add Task
  const addTask = (event) => {
    event.preventDefault();

    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      completed: false,
      createdAt: new Date().toISOString(),
      title: title.trim(),
      priority,
      category,
      dueDate,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);
    setTitle("");
    setPriority("Medium");
    setCategory("Work");
    setDueDate("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  };

  // Complete Task
  const completeTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  // Stats
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter((task) => task.completed).length;

  const pendingTasks = totalTasks - completedTasks;

  const productivityScore =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  // Search + Filter
  const filteredTasks = tasks.filter((task) => {
    const matchSearch = task.title.toLowerCase().includes(search.toLowerCase());

    if (filter === "completed") {
      return matchSearch && task.completed;
    }

    if (filter === "pending") {
      return matchSearch && !task.completed;
    }

    return matchSearch;
  });

  // Weekly Analytics Demo Data
  const weeklyData = [
    { day: "Mon", completed: 2 },
    { day: "Tue", completed: 4 },
    { day: "Wed", completed: 1 },
    { day: "Thu", completed: 5 },
    { day: "Fri", completed: 3 },
    { day: "Sat", completed: 6 },
    { day: "Sun", completed: 2 },
  ];

  const recentTasks = sortByNewest(tasks).slice(0, 5);

  const notifications = tasks.filter((task) => {
    if (!task.dueDate) return false;

    const due = new Date(task.dueDate);
    const today = new Date();
    const diff = (due - today) / (1000 * 60 * 60 * 24);

    return diff <= 1 && !task.completed;
  });

  const groupedTasks = tasks.reduce((accumulator, task) => {
    if (!task.dueDate) return accumulator;

    if (!accumulator[task.dueDate]) {
      accumulator[task.dueDate] = [];
    }

    accumulator[task.dueDate].push(task);
    return accumulator;
  }, {});

  let achievement = "Beginner Explorer";
  if (completedTasks >= 10) achievement = "Task Warrior";
  if (completedTasks >= 25) achievement = "Productivity Master";
  if (completedTasks >= 50) achievement = "Legend";

  return (
    <div className={darkMode ? "dark-app" : "light-app"}>
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-mark">SF</span>
          <div>
            <h2>SmartFlow</h2>
            <p>Task workspace</p>
          </div>
        </div>

        <ul className="sidebar-nav">
          <li className="active">Dashboard</li>
          <li>Tasks</li>
          <li>Analytics</li>
          <li>Settings</li>
        </ul>
      </aside>

      <div className="main-content">
       <header className="topbar">
  <div>
    <div className="hero-copy">
      <h1>SmartFlow Dashboard</h1>
      <p>
        Plan work, track progress,
        and stay focused.
      </p>
    </div>

    <p className="eyebrow">
      AI Task Manager
    </p>
  </div>

  <div
    style={{
      display: "flex",
      gap: "20px",
      alignItems: "center",
    }}
  >
    <div>
      <h4>👨‍💻 Yash</h4>
      <p>Frontend Developer</p>
    </div>

    <button
      type="button"
      onClick={() =>
        setDarkMode(
          (current) => !current
        )
      }
    >
      {darkMode
        ? "☀ Light Mode"
        : "🌙 Dark Mode"}
    </button>
  </div>
</header>

        <section className="dashboard-grid">
          <div className="surface-card stats-block">
            <div className="section-head">
              <h2>Stats</h2>
              <p>Snapshot of your current workload.</p>
            </div>

            <div>
              <div className="metric-grid">
  <div>
    <h3>📋 Total Tasks</h3>
    <p>{totalTasks}</p>
  </div>

  <div>
    <h3>✅ Completed</h3>
    <p>{completedTasks}</p>
  </div>

  <div>
    <h3>⏳ Pending</h3>
    <p>{pendingTasks}</p>
  </div>

  <div>
    <h3>📈 Productivity</h3>
    <p>{productivityScore}%</p>
  </div>
</div>
            </div>

            <div>
              <h2>Productivity Score</h2>
              <p className="score-value">{productivityScore}%</p>
            </div>

            <div>
              <h3>Progress</h3>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${productivityScore}%` }} />
              </div>
              <p>{productivityScore}%</p>
            </div>
          </div>

          <div className="surface-card controls-block">
            <div className="section-head">
              <h2>Task Controls</h2>
              <p>Create, search, and filter tasks.</p>
              <div
  style={{
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
  }}
>
  <button type="button">➕ New Task</button>
  <button type="button">🔥 High Priority</button>
  <button type="button">📅 Today</button>
</div>
            </div>
            <input
              type="text"
              placeholder="Search Tasks..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>

            <form onSubmit={addTask}>
              <input
                type="text"
                placeholder="Task Name"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />

              <select value={priority} onChange={(event) => setPriority(event.target.value)}>
                {priorities.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <input
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
              />

              <button type="submit">Add Task</button>
            </form>
          </div>
        </section>

        <section className="content-grid">
          <div className="surface-card task-panel">
            <div className="section-head">
              <h2>Tasks</h2>
              <p>{filteredTasks.length} items visible right now.</p>
            </div>

            {filteredTasks.length === 0 ? (
<div className="empty-state">
  <h3>🚀 Ready to be productive?</h3>

  <p>
    Create your first task and start
    tracking progress.
  </p>
</div>            ) : (
              <div className="task-list">
                {filteredTasks.map((task) => (
                  <article key={task.id} className={`task-card ${task.completed ? "completed" : ""}`}>
                    <div>
<div>
  <h3>{task.title}</h3>
  <p>{task.priority}</p>
  <p>{task.category}</p>
  <p>{formatDate(task.dueDate)}</p>
</div>                      <p>{task.priority}</p>
                      <p>{task.category}</p>
                      <p>{formatDate(task.dueDate)}</p>
                    </div>

                    <div className="actions">
                      <button type="button" onClick={() => completeTask(task.id)}>
                        {task.completed ? "Undo" : "Complete"}
                      </button>
                      <button type="button" onClick={() => deleteTask(task.id)}>
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="surface-card analytics-panel">
            <div className="section-head">
              <h2>Analytics</h2>
              <p>Completion split and weekly activity.</p>
            </div>
            <div className="chart-stack">
              <div>
                <h3>Completed vs Pending</h3>
                <p>{completedTasks} completed, {pendingTasks} pending</p>
              </div>

              <TaskPieChart
                completedTasks={completedTasks}
                pendingTasks={pendingTasks}
              />

              <div>
                <h3>Weekly activity</h3>
                {weeklyData.map((item) => (
                  <div key={item.day} className="weekly-row">
                    <span>{item.day}</span>
                    <div className="weekly-track">
                      <div className="weekly-fill" style={{ width: `${item.completed * 16}%` }} />
                    </div>
                    <span>{item.completed}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="surface-card tools-panel">
            <h2>Productivity Tools</h2>
            <div className="tool-card">
              <h3>Pomodoro Timer</h3>
              <p>Focus blocks and breaks can be added here next.</p>
            </div>

            <div>
              <h3>Task Calendar</h3>
              {Object.keys(groupedTasks).length === 0 ? (
                <p>No dated tasks yet.</p>
              ) : (
                Object.keys(groupedTasks).map((date) => (
                  <div key={date} className="calendar-day">
                    <h4>{formatDate(date)}</h4>
                    {groupedTasks[date].map((task) => (
                      <p key={task.id}>• {task.title}</p>
                    ))}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="surface-card widgets-panel">
            <div>
              <h2>Notifications</h2>
              {notifications.length === 0 ? (
                <p>No alerts</p>
              ) : (
                notifications.map((task) => (
                  <p key={task.id}>⚠ {task.title} due soon</p>
                ))
              )}
            </div>

            <div>
              <h2>Recent Activity</h2>
              {recentTasks.length === 0 ? (
                <p>No recent tasks yet.</p>
              ) : (
                recentTasks.map((task) => (
                  <div key={task.id}>
                    <h3>{task.title}</h3>
                    <p>{task.completed ? "Completed" : "Pending"}{task.dueDate ? ` • Due ${formatDate(task.dueDate)}` : ""}</p>
                  </div>
                ))
              )}
            </div>

            <div>
<div>
  <h2>Achievements</h2>
  <h3>{achievement}</h3>
  <p>Completed Tasks : {completedTasks}</p>
</div>              <h3>{achievement}</h3>
              <p>Completed Tasks : {completedTasks}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;