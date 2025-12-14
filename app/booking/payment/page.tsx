"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { formatCurrency } from "@/lib/utils"
// Stripe integration - uncomment when ready
// import { loadStripe } from "@stripe/stripe-js"
// const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "")

export default function PaymentPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { toast } = useToast()
  const bookingId = searchParams.get("bookingId")
  const [booking, setBooking] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "paypal" | "bank" | null>(null)

  useEffect(() => {
    if (!bookingId) {
      router.push("/booking")
      return
    }

    // Fetch booking details
    fetch(`/api/bookings?id=${bookingId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.booking) {
          setBooking(data.booking)
        } else {
          router.push("/booking")
        }
      })
      .catch((error) => {
        console.error("Error fetching booking:", error)
        router.push("/booking")
      })
      .finally(() => setLoading(false))
  }, [bookingId, router])

  const handleStripePayment = async () => {
    if (!booking || !bookingId) return

    setPaymentMethod("stripe")
    setProcessing(true)
    try {
      const response = await fetch("/api/payments/stripe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId,
          amount: booking.totalPrice,
        }),
      })

      if (!response.ok) throw new Error("Payment failed")

      const { clientSecret } = await response.json()
      
      // Redirect to Stripe Checkout or handle payment
      // For now, we'll redirect to success (in production, use Stripe Checkout)
      toast({
        title: "Redirecting to payment",
        description: "You will be redirected to complete payment.",
      })
      
      // In production, use Stripe Checkout:
      // const stripe = await stripePromise
      // if (stripe) {
      //   const { error } = await stripe.redirectToCheckout({ sessionId: clientSecret })
      //   if (error) throw error
      // }
      
      // For demo purposes, redirect to success
      setTimeout(() => {
        router.push(`/booking/success?bookingId=${bookingId}`)
      }, 1000)
    } catch (error: any) {
      toast({
        title: "Payment failed",
        description: error.message || "Something went wrong",
        variant: "destructive",
      })
      setProcessing(false)
      setPaymentMethod(null)
    }
  }

  const handlePayPalPayment = async () => {
    if (!booking || !bookingId) return

    setPaymentMethod("paypal")
    setProcessing(true)
    try {
      const response = await fetch("/api/payments/paypal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId,
          amount: booking.totalPrice,
        }),
      })

      if (!response.ok) throw new Error("Payment failed")

      const { orderId } = await response.json()
      // In production, redirect to PayPal checkout
      // For now, redirect to success
      router.push(`/booking/success?bookingId=${bookingId}`)
    } catch (error: any) {
      toast({
        title: "Payment failed",
        description: error.message || "Something went wrong",
        variant: "destructive",
      })
      setProcessing(false)
      setPaymentMethod(null)
    }
  }

  const handleBankTransfer = async () => {
    if (!booking || !bookingId) return

    setPaymentMethod("bank")
    setProcessing(true)
    try {
      // Update booking to indicate bank transfer
      const response = await fetch(`/api/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentMethod: "BANK_TRANSFER",
          paymentStatus: "PENDING",
        }),
      })

      if (!response.ok) throw new Error("Failed to update booking")

      router.push(`/booking/success?bookingId=${bookingId}&method=bank`)
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Something went wrong",
        variant: "destructive",
      })
      setProcessing(false)
      setPaymentMethod(null)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-limestone py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center">
            <p className="text-charcoal-200">Loading...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!booking) {
    return null
  }

  return (
    <div className="min-h-screen bg-limestone py-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-semibold text-charcoal mb-4">
            Complete Payment
          </h1>
          <p className="text-lg text-charcoal-200">
            Choose your preferred payment method
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Booking Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-charcoal-200">Guest:</span>
              <span className="text-charcoal">{booking.guestName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-200">Dates:</span>
              <span className="text-charcoal">
                {new Date(booking.startDate).toLocaleDateString()} -{" "}
                {new Date(booking.endDate).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-200">Guests:</span>
              <span className="text-charcoal">{booking.guests}</span>
            </div>
            <div className="pt-4 border-t border-charcoal-50 flex justify-between">
              <span className="text-lg font-semibold text-charcoal">Total:</span>
              <span className="text-2xl font-semibold text-charcoal">
                {formatCurrency(booking.totalPrice)}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleStripePayment}
              disabled={processing}
              className="w-full"
              size="lg"
            >
              {processing && paymentMethod === "stripe" ? "Processing..." : "Pay with Card (Stripe)"}
            </Button>

            <Button
              onClick={handlePayPalPayment}
              disabled={processing}
              variant="outline"
              className="w-full"
              size="lg"
            >
              {processing && paymentMethod === "paypal" ? "Processing..." : "Pay with PayPal"}
            </Button>

            <Button
              onClick={handleBankTransfer}
              disabled={processing}
              variant="outline"
              className="w-full"
              size="lg"
            >
              {processing && paymentMethod === "bank" ? "Processing..." : "Bank Transfer"}
            </Button>

            <p className="text-sm text-charcoal-200 text-center mt-4">
              Bank transfer instructions will be sent to your email after booking confirmation.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

