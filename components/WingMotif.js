export default function WingMotif({ className = '', flip = false, id = 'wing' }) {
  // Sleek, tapered, translucent aerodynamic wing bars (Teknofest-style).
  // Each bar is a slim quadrilateral sweeping up-and-inward, filled with a
  // cyan→white gradient at low opacity so it adds depth without clashing with text.
  const gid = `${id}-${flip ? 'r' : 'l'}`;
  const SLANT = 64;

  const bars = [
    { x: 6, wb: 8, wt: 3, o: 0.08 },
    { x: 30, wb: 12, wt: 4, o: 0.1 },
    { x: 58, wb: 16, wt: 5, o: 0.12 },
    { x: 90, wb: 20, wt: 6, o: 0.14 },
    { x: 126, wb: 24, wt: 7, o: 0.16 },
    { x: 166, wb: 28, wt: 8, o: 0.18 },
  ];

  return (
    <svg
      viewBox="0 0 260 420"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="420" x2="200" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
      <g>
        {bars.map((b, i) => (
          <polygon
            key={i}
            points={`${b.x},392 ${b.x + b.wb},392 ${b.x + SLANT + b.wt},28 ${b.x + SLANT},28`}
            fill={`url(#${gid})`}
            fillOpacity={b.o}
          />
        ))}
      </g>
    </svg>
  );
}
