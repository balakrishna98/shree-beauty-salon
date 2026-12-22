import type { Metadata } from "next";
import PageHeader from "@/components/shared/PageHeader";
import { business } from "@/data/business";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Shree Beauty Salon LLC handles appointment requests and contact information for customers in Charlotte, NC.",
  alternates: { canonical: routes.privacy },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Your Privacy"
        title="Privacy Policy"
        subtitle="This policy explains how appointment requests are handled on this website."
      />
      <section aria-label="Privacy policy" className="bg-ivory py-10 sm:py-14">
        <article className="mx-auto flex max-w-3xl flex-col gap-6 px-4 text-sm leading-relaxed text-muted">
          <section>
            <h2 className="font-display text-xl text-ink">Overview</h2>
            <p className="mt-2">
              {business.name} operates this website to share salon services and
              to help customers request appointments. This site does not create
              accounts, does not process payments and does not sell anything
              online.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-ink">
              Information You Choose to Share
            </h2>
            <p className="mt-2">
              When you use the appointment request form, you can enter your
              name, phone number, optional email address and notes about the
              services you would like. This information stays in your browser
              while you build the request. Nothing is stored on our servers, in
              analytics tools or in application logs.
            </p>
            <p className="mt-2">
              The request is only sent when you choose an action such as “Send
              Request via Text Message” or “Send Request via Email”. Those
              actions open your own messaging or email application, addressed to{" "}
              {business.contactPerson} at {business.phoneDisplay} or{" "}
              {business.email}. The salon then confirms availability directly
              with you.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-ink">Cookies and Analytics</h2>
            <p className="mt-2">
              This website does not use advertising cookies or third-party
              analytics. Optional functional preferences may be handled by your
              browser only.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-ink">Third-Party Content</h2>
            <p className="mt-2">
              The contact page embeds a Google Maps view of the salon address and
              links to the salon&apos;s official Instagram and Facebook profiles.
              Those services have their own privacy policies.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-ink">Contact</h2>
            <p className="mt-2">
              Questions about this policy can be sent to {business.contactPerson}{" "}
              at {business.phoneDisplay} or {business.email}. The salon operates{" "}
              {business.appointmentPolicy.toLowerCase()}.
            </p>
          </section>
        </article>
      </section>
    </>
  );
}
