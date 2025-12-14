"use client"

import { useState } from "react"
import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import interactionPlugin from "@fullcalendar/interaction"
import { Button } from "@/components/ui/button"
import { formatCurrency, calculateNights } from "@/lib/utils"
import Link from "next/link"

interface Booking {
  id: string
  startDate: string
  endDate: string
  status: string
}

export function AvailabilityCalendar() {
  const [selectedStart, setSelectedStart] = useState<Date | null>(null)
  const [selectedEnd, setSelectedEnd] = useState<Date | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [pricePerNight, setPricePerNight] = useState(80)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch bookings and price rules
    const fetchData = async () => {
      try {
        const [bookingsRes, availabilityRes] = await Promise.all([
          fetch("/api/bookings"),
          fetch("/api/availability?start=2024-01-01&end=2025-12-31"),
        ])

        if (bookingsRes.ok) {
          const bookingsData = await bookingsRes.json()
          setBookings(bookingsData.bookings || [])
        }

        if (availabilityRes.ok) {
          const availabilityData = await availabilityRes.json()
          if (availabilityData.pricePerNight) {
            setPricePerNight(availabilityData.pricePerNight)
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleDateSelect = (selectInfo: any) => {
    const start = new Date(selectInfo.startStr)
    const end = new Date(selectInfo.endStr)
    
    if (!selectedStart || (selectedStart && selectedEnd)) {
      setSelectedStart(start)
      setSelectedEnd(null)
    } else if (selectedStart && !selectedEnd) {
      if (end > start) {
        setSelectedEnd(end)
      } else {
        setSelectedStart(end)
        setSelectedEnd(start)
      }
    }
  }

  const handleDateClick = (clickInfo: any) => {
    const clickedDate = new Date(clickInfo.dateStr)
    
    if (!selectedStart || (selectedStart && selectedEnd)) {
      setSelectedStart(clickedDate)
      setSelectedEnd(null)
    } else if (selectedStart && !selectedEnd) {
      if (clickedDate > selectedStart) {
        setSelectedEnd(clickedDate)
      } else {
        setSelectedEnd(selectedStart)
        setSelectedStart(clickedDate)
      }
    }
  }

  const nights = selectedStart && selectedEnd ? calculateNights(selectedStart, selectedEnd) : 0
  const totalPrice = nights * pricePerNight

  const events = bookings.map((booking) => ({
    title: "Booked",
    start: booking.startDate,
    end: booking.endDate,
    backgroundColor: "#8B8B6F",
    borderColor: "#8B8B6F",
  }))

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg border border-charcoal-50 p-6 text-center py-12">
          <p className="text-charcoal-200">Loading calendar...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg border border-charcoal-50 p-6 mb-8">
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          selectable={true}
          selectMirror={true}
          dateClick={handleDateClick}
          select={handleDateSelect}
          events={events}
          height="auto"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth",
          }}
          selectConstraint={{
            start: new Date().toISOString().split("T")[0],
          }}
          dayMaxEvents={true}
          weekends={true}
        />
      </div>

      {(selectedStart || selectedEnd) && (
        <div className="bg-white rounded-lg border border-charcoal-50 p-6">
          <h2 className="font-serif text-2xl font-semibold text-charcoal mb-4">
            Selected Dates
          </h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-charcoal-200 mb-1">Check-in</p>
              <p className="text-lg text-charcoal">
                {selectedStart?.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            {selectedEnd && (
              <>
                <div>
                  <p className="text-sm text-charcoal-200 mb-1">Check-out</p>
                  <p className="text-lg text-charcoal">
                    {selectedEnd.toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-charcoal-200 mb-1">Nights</p>
                  <p className="text-lg text-charcoal">{nights}</p>
                </div>
                <div>
                  <p className="text-sm text-charcoal-200 mb-1">Total Price</p>
                  <p className="text-2xl font-semibold text-charcoal">
                    {formatCurrency(totalPrice)}
                  </p>
                </div>
                <Link
                  href={`/booking?start=${selectedStart?.toISOString()}&end=${selectedEnd.toISOString()}`}
                >
                  <Button size="lg" className="w-full">
                    Continue to Booking
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

