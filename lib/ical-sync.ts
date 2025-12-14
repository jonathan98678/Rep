import ical from "node-ical"
import { prisma } from "@/lib/prisma"
import { isDateRangeOverlapping } from "@/lib/utils"

export async function syncICal(source: "airbnb" | "booking", url: string) {
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch iCal: ${response.statusText}`)
    }

    const icalData = await response.text()
    const events = ical.parseICS(icalData)

    const bookings: Array<{
      startDate: Date
      endDate: Date
      source: string
    }> = []

    for (const key in events) {
      const event = events[key]
      if (event.type === "VEVENT" && event.start && event.end) {
        bookings.push({
          startDate: event.start as Date,
          endDate: event.end as Date,
          source: source.toUpperCase(),
        })
      }
    }

    // Create or update sync record
    const syncRecord = await prisma.iCalSync.upsert({
      where: { source },
      update: {
        lastSync: new Date(),
        syncStatus: "success",
        errorMessage: null,
      },
      create: {
        source,
        url,
        lastSync: new Date(),
        syncStatus: "success",
      },
    })

    // Check for conflicts with existing bookings
    const existingBookings = await prisma.booking.findMany({
      where: {
        status: {
          in: ["PENDING", "CONFIRMED"],
        },
      },
    })

    const conflicts: Array<{ start: Date; end: Date }> = []

    for (const booking of bookings) {
      const hasConflict = existingBookings.some((existing) =>
        isDateRangeOverlapping(
          booking.startDate,
          booking.endDate,
          new Date(existing.startDate),
          new Date(existing.endDate)
        )
      )

      if (hasConflict) {
        conflicts.push({
          start: booking.startDate,
          end: booking.endDate,
        })
      }
    }

    return {
      success: true,
      bookingsCount: bookings.length,
      conflictsCount: conflicts.length,
      conflicts,
    }
  } catch (error) {
    console.error(`iCal sync error for ${source}:`, error)

    await prisma.iCalSync.upsert({
      where: { source },
      update: {
        lastSync: new Date(),
        syncStatus: "error",
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      },
      create: {
        source,
        url,
        lastSync: new Date(),
        syncStatus: "error",
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      },
    })

    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

export async function generateICal() {
  try {
    const bookings = await prisma.booking.findMany({
      where: {
        status: {
          in: ["CONFIRMED"],
        },
      },
      select: {
        startDate: true,
        endDate: true,
        guestName: true,
      },
    })

    // Generate iCal format
    let icalContent = "BEGIN:VCALENDAR\n"
    icalContent += "VERSION:2.0\n"
    icalContent += "PRODID:-//Villa Mosta//Booking System//EN\n"
    icalContent += "CALSCALE:GREGORIAN\n"

    for (const booking of bookings) {
      icalContent += "BEGIN:VEVENT\n"
      icalContent += `DTSTART:${formatDateForICal(booking.startDate)}\n`
      icalContent += `DTEND:${formatDateForICal(booking.endDate)}\n`
      icalContent += `SUMMARY:Booked - ${booking.guestName}\n`
      icalContent += "END:VEVENT\n"
    }

    icalContent += "END:VCALENDAR\n"

    return icalContent
  } catch (error) {
    console.error("Error generating iCal:", error)
    throw error
  }
}

function formatDateForICal(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
}


