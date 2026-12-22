import { GoldDivider } from "@/components/shared/SectionHeading";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-blush">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-4 py-12 text-center sm:py-16">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-primary">
          {eyebrow}
        </p>
        <h1 className="font-display text-3xl leading-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <GoldDivider />
        {subtitle ? (
          <p className="max-w-xl text-base leading-relaxed text-muted">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
