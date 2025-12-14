"use client"

import { useEffect, useState } from "react"
import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import interactionPlugin from "@fullcalendar/interaction"
import { Card, CardContent } from "@/components/ui/card"

interface Booking {
  id: string
  startDate: string
  endDate: string
  guestName: string
  status: string
}

export function AdminCalendar() {
  const [bookings, setBookings] = useState<Booking[]>([])

  useEffect(() => {
    fetch("/api/bookings")
      .then((res) => res.json())
      .then((data) => setBookings(data.bookings || []))
      .catch((error) => console.error("Error fetching bookings:", error))
  }, [])

  const events = bookings.map((booking) => ({
    title: booking.guestName,
    start: booking.startDate,
    end: booking.endDate,
    backgroundColor:
      booking.status === "CONFIRMED"
        ? "#8B8B6F"
        : booking.status === "PENDING"
        ? "#D4C4A8"
        : "#8B8B85",
    borderColor:
      booking.status === "CONFIRMED"
        ? "#8B8B6F"
        : booking.status === "PENDING"
        ? "#D4C4A8"
        : "#8B8B85",
  }))

  return (
    <Card>
      <CardContent className="p-6">
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={events}
          height="auto"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,dayGridWeek",
          }}
          weekends={true}
        />
      </CardContent>
    </Card>
  )
}


