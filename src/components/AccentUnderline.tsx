interface AccentUnderlineProps {
  className?: string;
}

export function AccentUnderline({ className = "w-28" }: AccentUnderlineProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 12"
      fill="none"
      preserveAspectRatio="none"
      className={`mt-1 block h-2.5 text-maroon/45 dark:text-gold/65 ${className}`}
    >
      <path
        d="M2 9.5 C 48 6, 118 3.2, 178 2 C 130 5.5, 62 8.2, 2 10.5 Z"
        fill="currentColor"
      />
    </svg>
  );
}
