"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export default function BookingSuccessPage() {
  const searchParams = useSearchParams()
  const bookingId = searchParams.get("bookingId")
  const method = searchParams.get("method")
  const [booking, setBooking] = useState<any>(null)

  useEffect(() => {
    if (bookingId) {
      fetch(`/api/bookings?id=${bookingId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.booking) {
            setBooking(data.booking)
          }
        })
        .catch((error) => console.error("Error fetching booking:", error))
    }
  }, [bookingId])

  return (
    <div className="min-h-screen bg-limestone py-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="text-center">
          <CardContent className="pt-12 pb-12">
            <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h1 className="font-serif text-4xl font-semibold text-charcoal mb-4">
              Booking Confirmed!
            </h1>
            <p className="text-lg text-charcoal-200 mb-8">
              Thank you for your booking. We've sent a confirmation email to your address.
            </p>

            {method === "bank" && (
              <div className="bg-sand-50 border border-sand-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-charcoal-200">
                  <strong className="text-charcoal">Bank Transfer:</strong> Please complete your
                  payment via bank transfer. Instructions have been sent to your email.
                </p>
              </div>
            )}

            {booking && (
              <div className="bg-limestone-50 rounded-lg p-6 mb-8 text-left">
                <h2 className="font-serif text-xl font-semibold text-charcoal mb-4">
                  Booking Details
                </h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-charcoal-200">Booking ID:</span>
                    <span className="text-charcoal font-mono">{booking.id.slice(0, 8)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-200">Guest:</span>
                    <span className="text-charcoal">{booking.guestName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-200">Check-in:</span>
                    <span className="text-charcoal">
                      {new Date(booking.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-200">Check-out:</span>
                    <span className="text-charcoal">
                      {new Date(booking.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-200">Status:</span>
                    <span className="text-charcoal">{booking.status}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-4 justify-center">
              <Link href="/">
                <Button>Return Home</Button>
              </Link>
              <Link href="/gallery">
                <Button variant="outline">View Gallery</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


