/**
 * Salon emblem: an elegant female profile with flowing hair beneath a small
 * golden crown, ringed in gold. Rendered inline so it stays crisp at any
 * size and inherits the brand palette.
 */
export default function SalonLogo({
  size = 56,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Shree Beauty Salon logo"
      className={className}
    >
      <defs>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E8C985" />
          <stop offset="1" stopColor="#C49A46" />
        </linearGradient>
        <linearGradient id="logo-pink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D41467" />
          <stop offset="1" stopColor="#F48FB1" />
        </linearGradient>
        <linearGradient id="logo-rose" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B50950" />
          <stop offset="1" stopColor="#870B3D" />
        </linearGradient>
      </defs>

      <circle cx="60" cy="62" r="54" fill="#FFFCF9" />
      <circle cx="60" cy="62" r="54" fill="none" stroke="url(#logo-gold)" strokeWidth="2.5" />
      <circle
        cx="60"
        cy="62"
        r="49"
        fill="none"
        stroke="#C49A46"
        strokeWidth="0.8"
        strokeDasharray="2 4"
      />

      {/* crown */}
      <path
        d="M47 15l4.4 8.4L60 17l8.6 6.4L73 15"
        fill="none"
        stroke="url(#logo-gold)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="47" cy="15" r="2.4" fill="#C49A46" />
      <circle cx="60" cy="16.4" r="2" fill="#C49A46" />
      <circle cx="73" cy="15" r="2.4" fill="#C49A46" />

      {/* flowing hair */}
      <path
        d="M44 62c8-14 8-24 16-29 2-1.2 3.4 1 2.2 3.2-3 5-2.6 9.6 0.8 13 3-2.2 4.2-6.4 5.4-11.4 0.6-2.6 3.4-2.2 4 0.4 2.2 8.8-1.2 16.8-6.8 24-4.2 5.4-7.6 12.6-5.6 20.2 0.6 2.3-2.5 3.8-3.8 1.7-5.5-8.8-7.2-18.6-13-26.2z"
        fill="url(#logo-pink)"
      />
      <path
        d="M52 62c6 5 8.4 13.4 7 22-0.4 2.9-3.3 13-1.7 21.4"
        fill="none"
        stroke="#B50950"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M70 63c3.8 7.2 4.3 16 1.3 23.6"
        fill="none"
        stroke="#870B3D"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* profile */}
      <path
        d="M46 82c6.7-3.4 14.7-2.6 20.2 2.5"
        fill="none"
        stroke="#291B22"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M70.6 92.6c3.4 2.6 5 6.3 4.6 10.5"
        fill="none"
        stroke="#291B22"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M47 105c-6.2-3.7-14.6-3.4-20 1.3"
        fill="none"
        stroke="#291B22"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* peony accent */}
      <g transform="translate(84 84) scale(0.32)" opacity="0.95">
        <g fill="url(#logo-rose)" stroke="#870B3D" strokeWidth="1">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse key={angle} cx="0" cy="-22" rx="16" ry="26" transform={`rotate(${angle})`} />
          ))}
        </g>
        <circle r="7" fill="#FCE4EC" stroke="#870B3D" />
      </g>
    </svg>
  );
}
