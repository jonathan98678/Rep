import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatDate, formatCurrency } from "@/lib/utils"
import Link from "next/link"
import { notFound } from "next/navigation"

async function getBooking(id: string) {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        payments: true,
      },
    })
    return booking
  } catch (error) {
    console.error("Error fetching booking:", error)
    return null
  }
}

export default async function BookingDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const booking = await getBooking(params.id)

  if (!booking) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/admin/bookings">
          <Button variant="ghost" className="mb-4">
            ← Back to Bookings
          </Button>
        </Link>
        <h1 className="font-serif text-4xl font-semibold text-charcoal mb-2">
          Booking Details
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Guest Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-charcoal-200 mb-1">Name</p>
              <p className="text-lg text-charcoal">{booking.guestName}</p>
            </div>
            <div>
              <p className="text-sm text-charcoal-200 mb-1">Email</p>
              <p className="text-lg text-charcoal">{booking.guestEmail}</p>
            </div>
            <div>
              <p className="text-sm text-charcoal-200 mb-1">Number of Guests</p>
              <p className="text-lg text-charcoal">{booking.guests}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Booking Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-charcoal-200 mb-1">Check-in</p>
              <p className="text-lg text-charcoal">{formatDate(booking.startDate)}</p>
            </div>
            <div>
              <p className="text-sm text-charcoal-200 mb-1">Check-out</p>
              <p className="text-lg text-charcoal">{formatDate(booking.endDate)}</p>
            </div>
            <div>
              <p className="text-sm text-charcoal-200 mb-1">Status</p>
              <span
                className={`inline-flex px-3 py-1 rounded text-sm font-medium ${
                  booking.status === "CONFIRMED"
                    ? "bg-green-100 text-green-800"
                    : booking.status === "PENDING"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {booking.status}
              </span>
            </div>
            <div>
              <p className="text-sm text-charcoal-200 mb-1">Total Price</p>
              <p className="text-2xl font-semibold text-charcoal">
                {formatCurrency(booking.totalPrice)}
              </p>
            </div>
          </CardContent>
        </Card>

        {booking.notes && (
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Special Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-charcoal-200">{booking.notes}</p>
            </CardContent>
          </Card>
        )}

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Payment Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-charcoal-200 mb-1">Payment Status</p>
              <span
                className={`inline-flex px-3 py-1 rounded text-sm font-medium ${
                  booking.paymentStatus === "PAID"
                    ? "bg-green-100 text-green-800"
                    : "bg-yellow-100 text-yellow-800"
                }`}
              >
                {booking.paymentStatus}
              </span>
            </div>
            {booking.paymentMethod && (
              <div>
                <p className="text-sm text-charcoal-200 mb-1">Payment Method</p>
                <p className="text-lg text-charcoal">{booking.paymentMethod}</p>
              </div>
            )}
            {booking.payments.length > 0 && (
              <div>
                <p className="text-sm text-charcoal-200 mb-2">Payment History</p>
                <div className="space-y-2">
                  {booking.payments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex justify-between items-center p-3 bg-limestone-50 rounded"
                    >
                      <div>
                        <p className="text-sm font-medium text-charcoal">
                          {formatCurrency(payment.amount)} via {payment.method}
                        </p>
                        <p className="text-xs text-charcoal-200">
                          {new Date(payment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          payment.status === "PAID"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {payment.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


