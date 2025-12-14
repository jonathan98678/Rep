import { NextRequest, NextResponse } from "next/server"
import { syncICal } from "@/lib/ical-sync"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { source, url } = await request.json()

    if (!source || !url || (source !== "airbnb" && source !== "booking")) {
      return NextResponse.json(
        { error: "Invalid source or URL" },
        { status: 400 }
      )
    }

    const result = await syncICal(source, url)

    return NextResponse.json(result)
  } catch (error) {
    console.error("iCal sync API error:", error)
    return NextResponse.json(
      { error: "Failed to sync iCal" },
      { status: 500 }
    )
  }
}


