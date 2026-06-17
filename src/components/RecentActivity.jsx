function RecentActivity({ tasks }) {
  const recentTasks = [...tasks]
    .sort(
      (first, second) =>
        new Date(second.createdAt) -
        new Date(first.createdAt)
    )
    .slice(0, 5);

  return (
    <div>
      <h2>Recent Activity</h2>

      {recentTasks.length === 0 ? (
        <p>No recent tasks yet.</p>
      ) : (
        recentTasks.map((task) => (
          <div key={task.id}>
            <h3>{task.title}</h3>
            <p>
              {task.completed ? "Completed" : "Pending"}
              {task.dueDate ? ` • Due ${task.dueDate}` : ""}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default RecentActivity;