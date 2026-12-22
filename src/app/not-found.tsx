import { CalendarCheck, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { Peony } from "@/components/shared/floral";
import { routes } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[60vh] flex-col items-center justify-center gap-6 overflow-hidden bg-blush px-4 py-16 text-center">
      <Peony size={140} palette="pink" className="pointer-events-none absolute -left-10 top-10 opacity-30" />
      <Peony size={120} palette="blush" className="pointer-events-none absolute -right-8 bottom-10 opacity-30" />
      <p className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-primary">
        <Sparkles aria-hidden="true" size={14} />
        Page Not Found
      </p>
      <h1 className="font-display text-4xl text-ink sm:text-5xl">
        This page has
        <span className="block font-script text-5xl text-primary">faded away</span>
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-muted">
        The page you were looking for is not here. Explore our salon menu or
        request an appointment instead.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href={routes.home} size="lg">
          Back to Home
        </Button>
        <Button href={routes.appointment} variant="outline" size="lg">
          <CalendarCheck aria-hidden="true" size={17} />
          Book Appointment
        </Button>
      </div>
    </section>
  );
}
