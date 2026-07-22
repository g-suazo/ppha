export default function ProgressCircle({ completeLabel = "Complete", percentage }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="signup-progress-circle" aria-label={`${percentage}% completed`}>
      <svg viewBox="0 0 128 128" role="img" aria-hidden="true">
        <circle className="signup-progress-circle__track" cx="64" cy="64" r={radius} />
        <circle
          className="signup-progress-circle__value"
          cx="64"
          cy="64"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="signup-progress-circle__label">
        <strong>{percentage}%</strong>
        <span>{completeLabel}</span>
      </div>
    </div>
  );
}
