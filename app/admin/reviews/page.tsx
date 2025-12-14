import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

async function getReviews() {
  return await prisma.review.findMany({
    orderBy: { createdAt: "desc" },
  })
}

const sourceLabels: Record<string, string> = {
  BOOKING: "Booking.com",
  AIRBNB: "Airbnb",
  GOOGLE: "Google",
  DIRECT: "Direct",
}

export default async function AdminReviewsPage() {
  const reviews = await getReviews()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-semibold text-charcoal mb-2">
          Reviews
        </h1>
        <p className="text-charcoal-200">Manage guest reviews and testimonials</p>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating
                            ? "fill-sand-300 text-sand-300"
                            : "fill-charcoal-50 text-charcoal-50"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="font-semibold text-charcoal">{review.author}</p>
                  <p className="text-sm text-charcoal-200">{review.country}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs px-2 py-1 bg-sand-50 text-charcoal-200 rounded">
                    {sourceLabels[review.source] || review.source}
                  </span>
                  <p className="text-xs text-charcoal-200 mt-2">
                    {review.approved ? (
                      <span className="text-green-600">Approved</span>
                    ) : (
                      <span className="text-yellow-600">Pending</span>
                    )}
                  </p>
                </div>
              </div>
              <p className="text-charcoal-200 leading-relaxed mb-4">{review.text}</p>
              <div className="flex items-center space-x-2">
                {!review.approved && (
                  <Button size="sm" variant="outline">
                    Approve
                  </Button>
                )}
                <Button size="sm" variant="ghost">
                  Edit
                </Button>
                <Button size="sm" variant="ghost" className="text-destructive">
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {reviews.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-charcoal-200">No reviews yet</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}


