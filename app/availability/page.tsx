import { AvailabilityCalendar } from "@/components/availability-calendar"

export const metadata = {
  title: "Availability - Villa Mosta",
  description: "Check availability and book your stay at Villa Mosta",
}

export default function AvailabilityPage() {
  return (
    <div className="min-h-screen bg-limestone py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-semibold text-charcoal mb-4">
            Availability
          </h1>
          <p className="text-lg text-charcoal-200 max-w-2xl mx-auto">
            Select your dates to check availability and pricing.
          </p>
        </div>
        <AvailabilityCalendar />
      </div>
    </div>
  )
}


