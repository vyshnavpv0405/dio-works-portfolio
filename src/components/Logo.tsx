interface LogoProps {
  compact?: boolean;
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill="#111114" />
        <rect
          x="1.5"
          y="1.5"
          width="61"
          height="61"
          rx="12.5"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
          strokeWidth="2"
        />
        <path
          d="M16 18h11.5c8.2 0 13.5 5.4 13.5 14s-5.3 14-13.5 14H16V18zm6.4 5.5v17h4.7c4.8 0 7.4-3.2 7.4-8.5s-2.6-8.5-7.4-8.5h-4.7z"
          fill="#F5F5F7"
        />
        <rect x="44" y="38" width="8" height="8" rx="1.5" fill="#FF5A1F" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-tight text-white">
            Dio Works
          </span>
          <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            Vyshnav P V
          </span>
        </span>
      )}
    </span>
  );
}
