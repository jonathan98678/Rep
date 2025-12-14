import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { HeroCarousel } from "@/components/hero-carousel"
import { prisma } from "@/lib/prisma"
import { Star } from "lucide-react"

async function getHeroImages() {
  try {
    const images = await prisma.image.findMany({
      where: {
        category: {
          in: ["EXTERIOR", "COURTYARD", "LIVING"],
        },
      },
      orderBy: { order: "asc" },
      take: 5,
    })
    return images
  } catch (error) {
    console.error("Error fetching hero images:", error)
    return []
  }
}

async function getFeaturedReviews() {
  try {
    const reviews = await prisma.review.findMany({
      where: { approved: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    })
    return reviews
  } catch (error) {
    console.error("Error fetching reviews:", error)
    return []
  }
}

export default async function HomePage() {
  const heroImages = await getHeroImages()
  const reviews = await getFeaturedReviews()

  return (
    <div className="flex flex-col">
      {/* Hero Carousel */}
      <HeroCarousel images={heroImages} />

      {/* Intro Section */}
      <section className="py-20 px-4 bg-limestone">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal mb-6">
            A Traditional Maltese Home
          </h2>
          <p className="text-lg text-charcoal-200 leading-relaxed mb-4">
            Step behind thick limestone walls into a quiet, private space that has welcomed guests for years.
          </p>
          <p className="text-lg text-charcoal-200 leading-relaxed">
            Family-run hospitality in central Mosta, where village life meets authentic heritage.
          </p>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="font-serif text-4xl font-semibold text-charcoal text-center mb-12">
            The Villa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Traditional Architecture",
                description: "Thick globigerina limestone walls, high ceilings, and stone staircases.",
              },
              {
                title: "Quiet Interior",
                description: "Peaceful courtyard and terrace, away from the street despite central location.",
              },
              {
                title: "Heritage Details",
                description: "Traditional Maltese tiles, wooden balconies, and authentic character throughout.",
              },
              {
                title: "Central Location",
                description: "Walking distance to cafés, bakeries, and the Rotunda. Easy access to all of Malta.",
              },
              {
                title: "Family Hospitality",
                description: "Personal, warm service from owners who care about your stay.",
              },
              {
                title: "Village Life",
                description: "Experience authentic Mosta, not a tourist resort. Live like a local.",
              },
            ].map((amenity, index) => (
              <div key={index} className="p-6 border border-charcoal-50 rounded-lg">
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">
                  {amenity.title}
                </h3>
                <p className="text-charcoal-200 leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Availability CTA */}
      <section className="py-20 px-4 bg-sand-50">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-semibold text-charcoal mb-6">
            Check Availability
          </h2>
          <p className="text-lg text-charcoal-200 mb-8 leading-relaxed">
            See our calendar and book your stay in this traditional Maltese home.
          </p>
          <Link href="/availability">
            <Button size="lg" className="text-lg px-8">
              View Calendar
            </Button>
          </Link>
        </div>
      </section>

      {/* Location Context */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl font-semibold text-charcoal mb-6">
                Central Mosta
              </h2>
              <p className="text-lg text-charcoal-200 leading-relaxed mb-4">
                Mosta is a central Maltese town, perfectly positioned for exploring the entire island.
              </p>
              <p className="text-lg text-charcoal-200 leading-relaxed mb-4">
                Walk to daily life: local cafés, traditional bakeries, and the famous Rotunda. This is village life, not a tourist strip.
              </p>
              <p className="text-lg text-charcoal-200 leading-relaxed">
                Despite being in the heart of the village, the villa offers a quiet, private interior behind traditional stone walls.
              </p>
              <Link href="/location" className="inline-block mt-6">
                <Button variant="outline">Learn More About Mosta</Button>
              </Link>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden border border-charcoal-50">
              <div className="absolute inset-0 bg-sand-100 flex items-center justify-center">
                <p className="text-charcoal-200">Map will be embedded here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <section className="py-20 px-4 bg-limestone-50">
          <div className="container mx-auto max-w-4xl">
            <h2 className="font-serif text-4xl font-semibold text-charcoal text-center mb-12">
              What Guests Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviews.map((review) => (
                <div key={review.id} className="p-6 bg-white border border-charcoal-50 rounded-lg">
                  <div className="flex items-center mb-4">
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
                  <p className="text-charcoal-200 mb-4 italic leading-relaxed">
                    "{review.text}"
                  </p>
                  <p className="text-sm text-charcoal-200">
                    — {review.author}, {review.country}
                  </p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/reviews">
                <Button variant="outline">Read All Reviews</Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Final Booking CTA */}
      <section className="py-20 px-4 bg-charcoal text-limestone">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6">
            Book Your Stay
          </h2>
          <p className="text-xl text-limestone-200 mb-8 leading-relaxed">
            Experience authentic Maltese heritage in the heart of Mosta village.
          </p>
          <Link href="/booking">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Start Booking
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}


