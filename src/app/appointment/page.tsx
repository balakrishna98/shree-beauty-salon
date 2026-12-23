import type { Metadata } from "next";
import PageHeader from "@/components/shared/PageHeader";
import BookingFormLoader from "@/components/booking/BookingFormLoader";
import { routes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Book an appointment at Shree Beauty Salon in Charlotte, NC. Choose your preferred date, time and service — our team will confirm within 30 minutes.",
  alternates: { canonical: routes.appointment },
};

export default function AppointmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Booking"
        title="Book an Appointment"
        subtitle="Choose your preferred date and time."
      />
      <section aria-label="Appointment booking" className="bg-ivory py-10 sm:py-12">
        <div className="mx-auto max-w-lg px-4">
          <BookingFormLoader />
        </div>
      </section>
    </>
  );
}
