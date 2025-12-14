import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { z } from "zod"

const imageSchema = z.object({
  url: z.string().url(),
  altText: z.string().min(1),
  category: z.enum(["EXTERIOR", "COURTYARD", "BEDROOM", "BATHROOM", "LIVING", "DETAILS"]),
  order: z.number().int().default(0),
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const data = imageSchema.parse(body)

    const image = await prisma.image.create({
      data,
    })

    return NextResponse.json({ image }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      )
    }

    console.error("Image creation error:", error)
    return NextResponse.json(
      { error: "Failed to create image" },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const images = await prisma.image.findMany({
      orderBy: [
        { category: "asc" },
        { order: "asc" },
      ],
    })

    return NextResponse.json({ images })
  } catch (error) {
    console.error("Error fetching images:", error)
    return NextResponse.json(
      { error: "Failed to fetch images" },
      { status: 500 }
    )
  }
}


