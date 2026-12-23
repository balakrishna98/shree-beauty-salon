"use client";

import dynamic from "next/dynamic";

const BookingForm = dynamic(() => import("./BookingForm"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-64 items-center justify-center text-sm text-muted">
      Loading booking form…
    </div>
  ),
});

export default function BookingFormLoader() {
  return <BookingForm />;
}
