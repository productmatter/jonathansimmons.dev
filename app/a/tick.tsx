// A red-pencil check mark, the accountant's "verified" against a total.
export function Tick({ className = "", animate = false }: { className?: string; animate?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
      <path
        d="M4.5 13.2c1.6 1.2 3 2.7 4.1 4.6C11.4 12.1 15 7.6 20 4.5"
        pathLength={1}
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animate ? "a-draw a-draw-3" : undefined}
      />
    </svg>
  );
}
