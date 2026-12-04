export function Diamond({ className = "h-2.5 w-2.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={className}>
      <path d="M6 0.6 11.4 6 6 11.4 0.6 6Z" fill="currentColor" />
    </svg>
  );
}
