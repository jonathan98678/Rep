import { prisma } from "@/lib/prisma"
import { Star } from "lucide-react"

async function getReviews() {
  try {
    const reviews = await prisma.review.findMany({
      where: { approved: true },
      orderBy: { createdAt: "desc" },
    })
    return reviews
  } catch (error) {
    console.error("Error fetching reviews:", error)
    return []
  }
}

function getAverageRating(reviews: Array<{ rating: number }>) {
  if (reviews.length === 0) return 0
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0)
  return (sum / reviews.length).toFixed(1)
}

const sourceLabels: Record<string, string> = {
  BOOKING: "Booking.com",
  AIRBNB: "Airbnb",
  GOOGLE: "Google",
  DIRECT: "Direct",
}

export default async function ReviewsPage() {
  const reviews = await getReviews()
  const averageRating = getAverageRating(reviews)

  return (
    <div className="min-h-screen bg-limestone py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-semibold text-charcoal mb-4">
            Guest Reviews
          </h1>
          {reviews.length > 0 && (
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center">
                <span className="font-serif text-4xl font-semibold text-charcoal mr-2">
                  {averageRating}
                </span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-6 w-6 ${
                        i < Math.round(parseFloat(averageRating))
                          ? "fill-sand-300 text-sand-300"
                          : "fill-charcoal-50 text-charcoal-50"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <span className="text-charcoal-200">
                Based on {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
              </span>
            </div>
          )}
        </div>

        {reviews.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-charcoal-200">No reviews available yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-lg border border-charcoal-50 p-6"
              >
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
                    <p className="font-semibold text-charcoal">
                      {review.author}
                    </p>
                    <p className="text-sm text-charcoal-200">
                      {review.country}
                    </p>
                  </div>
                  {review.source && (
                    <span className="text-xs px-2 py-1 bg-sand-50 text-charcoal-200 rounded">
                      {sourceLabels[review.source] || review.source}
                    </span>
                  )}
                </div>
                <p className="text-charcoal-200 leading-relaxed">
                  {review.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


