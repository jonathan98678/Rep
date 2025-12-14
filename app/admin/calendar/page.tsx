import { AdminCalendar } from "@/components/admin-calendar"

export default function AdminCalendarPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-semibold text-charcoal mb-2">
          Calendar
        </h1>
        <p className="text-charcoal-200">View and manage bookings on the calendar</p>
      </div>
      <AdminCalendar />
    </div>
  )
}


