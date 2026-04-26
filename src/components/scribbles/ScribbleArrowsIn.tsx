type ScribbleArrowsInProps = { className?: string };

export function ScribbleArrowsIn({ className = "" }: ScribbleArrowsInProps) {
  return (
    <div
      className={`pointer-events-none flex w-full max-w-4xl items-center justify-between text-brand-500 ${className}`}
      aria-hidden
    >
      <svg
        className="h-8 w-10 opacity-80"
        viewBox="0 0 40 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4 24L18 8M18 8L32 4M18 8V28"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className="h-8 w-10 opacity-80"
        viewBox="0 0 40 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M36 24L22 8M22 8L8 4M22 8V28"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
