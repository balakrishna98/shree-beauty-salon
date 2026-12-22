import type { Metadata } from "next";
import PageHeader from "@/components/shared/PageHeader";
import AppointmentForm from "@/components/booking/AppointmentForm";
import { business } from "@/data/business";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request Appointment",
  description:
    "Request an appointment at Shree Beauty Salon in Charlotte, NC. Select services, pick a preferred date and time, and send your request to Shilpa by text, email or phone.",
  alternates: { canonical: routes.appointment },
};

export default function AppointmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Booking"
        title="Request an Appointment"
        subtitle={`${business.appointmentPolicy}. Build your request below and send it to ${business.contactPerson} for confirmation.`}
      />
      <section aria-label="Appointment request form" className="bg-ivory py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4">
          <AppointmentForm />
        </div>
      </section>
    </>
  );
}
