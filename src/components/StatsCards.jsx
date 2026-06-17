import {
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaChartLine,
} from "react-icons/fa";

function StatsCards({
  total,
  completed,
  pending,
}) {
  const productivity =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <FaTasks size={28} />
        <h3>Total Tasks</h3>
        <p>{total}</p>
      </div>

      <div className="stat-card">
        <FaCheckCircle size={28} />
        <h3>Completed</h3>
        <p>{completed}</p>
      </div>

      <div className="stat-card">
        <FaClock size={28} />
        <h3>Pending</h3>
        <p>{pending}</p>
      </div>

      <div className="stat-card">
        <FaChartLine size={28} />
        <h3>Productivity</h3>
        <p>{productivity}%</p>
      </div>
    </div>
  );
}

export default StatsCards;