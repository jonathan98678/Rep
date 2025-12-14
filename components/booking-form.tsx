"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate, formatCurrency, calculateNights } from "@/lib/utils"
import { useToast } from "@/components/ui/use-toast"

const bookingSchema = z.object({
  guestName: z.string().min(2, "Name is required"),
  guestEmail: z.string().email("Valid email is required"),
  guests: z.number().min(1).max(8),
  notes: z.string().optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

interface BookingFormProps {
  initialStartDate?: string
  initialEndDate?: string
}

export function BookingForm({ initialStartDate, initialEndDate }: BookingFormProps) {
  const { toast } = useToast()
  const [startDate, setStartDate] = useState<Date | null>(
    initialStartDate ? new Date(initialStartDate) : null
  )
  const [endDate, setEndDate] = useState<Date | null>(
    initialEndDate ? new Date(initialEndDate) : null
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      guests: 2,
    },
  })

  const [pricePerNight, setPricePerNight] = useState(80)
  const [bookingId, setBookingId] = useState<string | null>(null)

  useEffect(() => {
    // Fetch price for selected dates
    if (startDate && endDate) {
      fetch(`/api/availability?start=${startDate.toISOString()}&end=${endDate.toISOString()}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.pricePerNight) {
            setPricePerNight(data.pricePerNight)
          }
        })
        .catch((error) => console.error("Error fetching price:", error))
    }
  }, [startDate, endDate])

  const nights = startDate && endDate ? calculateNights(startDate, endDate) : 0
  const totalPrice = nights * pricePerNight

  const onSubmit = async (data: BookingFormData) => {
    if (!startDate || !endDate) {
      toast({
        title: "Please select dates",
        description: "You need to select check-in and check-out dates.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
          totalPrice,
        }),
      })

      if (!response.ok) {
        throw new Error("Booking failed")
      }

      const result = await response.json()
      
      if (result.booking) {
        setBookingId(result.booking.id)
        // Redirect to payment page
        window.location.href = `/booking/payment?bookingId=${result.booking.id}`
      } else {
        toast({
          title: "Booking submitted",
          description: "Your booking request has been received. We'll confirm shortly.",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Guest Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <Label htmlFor="guestName">Full Name</Label>
                <Input
                  id="guestName"
                  {...register("guestName")}
                  placeholder="John Smith"
                />
                {errors.guestName && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.guestName.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="guestEmail">Email</Label>
                <Input
                  id="guestEmail"
                  type="email"
                  {...register("guestEmail")}
                  placeholder="john@example.com"
                />
                {errors.guestEmail && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.guestEmail.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="guests">Number of Guests</Label>
                <Input
                  id="guests"
                  type="number"
                  min="1"
                  max="8"
                  {...register("guests", { valueAsNumber: true })}
                />
                {errors.guests && (
                  <p className="text-sm text-destructive mt-1">
                    {errors.guests.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="notes">Special Requests (Optional)</Label>
                <textarea
                  id="notes"
                  {...register("notes")}
                  className="flex min-h-[80px] w-full rounded-md border border-charcoal-50 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  placeholder="Any special requests or notes..."
                />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Processing..." : "Continue to Payment"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>Booking Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {startDate && (
              <div>
                <p className="text-sm text-charcoal-200">Check-in</p>
                <p className="text-lg text-charcoal">{formatDate(startDate)}</p>
              </div>
            )}
            {endDate && (
              <div>
                <p className="text-sm text-charcoal-200">Check-out</p>
                <p className="text-lg text-charcoal">{formatDate(endDate)}</p>
              </div>
            )}
            {nights > 0 && (
              <>
                <div>
                  <p className="text-sm text-charcoal-200">Nights</p>
                  <p className="text-lg text-charcoal">{nights}</p>
                </div>
                <div>
                  <p className="text-sm text-charcoal-200">Price per night</p>
                  <p className="text-lg text-charcoal">{formatCurrency(pricePerNight)}</p>
                </div>
                <div className="pt-4 border-t border-charcoal-50">
                  <p className="text-sm text-charcoal-200">Total</p>
                  <p className="text-2xl font-semibold text-charcoal">
                    {formatCurrency(totalPrice)}
                  </p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

