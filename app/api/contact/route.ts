import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = contactSchema.parse(body)

    // In production, you would send an email here
    // For now, we'll just log it
    console.log("Contact form submission:", data)

    // You could integrate with a service like Resend, SendGrid, etc.
    // await sendEmail({
    //   to: "owner@villamosta.com",
    //   from: "noreply@villamosta.com",
    //   subject: data.subject,
    //   text: `From: ${data.name} (${data.email})\n\n${data.message}`,
    // })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      )
    }

    console.error("Contact form error:", error)
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    )
  }
}


