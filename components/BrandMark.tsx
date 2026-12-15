export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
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
          fill="#0a0f1e"
          stroke="rgba(141, 180, 255, 0.34)"
          strokeWidth="1.2"
        />
        {/* Vertical pillar of the geometric K */}
        <path
          d="M9.5 7.5V24.5"
          stroke="#f3f2ee"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        {/* Upper diagonal plane */}
        <path
          d="M22.5 7.5L13 16"
          stroke="#8db4ff"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        {/* Lower engineered strut */}
        <path
          d="M15.2 14L22.5 24.5"
          stroke="#2f7bff"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        {/* Precision node vertex */}
        <rect x="11.4" y="14.4" width="3.2" height="3.2" fill="#5ee1ff" />
      </svg>
      <span className="inline-flex items-baseline gap-2">
        <span className="font-display text-[21px] font-medium tracking-[-0.01em] text-[#f3f2ee] leading-none">
          KERYTH
        </span>
        {!compact && (
          <span className="font-mono-code text-[10.5px] tracking-[0.16em] uppercase text-[#8db4ff]">
            LABS
          </span>
        )}
      </span>
    </span>
  );
}
