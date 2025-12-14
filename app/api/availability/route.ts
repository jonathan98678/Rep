import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { isDateRangeOverlapping } from "@/lib/utils"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const start = searchParams.get("start")
    const end = searchParams.get("end")

    if (!start || !end) {
      return NextResponse.json(
        { error: "Start and end dates are required" },
        { status: 400 }
      )
    }

    const startDate = new Date(start)
    const endDate = new Date(end)

    // Get all bookings that overlap with the requested dates
    const bookings = await prisma.booking.findMany({
      where: {
        status: {
          in: ["PENDING", "CONFIRMED"],
        },
      },
    })

    const blackouts = await prisma.blackoutDate.findMany({
      where: {
        startDate: { lte: endDate },
        endDate: { gte: startDate },
      },
    })

    const hasBookingOverlap = bookings.some((booking) =>
      isDateRangeOverlapping(
        startDate,
        endDate,
        new Date(booking.startDate),
        new Date(booking.endDate)
      )
    )

    const hasBlackout = blackouts.length > 0

    const available = !hasBookingOverlap && !hasBlackout

    // Get price for the date range
    const priceRules = await prisma.priceRule.findMany({
      where: {
        active: true,
        startDate: { lte: endDate },
        endDate: { gte: startDate },
      },
      orderBy: { pricePerNight: "asc" },
    })

    const defaultPrice = 80 // Default price per night
    const pricePerNight = priceRules.length > 0 ? priceRules[0].pricePerNight : defaultPrice

    return NextResponse.json({
      available,
      pricePerNight,
      hasBookingOverlap,
      hasBlackout,
    })
  } catch (error) {
    console.error("Availability check error:", error)
    return NextResponse.json(
      { error: "Failed to check availability" },
      { status: 500 }
    )
  }
}


