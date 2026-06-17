import { useMemo } from "react";

function CalendarView({ tasks }) {
  const groupedTasks = useMemo(() => {
    return tasks.reduce((acc, task) => {
      if (!task.dueDate) return acc;

      if (!acc[task.dueDate]) {
        acc[task.dueDate] = [];
      }

      acc[task.dueDate].push(task);

      return acc;
    }, {});
  }, [tasks]);

  return (
    <div>
      <h2>Task Calendar</h2>

      {Object.keys(groupedTasks).map((date) => (
        <div key={date}>
          <h4>{date}</h4>

          {groupedTasks[date].map((task) => (
            <p key={task.id}>
              • {task.title}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default CalendarView;