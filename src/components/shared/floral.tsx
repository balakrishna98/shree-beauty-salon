/**
 * Original floral ornaments drawn for the salon's brand: layered pink
 * peonies, delicate gold leaves and thin golden arcs. These are decorative
 * only and hidden from assistive technology.
 */

const PALETTES = {
  pink: ["#D41467", "#E8467F", "#F48FB1", "#FCE4EC"],
  blush: ["#B50950", "#D41467", "#F48FB1", "#FFF5F7"],
  rose: ["#870B3D", "#B50950", "#E8467F", "#FCE4EC"],
} as const;

type PaletteName = keyof typeof PALETTES;

export function Peony({
  className = "",
  palette = "pink",
  size = 120,
}: {
  className?: string;
  palette?: PaletteName;
  size?: number;
}) {
  const [deep, mid, soft, pale] = PALETTES[palette];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <radialGradient id={`peony-${palette}`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={pale} />
          <stop offset="60%" stopColor={soft} />
          <stop offset="100%" stopColor={mid} />
        </radialGradient>
      </defs>
      <g fill={`url(#peony-${palette})`} stroke={deep} strokeWidth="0.6" opacity="0.95">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            cx="60"
            cy="38"
            rx="16"
            ry="26"
            transform={`rotate(${angle} 60 60)`}
            opacity="0.85"
          />
        ))}
      </g>
      <g fill="none" stroke={deep} strokeWidth="0.8" opacity="0.6">
        {[0, 30, 60, 90, 120, 150].map((angle) => (
          <ellipse
            key={angle}
            cx="60"
            cy="44"
            rx="9"
            ry="18"
            transform={`rotate(${angle} 60 60)`}
          />
        ))}
      </g>
      <circle cx="60" cy="60" r="6" fill={pale} stroke={deep} strokeWidth="0.8" />
    </svg>
  );
}

export function LeafSprig({
  className = "",
  size = 120,
  flip = false,
}: {
  className?: string;
  size?: number;
  flip?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id="leaf-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8C985" />
          <stop offset="100%" stopColor="#C49A46" />
        </linearGradient>
      </defs>
      <g
        stroke="url(#leaf-gold)"
        fill="none"
        strokeWidth="1.4"
        strokeLinecap="round"
        transform={flip ? "scale(-1,1) translate(-120,0)" : undefined}
      >
        <path d="M18 104C36 84 52 62 78 44" />
        <path d="M34 92c8-2 14-8 16-16" />
        <path d="M48 76c8-2 14-8 16-16" />
        <path d="M62 60c8-2 14-8 16-16" />
      </g>
      <g
        fill="url(#leaf-gold)"
        transform={flip ? "scale(-1,1) translate(-120,0)" : undefined}
      >
        {[
          { x: 40, y: 84, r: -30 },
          { x: 54, y: 68, r: -30 },
          { x: 68, y: 52, r: -30 },
        ].map((leaf, index) => (
          <ellipse
            key={index}
            cx={leaf.x + 6}
            cy={leaf.y + 4}
            rx="5"
            ry="9"
            transform={`rotate(${leaf.r} ${leaf.x + 6} ${leaf.y + 4})`}
            opacity="0.85"
          />
        ))}
      </g>
    </svg>
  );
}

export function GoldArc({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 200"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      <path
        d="M8 192C96 120 160 96 220 64c44-22 96-40 172-52"
        fill="none"
        stroke="#C49A46"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M40 196c88-72 152-96 212-128 30-15 62-27 100-36"
        fill="none"
        stroke="#E8C985"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

/** Watercolor-style corner arrangement used on hero and section corners. */
export function CornerFlorals({
  className = "",
  position = "top-left",
}: {
  className?: string;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const placement: Record<string, string> = {
    "top-left": "-left-6 -top-6",
    "top-right": "-right-6 -top-6",
    "bottom-left": "-bottom-6 -left-6",
    "bottom-right": "-bottom-6 -right-6",
  };
  const rotation: Record<string, string> = {
    "top-left": "",
    "top-right": "rotate-90",
    "bottom-left": "-rotate-90",
    "bottom-right": "rotate-180",
  };
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${placement[position]} ${rotation[position]} ${className}`}
    >
      <Peony size={110} palette="pink" className="opacity-80" />
      <LeafSprig size={96} className="-ml-10 -mt-12 opacity-90" />
    </div>
  );
}
