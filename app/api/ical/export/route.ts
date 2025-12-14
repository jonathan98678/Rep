import { NextResponse } from "next/server"
import { generateICal } from "@/lib/ical-sync"

export async function GET() {
  try {
    const icalContent = await generateICal()

    return new NextResponse(icalContent, {
      headers: {
        "Content-Type": "text/calendar",
        "Content-Disposition": 'attachment; filename="villamosta.ics"',
      },
    })
  } catch (error) {
    console.error("iCal export error:", error)
    return NextResponse.json(
      { error: "Failed to export iCal" },
      { status: 500 }
    )
  }
}


