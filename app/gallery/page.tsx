import Image from "next/image"
import { prisma } from "@/lib/prisma"
import { GalleryGrid } from "@/components/gallery-grid"

async function getImages() {
  try {
    const images = await prisma.image.findMany({
      orderBy: [
        { category: "asc" },
        { order: "asc" },
      ],
    })
    return images
  } catch (error) {
    console.error("Error fetching images:", error)
    return []
  }
}

const categoryLabels: Record<string, string> = {
  EXTERIOR: "Exterior & Facade",
  COURTYARD: "Courtyard & Terrace",
  BEDROOM: "Bedrooms",
  BATHROOM: "Bathrooms",
  LIVING: "Living Areas",
  DETAILS: "Architectural Details",
}

export default async function GalleryPage() {
  const images = await getImages()

  const imagesByCategory = images.reduce((acc, image) => {
    const category = image.category
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(image)
    return acc
  }, {} as Record<string, typeof images>)

  return (
    <div className="min-h-screen bg-limestone">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-semibold text-charcoal mb-4">
            Gallery
          </h1>
          <p className="text-lg text-charcoal-200 max-w-2xl mx-auto">
            Explore the traditional architecture, quiet interiors, and heritage details of Villa Mosta.
          </p>
        </div>

        {Object.keys(imagesByCategory).length === 0 ? (
          <div className="text-center py-20">
            <p className="text-charcoal-200">No images available yet.</p>
          </div>
        ) : (
          <div className="space-y-16">
            {Object.entries(imagesByCategory).map(([category, categoryImages]) => (
              <div key={category}>
                <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                  {categoryLabels[category] || category}
                </h2>
                <GalleryGrid images={categoryImages} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}


