function ProgressBar({ completed, total }) {
  const progress =
    total === 0 ? 0 : (completed / total) * 100;

  return (
    <div>
      <h3>Progress</h3>

      <div>
        <div
          style={{
            width: `${progress}%`,
            height: "20px",
            background: "green",
          }}
        />
      </div>

      <p>{Math.round(progress)}%</p>
    </div>
  );
}

export default ProgressBar;