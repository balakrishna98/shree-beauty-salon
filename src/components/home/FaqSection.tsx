import SectionHeading from "@/components/shared/SectionHeading";
import FaqAccordion from "@/components/ui/Accordion";
import { faqEntries } from "@/data/faq";

export default function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="bg-blush py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading
          eyebrow="Good to Know"
          title={<span id="faq-heading">Frequently Asked Questions</span>}
          subtitle="Everything you need to know before your visit."
        />
        <div className="mt-10">
          <FaqAccordion entries={faqEntries} />
        </div>
      </div>
    </section>
  );
}
