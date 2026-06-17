function TaskItem({ task, deleteTask, toggleTask }) {
  return (
    <div className="task-card">
      <div>
        <h3 className={task.completed ? "completed" : ""}>
          {task.title}
        </h3>

        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      <div className="actions">
        <button onClick={() => toggleTask(task.id)}>
          {task.completed ? "Undo" : "Done"}
        </button>

        <button onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;