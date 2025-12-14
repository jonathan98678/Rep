import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { z } from "zod"
import { isDateRangeOverlapping } from "@/lib/utils"

const bookingSchema = z.object({
  guestName: z.string().min(2),
  guestEmail: z.string().email(),
  guests: z.number().min(1).max(8),
  startDate: z.string(),
  endDate: z.string(),
  totalPrice: z.number(),
  notes: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = bookingSchema.parse(body)

    const startDate = new Date(data.startDate)
    const endDate = new Date(data.endDate)

    // Check for overlapping bookings
    const existingBookings = await prisma.booking.findMany({
      where: {
        status: {
          in: ["PENDING", "CONFIRMED"],
        },
      },
    })

    const hasOverlap = existingBookings.some((booking) =>
      isDateRangeOverlapping(
        startDate,
        endDate,
        new Date(booking.startDate),
        new Date(booking.endDate)
      )
    )

    if (hasOverlap) {
      return NextResponse.json(
        { error: "Selected dates are not available" },
        { status: 400 }
      )
    }

    // Check blackout dates
    const blackouts = await prisma.blackoutDate.findMany({
      where: {
        startDate: { lte: endDate },
        endDate: { gte: startDate },
      },
    })

    if (blackouts.length > 0) {
      return NextResponse.json(
        { error: "Selected dates are blocked" },
        { status: 400 }
      )
    }

    const booking = await prisma.booking.create({
      data: {
        startDate,
        endDate,
        guestName: data.guestName,
        guestEmail: data.guestEmail,
        guests: data.guests,
        totalPrice: data.totalPrice,
        status: "PENDING",
        paymentStatus: "PENDING",
        notes: data.notes,
      },
    })

    // Track analytics
    await prisma.analytics.create({
      data: {
        eventType: "booking_start",
        path: "/booking",
        metadata: {
          bookingId: booking.id,
        },
      },
    })

    return NextResponse.json({ booking }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      )
    }

    console.error("Booking error:", error)
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const start = searchParams.get("start")
    const end = searchParams.get("end")
    const id = searchParams.get("id")

    if (id) {
      const booking = await prisma.booking.findUnique({
        where: { id },
        include: {
          payments: true,
        },
      })
      return NextResponse.json({ booking })
    }

    const bookings = await prisma.booking.findMany({
      where: {
        ...(start && end
          ? {
              OR: [
                {
                  startDate: { lte: new Date(end) },
                  endDate: { gte: new Date(start) },
                },
              ],
            }
          : {}),
        status: {
          in: ["PENDING", "CONFIRMED"],
        },
      },
      orderBy: { startDate: "asc" },
    })

    return NextResponse.json({ bookings })
  } catch (error) {
    console.error("Error fetching bookings:", error)
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    )
  }
}

