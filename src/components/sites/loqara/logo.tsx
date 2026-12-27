/** Loqara wordmark: an original stacked-wave mark plus the name. */
export function LoqaraLogo({ showName = true }: { showName?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="lq-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="oklch(0.78 0.13 190)" />
            <stop offset="1" stopColor="oklch(0.8 0.15 70)" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="10" fill="url(#lq-grad)" />
        <path d="M6 13c3-3 6-3 9 0s6 3 11 0" stroke="oklch(0.2 0.03 250)" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M6 20c3-3 6-3 9 0s6 3 11 0" stroke="oklch(0.2 0.03 250)" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.55" />
      </svg>
      {showName && (
        <span className="text-lg font-semibold tracking-tight text-lq-ink">
          loq<span className="text-lq-accent">ara</span>
        </span>
      )}
    </span>
  );
}
