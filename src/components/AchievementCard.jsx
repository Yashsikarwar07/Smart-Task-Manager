function AchievementCard({
  tasks,
}) {
  const completed =
    tasks.filter(
      (task) => task.completed
    ).length;

  let badge =
    "🚀 Beginner Explorer";

  if (completed >= 10)
    badge = "🔥 Task Warrior";

  if (completed >= 25)
    badge =
      "🏆 Productivity Master";

  if (completed >= 50)
    badge = "👑 Legend";

  return (
    <div>

      <h2>Achievements</h2>

      <h3>{badge}</h3>

      <p>
        Completed Tasks :
        {completed}
      </p>

    </div>
  );
}

export default AchievementCard;