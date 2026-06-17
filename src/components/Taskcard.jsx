function TaskCard({
  task,
  deleteTask,
  completeTask,
}) {
  return (
    <div className="task-card">

      <h3>{task.title}</h3>

      <p>📂 {task.category}</p>

      <p>📅 {task.dueDate}</p>

      <div>

        {task.priority === "High" && (
          <span>🔴 High</span>
        )}

        {task.priority === "Medium" && (
          <span>🟡 Medium</span>
        )}

        {task.priority === "Low" && (
          <span>🟢 Low</span>
        )}

      </div>

      <br />

      <button
        onClick={() =>
          completeTask(task.id)
        }
      >
        {task.completed
          ? "↩ Undo"
          : "✓ Complete"}
      </button>

      <button
        onClick={() =>
          deleteTask(task.id)
        }
      >
        🗑 Delete
      </button>

    </div>
  );
}

export default TaskCard;