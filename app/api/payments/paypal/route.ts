import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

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

    // In production, you would create a PayPal order here
    // This is a simplified version
    const paypalOrderId = `PAYPAL_${Date.now()}`

    await prisma.booking.update({
      where: { id: bookingId },
      data: {
        paypalPaymentId: paypalOrderId,
        paymentMethod: "PAYPAL",
      },
    })

    return NextResponse.json({
      orderId: paypalOrderId,
      // In production, return the PayPal order creation response
    })
  } catch (error) {
    console.error("PayPal payment error:", error)
    return NextResponse.json(
      { error: "Failed to create PayPal payment" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const orderId = searchParams.get("orderId")

    if (!orderId) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 400 }
      )
    }

    // In production, verify the PayPal order here
    // For now, we'll just update the booking status
    const booking = await prisma.booking.findFirst({
      where: { paypalPaymentId: orderId },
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
          amount: booking.totalPrice,
          method: "PAYPAL",
          status: "PAID",
          transactionId: orderId,
        },
      })

      // Track analytics
      await prisma.analytics.create({
        data: {
          eventType: "booking_complete",
          path: "/booking",
          metadata: {
            bookingId: booking.id,
            paymentMethod: "paypal",
          },
        },
      })
    }

    return NextResponse.json({
      success: true,
      bookingId: booking?.id,
    })
  } catch (error) {
    console.error("PayPal payment verification error:", error)
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 }
    )
  }
}


