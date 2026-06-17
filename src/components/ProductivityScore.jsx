function ProductivityScore({ completed, total }) {
  const score =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div>
      <h2>Productivity Score</h2>
      <h1>{score}%</h1>
    </div>
  );
}

export default ProductivityScore;