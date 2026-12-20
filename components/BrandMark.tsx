export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span dir="ltr" className="ltr-isolate inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="7"
          fill="var(--coal)"
          stroke="rgba(199, 124, 83, 0.42)"
          strokeWidth="1.2"
        />
        {/* Vertical pillar of the geometric K */}
        <path
          d="M9.5 7.5V24.5"
          stroke="var(--ink)"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        {/* Upper diagonal plane */}
        <path
          d="M22.5 7.5L13 16"
          stroke="var(--accent-soft)"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        {/* Lower engineered strut */}
        <path
          d="M15.2 14L22.5 24.5"
          stroke="var(--accent)"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        {/* Precision node vertex */}
        <rect x="11.4" y="14.4" width="3.2" height="3.2" fill="var(--accent-pale)" />
      </svg>
      <span className="inline-flex items-baseline gap-2">
        <span className="font-display text-[21px] font-medium tracking-[-0.01em] text-[var(--ink)] leading-none">
          KERYTH
        </span>
        {!compact && (
          <span className="font-mono-code text-[10.5px] tracking-[0.16em] uppercase text-[var(--accent-soft)]">
            LABS
          </span>
        )}
      </span>
    </span>
  );
}
