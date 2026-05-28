import "../css/ProgressRing.css";

export default function ProgressRing({ remaining = 0, total = 1, status = "idle" }) {
  const RADIUS = 120;
  const STROKE = 7;
  const SIZE = (RADIUS + STROKE) * 2 + 4;
  const CX = SIZE / 2;
  const CY = SIZE / 2;
  const CIRCUMF = 2 * Math.PI * RADIUS;

  const fraction = total > 0 ? Math.max(0, remaining / total) : 0;
  const dashOffset = CIRCUMF * (1 - fraction);

  const ringColor =
    status === "done"
      ? "#ef4444"
      : fraction <= 0.1
      ? "#ef4444"
      : fraction <= 0.25
      ? "#f59e0b"
      : "#22c55e";

  return (
    <div className="progress-ring">
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="progress-ring__svg"
      >
        <circle
          cx={CX}
          cy={CY}
          r={RADIUS}
          fill="none"
          stroke="var(--color-border-tertiary, #e5e7eb)"
          strokeWidth={STROKE}
          className="progress-ring__track"
        />

        <circle
          cx={CX}
          cy={CY}
          r={RADIUS}
          fill="none"
          stroke={ringColor}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMF}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${CX} ${CY})`}
          className="progress-ring__arc"
        />

        <text
          x={CX}
          y={CY + 28}
          textAnchor="middle"
          className="progress-ring__label"
        >
          {Math.round(fraction * 100)}% remaining
        </text>
      </svg>
    </div>
  );
}