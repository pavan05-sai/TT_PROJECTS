export default function Stars({ value }) {
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {"★".repeat(value)}{"☆".repeat(5 - value)}
    </span>
  );
}
