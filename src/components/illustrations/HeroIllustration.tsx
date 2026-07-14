interface HeroIllustrationProps {
  className?: string;
}

export function HeroIllustration({ className }: HeroIllustrationProps) {
  return (
    <svg
      viewBox="0 0 360 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Hand-drawn line portrait"
      role="img"
    >
      {/* Hair — back layer */}
      <path
        d="M118 142 C95 118, 88 88, 102 62 C118 34, 158 18, 198 24 C238 30, 268 54, 278 88 C286 116, 282 148, 268 172"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-ink/70"
      />

      {/* Face contour */}
      <path
        d="M128 168 C118 210, 120 268, 136 312 C148 346, 172 368, 198 372 C224 376, 252 360, 268 324 C282 292, 286 248, 276 204 C268 172, 248 150, 218 142 C188 134, 152 144, 128 168 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-ink"
      />

      {/* Neck & shoulder */}
      <path
        d="M168 368 C176 398, 182 420, 178 444 C210 452, 248 448, 272 430"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-ink/80"
      />

      {/* Left eye */}
      <path
        d="M162 228 C170 222, 182 222, 190 228"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="text-ink"
      />

      {/* Right eye */}
      <path
        d="M206 228 C214 222, 226 222, 234 228"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="text-ink"
      />

      {/* Nose */}
      <path
        d="M198 244 C194 258, 196 270, 202 278"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        className="text-ink/80"
      />

      {/* Lips */}
      <path
        d="M182 296 C192 304, 206 306, 218 298"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        className="text-ink/70"
      />

      {/* Animated eyebrow — occasionally retraces with a quiet pause */}
      <path
        d="M156 210 C168 202, 184 200, 196 206"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        style={{ strokeDashoffset: 0 }}
        className="animate-stroke-redraw text-ink"
      />

      {/* Animated hair strand — offset timing for organic rhythm */}
      <path
        d="M248 88 C262 108, 272 132, 268 158 C264 178, 252 192, 238 198"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        style={{ strokeDashoffset: 0 }}
        className="animate-stroke-redraw-delayed text-ink/90"
      />

      {/* Decorative loose lines */}
      <path
        d="M88 220 C72 248, 68 286, 78 318"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-ink/40"
      />
      <path
        d="M292 240 C308 268, 312 302, 302 332"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        className="text-ink/35"
      />
    </svg>
  );
}
