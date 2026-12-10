export function Mark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M5.2 9.4 19.6 3.2 28.6 13.4 18.8 28.8 5.6 22.2Z" fill="currentColor" />
      <path d="M19.6 3.2 28.6 13.4 17.8 12.1Z" className="fill-cuivre" />
    </svg>
  );
}
