import { BookingForm } from "@/components/booking-form"

export const metadata = {
  title: "Book Your Stay - Villa Mosta",
  description: "Complete your booking for Villa Mosta",
}

export default function BookingPage({
  searchParams,
}: {
  searchParams: { start?: string; end?: string }
}) {
  return (
    <div className="min-h-screen bg-limestone py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-semibold text-charcoal mb-4">
            Book Your Stay
          </h1>
          <p className="text-lg text-charcoal-200">
            Complete your reservation at Villa Mosta
          </p>
        </div>
        <BookingForm
          initialStartDate={searchParams.start}
          initialEndDate={searchParams.end}
        />
      </div>
    </div>
  )
}


