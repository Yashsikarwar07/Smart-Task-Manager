import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  Legend,
} from "recharts";

function TaskPieChart({ tasks }) {
  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = tasks.filter(
    (task) => !task.completed
  ).length;

  const data = [
    {
      name: "Completed",
      value: completed,
    },
    {
      name: "Pending",
      value: pending,
    },
  ];

  return (
    <PieChart
      width={350}
      height={300}
    >
      <Pie
        data={data}
        dataKey="value"
        outerRadius={100}
      >
        <Cell fill="#10b981" />
        <Cell fill="#ef4444" />
      </Pie>

      <Tooltip />
      <Legend />
    </PieChart>
  );
}

export default TaskPieChart;