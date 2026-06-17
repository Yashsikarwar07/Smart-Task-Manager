function NotificationPanel({ tasks }) {
  const today = new Date();

  const notifications = tasks.filter(
    (task) => {
      if (!task.dueDate) return false;

      const due = new Date(task.dueDate);

      const diff =
        (due - today) /
        (1000 * 60 * 60 * 24);

      return diff <= 1 && !task.completed;
    }
  );

  return (
    <div>
      <h2>Notifications</h2>

      {notifications.length === 0 ? (
        <p>No Alerts</p>
      ) : (
        notifications.map((task) => (
          <p key={task.id}>
            ⚠ {task.title} due soon
          </p>
        ))
      )}
    </div>
  );
}

export default NotificationPanel;