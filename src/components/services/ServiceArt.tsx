import { Peony, LeafSprig, GoldArc } from "@/components/shared/floral";

/**
 * Decorative artwork for service cards. Each variant arranges the salon's
 * brand florals and gold linework differently so cards feel distinct while
 * staying within one visual language.
 */
const variants = {
  haircuts: (
    <>
      <Peony size={150} palette="pink" className="absolute left-1/2 top-1/2 -translate-x-[70%] -translate-y-[55%]" />
      <Peony size={96} palette="blush" className="absolute left-1/2 top-1/2 translate-x-[10%] translate-y-[18%]" />
      <LeafSprig size={120} flip className="absolute right-2 top-3 opacity-90" />
      <GoldArc className="absolute bottom-2 left-2 h-20 w-48 opacity-70" />
    </>
  ),
  color: (
    <>
      <div className="absolute left-8 top-8 flex gap-3">
        {["#4A2F38", "#6B4230", "#C08A57", "#E8C985"].map((color) => (
          <span
            key={color}
            aria-hidden="true"
            style={{ backgroundColor: color }}
            className="h-12 w-12 rounded-full border border-white/70 shadow-cardpink"
          />
        ))}
      </div>
      <Peony size={110} palette="blush" className="absolute bottom-3 right-4 opacity-90" />
      <GoldArc flip className="absolute bottom-0 right-0 h-24 w-56 opacity-60" />
    </>
  ),
  treatments: (
    <>
      <Peony size={130} palette="rose" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      <LeafSprig size={110} className="absolute left-3 top-4 opacity-90" />
      <LeafSprig size={110} flip className="absolute bottom-3 right-3 opacity-90" />
    </>
  ),
  spa: (
    <>
      <div className="absolute inset-0 flex items-center justify-center gap-4">
        {[0, 1, 2].map((index) => (
          <Peony key={index} size={110} palette={index === 1 ? "blush" : "pink"} className="opacity-90" />
        ))}
      </div>
      <GoldArc className="absolute bottom-1 left-6 h-16 w-44 opacity-70" />
    </>
  ),
  threading: (
    <>
      <svg viewBox="0 0 200 150" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M24 96 C 60 40 140 40 176 96" fill="none" stroke="#3A242B" strokeWidth="10" strokeLinecap="round" opacity="0.85" />
        <path d="M34 108 C 66 66 134 66 166 108" fill="none" stroke="#D41467" strokeWidth="4" strokeLinecap="round" />
        <path d="M52 120 C 80 92 120 92 148 120" fill="none" stroke="#C49A46" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <Peony size={84} palette="blush" className="absolute bottom-2 right-3 opacity-95" />
    </>
  ),
  waxing: (
    <>
      <Peony size={120} palette="pink" className="absolute right-4 top-6 opacity-90" />
      <Peony size={80} palette="blush" className="absolute bottom-4 left-6 opacity-95" />
      <GoldArc flip className="absolute top-2 left-2 h-20 w-48 opacity-60" />
    </>
  ),
  facials: (
    <>
      <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-2 p-4">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <Peony
            key={index}
            size={72}
            palette={index % 2 === 0 ? "pink" : "blush"}
            className="opacity-90"
          />
        ))}
      </div>
    </>
  ),
  bridal: (
    <>
      <svg viewBox="0 0 200 150" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M62 34 L74 14 L92 28 L108 14 L120 34" fill="none" stroke="#C49A46" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 96 C 70 128 130 128 160 96" fill="none" stroke="#C49A46" strokeWidth="3" />
        <path d="M34 112 C 72 150 128 150 166 112" fill="none" stroke="#E8C985" strokeWidth="2" />
        <circle cx="91" cy="76" r="7" fill="#D41467" />
        <circle cx="91" cy="106" r="8" fill="#C49A46" />
      </svg>
      <Peony size={92} palette="rose" className="absolute bottom-3 right-3 opacity-95" />
    </>
  ),
} as const;

export type ServiceArtVariant = keyof typeof variants;

export default function ServiceArt({
  variant,
  label,
}: {
  variant: ServiceArtVariant;
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} decorative brand artwork`}
      className="relative block aspect-4/3 overflow-hidden rounded-t-3xl bg-gradient-to-br from-blush via-softpink/60 to-ivory"
    >
      <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105">
        {variants[variant]}
      </div>
    </div>
  );
}
