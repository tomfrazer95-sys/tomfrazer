type ScribbleOvalProps = { className?: string };

export function ScribbleOval({ className = "" }: ScribbleOvalProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden
    >
      <ellipse
        cx="100"
        cy="32"
        rx="90"
        ry="26"
        stroke="currentColor"
        strokeWidth="1.75"
        className="text-brand-600"
        opacity="0.9"
        transform="rotate(-2.5 100 32)"
      />
    </svg>
  );
}
