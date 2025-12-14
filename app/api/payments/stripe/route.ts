import { NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { prisma } from "@/lib/prisma"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20.acacia",
})

export async function POST(request: NextRequest) {
  try {
    const { bookingId, amount } = await request.json()

    if (!bookingId || !amount) {
      return NextResponse.json(
        { error: "Booking ID and amount are required" },
        { status: 400 }
      )
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
    })

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      )
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: "eur",
      metadata: {
        bookingId,
      },
    })

    // Update booking with Stripe payment ID
    await prisma.booking.update({
      where: { id: bookingId },
      data: {
        stripePaymentId: paymentIntent.id,
        paymentMethod: "STRIPE",
      },
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
    })
  } catch (error) {
    console.error("Stripe payment error:", error)
    return NextResponse.json(
      { error: "Failed to create payment" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const paymentIntentId = searchParams.get("payment_intent")

    if (!paymentIntentId) {
      return NextResponse.json(
        { error: "Payment intent ID is required" },
        { status: 400 }
      )
    }

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)

    if (paymentIntent.status === "succeeded") {
      const booking = await prisma.booking.findFirst({
        where: { stripePaymentId: paymentIntentId },
      })

      if (booking) {
        await prisma.booking.update({
          where: { id: booking.id },
          data: {
            paymentStatus: "PAID",
            status: "CONFIRMED",
          },
        })

        await prisma.payment.create({
          data: {
            bookingId: booking.id,
            amount: paymentIntent.amount / 100,
            method: "STRIPE",
            status: "PAID",
            transactionId: paymentIntent.id,
          },
        })

        // Track analytics
        await prisma.analytics.create({
          data: {
            eventType: "booking_complete",
            path: "/booking",
            metadata: {
              bookingId: booking.id,
              paymentMethod: "stripe",
            },
          },
        })
      }
    }

    return NextResponse.json({
      status: paymentIntent.status,
      bookingId: paymentIntent.metadata.bookingId,
    })
  } catch (error) {
    console.error("Stripe payment verification error:", error)
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 }
    )
  }
}


