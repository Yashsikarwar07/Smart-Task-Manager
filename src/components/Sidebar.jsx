<ul className="sidebar-nav">
  <li
    className={
      activeSection === "dashboard"
        ? "active"
        : ""
    }
    onClick={() =>
      setActiveSection("dashboard")
    }
  >
    Dashboard
  </li>

  <li
    className={
      activeSection === "tasks"
        ? "active"
        : ""
    }
    onClick={() =>
      setActiveSection("tasks")
    }
  >
    Tasks
  </li>

  <li
    className={
      activeSection === "analytics"
        ? "active"
        : ""
    }
    onClick={() =>
      setActiveSection("analytics")
    }
  >
    Analytics
  </li>

  <li
    className={
      activeSection === "settings"
        ? "active"
        : ""
    }
    onClick={() =>
      setActiveSection("settings")
    }
  >
    Settings
  </li>
</ul>