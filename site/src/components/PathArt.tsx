const drawings = [
  <g key="wave">
    <path d="M10 42h76M48 9v66" strokeDasharray="3 5" />
    <path d="M9 42C19 42 20 16 29 16S39 68 48 68 57 16 67 16 76 42 87 42" strokeWidth="2.4" />
    <path d="M9 42C20 42 20 58 29 58S39 26 48 26 57 58 67 58 76 42 87 42" opacity=".45" />
  </g>,
  <g key="pixels">
    <rect x="13" y="11" width="70" height="62" rx="6" />
    <path
      d="M13 59h10V49h10V39h10v10h10v10h10V49h10V39h10v27q0 7-7 7H20q-7 0-7-7Z"
      fill="currentColor"
      fillOpacity=".12"
    />
    <path d="M55 21h10v10H55z" fill="currentColor" />
  </g>,
  <g key="hosts">
    <path d="M48 24v14M17 54V38h62v16M48 38v16" />
    <path d="m48 4 12 6v13l-12 7-12-7V10Z" fill="var(--color-background)" />
    <path d="m36 10 12 7 12-7M48 17v13" />
    {[6, 37, 68].map((x) => (
      <rect key={x} x={x} y="54" width="22" height="17" rx="3" />
    ))}
    <path d="M12 76h10m21 0h10m21 0h10" />
  </g>,
];

export function PathArt({ index }: { index: number }) {
  return (
    <svg
      aria-hidden="true"
      className="path-art"
      viewBox="0 0 96 84"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawings[index]}
    </svg>
  );
}
