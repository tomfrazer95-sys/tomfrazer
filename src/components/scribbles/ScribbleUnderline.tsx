type ScribbleUnderlineProps = { className?: string };

export function ScribbleUnderline({ className = "" }: ScribbleUnderlineProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M2 8C28 2 75 0 118 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-inherit"
        opacity="0.85"
      />
    </svg>
  );
}
