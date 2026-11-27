export function Mark({ className }: { className?: string }) {
  return (
    <img
      className={className ?? "cr-mark"}
      src="/mark.png"
      alt=""
      width={32}
      height={28}
    />
  );
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 55.25 55.25" fill="currentColor" aria-hidden="true">
      <polygon points="44.58 26.2 32.09 13.71 29.26 16.54 37.85 25.13 10.67 25.13 10.67 30.13 37.83 30.13 29.25 38.71 32.08 41.54 44.58 29.03 44.58 26.2" />
    </svg>
  );
}

export function ExternalIcon() {
  return (
    <svg viewBox="0 0 55.25 55.25" fill="currentColor" className="cr-external" aria-hidden="true">
      <polygon points="41.17 12.08 23.67 12.08 23.67 16.08 35.99 16.08 12.08 39.99 15.26 43.17 39.17 19.26 39.17 31.58 43.17 31.58 43.17 14.08 41.17 12.08" />
    </svg>
  );
}
