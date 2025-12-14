import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate, formatCurrency } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import Link from "next/link"

async function getBookings() {
  return await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      payments: true,
    },
  })
}

export default async function AdminBookingsPage() {
  const bookings = await getBookings()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-4xl font-semibold text-charcoal mb-2">
            Bookings
          </h1>
          <p className="text-charcoal-200">Manage all bookings</p>
        </div>
        <Link href="/admin/bookings/new">
          <Button>New Booking</Button>
        </Link>
      </div>

      <Card>
        <CardContent className="p-0">
          {bookings.length === 0 ? (
            <div className="p-8 text-center text-charcoal-200">
              No bookings yet
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-charcoal-50">
                  <tr>
                    <th className="text-left p-4 text-sm font-semibold text-charcoal">
                      Guest
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-charcoal">
                      Dates
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-charcoal">
                      Guests
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-charcoal">
                      Amount
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-charcoal">
                      Status
                    </th>
                    <th className="text-left p-4 text-sm font-semibold text-charcoal">
                      Payment
                    </th>
                    <th className="text-right p-4 text-sm font-semibold text-charcoal">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-charcoal-50 hover:bg-limestone-50">
                      <td className="p-4">
                        <div>
                          <p className="font-semibold text-charcoal">{booking.guestName}</p>
                          <p className="text-sm text-charcoal-200">{booking.guestEmail}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-sm">
                          <p className="text-charcoal">{formatDate(booking.startDate)}</p>
                          <p className="text-charcoal-200">to {formatDate(booking.endDate)}</p>
                        </div>
                      </td>
                      <td className="p-4 text-charcoal">{booking.guests}</td>
                      <td className="p-4 font-semibold text-charcoal">
                        {formatCurrency(booking.totalPrice)}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                          booking.status === "CONFIRMED"
                            ? "bg-green-100 text-green-800"
                            : booking.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-gray-100 text-gray-800"
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                          booking.paymentStatus === "PAID"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}>
                          {booking.paymentStatus}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <Link href={`/admin/bookings/${booking.id}`}>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}


