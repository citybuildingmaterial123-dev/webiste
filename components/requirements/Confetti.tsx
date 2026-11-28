/** A one-off burst of confetti (hidden when the visitor prefers reduced motion). */
const COLORS = ["#ffc83d", "#ff6a3d", "#3b82f6", "#22c55e", "#ec4899", "#8b5cf6", "#14b8a6"];

export function Confetti({ pieces = 36 }: { pieces?: number }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-0 overflow-visible" aria-hidden="true">
      {Array.from({ length: pieces }, (_, i) => {
        // Deterministic spread so server and client render the same markup.
        const left = (i * 37) % 100;
        const dx = ((i * 53) % 120) - 60;
        const rot = ((i * 97) % 720) - 360;
        return (
          <span
            key={i}
            className="confetti-piece"
            style={
              {
                left: `${left}%`,
                background: COLORS[i % COLORS.length],
                animationDelay: `${(i % 6) * 60}ms`,
                "--dx": `${dx}px`,
                "--rot": `${rot}deg`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
