/**
 * Fine-line champagne gold botanical SVG corner & floral accents.
 * Designed to frame dark editorial surfaces without looking cluttered.
 */
export function BotanicalCorner({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Delicate curved stem */}
      <path
        d="M12 204 C18 134, 42 78, 96 42 C132 18, 170 14, 206 12"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M28 190 C32 142, 54 96, 102 64 C132 44, 162 34, 188 30"
        stroke="currentColor"
        strokeWidth="0.55"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Corner botanical leaves */}
      <path
        d="M36 122 C20 112, 16 96, 26 86 C38 94, 44 108, 36 122Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M42 126 C56 116, 70 116, 78 126 C64 134, 52 134, 42 126Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.05"
      />
      <path
        d="M66 76 C56 58, 60 44, 72 38 C78 52, 76 66, 66 76Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M72 80 C88 74, 102 78, 110 88 C94 92, 82 88, 72 80Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.05"
      />
      <path
        d="M118 34 C112 20, 120 10, 132 10 C134 22, 128 30, 118 34Z"
        stroke="currentColor"
        strokeWidth="0.75"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M126 38 C142 36, 152 42, 156 52 C142 52, 132 46, 126 38Z"
        stroke="currentColor"
        strokeWidth="0.75"
        fill="currentColor"
        fillOpacity="0.05"
      />
      {/* Delicate blossom buds */}
      <circle cx="96" cy="42" r="3" fill="currentColor" fillOpacity="0.45" />
      <circle cx="156" cy="18" r="2.2" fill="currentColor" fillOpacity="0.35" />
      <circle cx="20" cy="156" r="2.4" fill="currentColor" fillOpacity="0.35" />
      {/* Tiny geometric rosette */}
      <g transform="translate(52 94)" opacity="0.7">
        <path d="M0 -6 L2 -2 L6 0 L2 2 L0 6 L-2 2 L-6 0 L-2 -2 Z" stroke="currentColor" strokeWidth="0.7" />
      </g>
    </svg>
  );
}

export function BotanicalDivider({ className = '' }) {
  return (
    <div className={`gold-divider ${className}`} aria-hidden="true">
      <span className="gold-divider-diamond" />
    </div>
  );
}
