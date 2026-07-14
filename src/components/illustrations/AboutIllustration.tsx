interface AboutIllustrationProps {
  className?: string;
}

export function AboutIllustration({ className }: AboutIllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Hand-drawn line illustration"
      role="img"
    >
      {/* Desk surface */}
      <path
        d="M40 280 L280 280"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="text-ink/50"
      />

      {/* Open notebook */}
      <path
        d="M80 180 L80 270 C80 274, 84 276, 90 276 L150 274 C156 274, 160 270, 160 264 L160 178 C160 172, 156 168, 150 168 L90 170 C84 170, 80 174, 80 180 Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-ink/80"
      />
      <path
        d="M120 168 L120 274"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-ink/40"
      />

      {/* Notebook lines */}
      <path
        d="M92 200 L148 198 M92 218 L140 216 M92 236 L145 234"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        className="text-ink/30"
      />

      {/* Pen */}
      <path
        d="M200 140 L248 188"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        className="text-ink"
      />
      <path
        d="M196 136 L204 144"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="text-ink/70"
      />

      {/* Animated pen tip line — retraces occasionally */}
      <path
        d="M200 140 L248 188"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        style={{ strokeDashoffset: 0 }}
        className="animate-stroke-redraw text-ink"
      />

      {/* Small plant */}
      <path
        d="M230 270 C228 250, 234 230, 242 218 C248 228, 252 242, 250 258 C246 268, 238 272, 230 270 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="text-ink/60"
      />

      {/* Animated plant stem */}
      <path
        d="M240 270 C238 252, 240 236, 244 222"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        style={{ strokeDashoffset: 0 }}
        className="animate-stroke-redraw-delayed text-ink/70"
      />

      {/* Loose decorative marks */}
      <path
        d="M48 120 C56 108, 68 104, 76 112"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-ink/35"
      />
      <circle
        cx="268"
        cy="148"
        r="3"
        stroke="currentColor"
        strokeWidth="1"
        className="text-ink/40"
      />
    </svg>
  );
}
