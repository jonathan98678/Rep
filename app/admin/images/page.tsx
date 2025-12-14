import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

async function getImages() {
  return await prisma.image.findMany({
    orderBy: [
      { category: "asc" },
      { order: "asc" },
    ],
  })
}

const categoryLabels: Record<string, string> = {
  EXTERIOR: "Exterior",
  COURTYARD: "Courtyard",
  BEDROOM: "Bedroom",
  BATHROOM: "Bathroom",
  LIVING: "Living",
  DETAILS: "Details",
}

export default async function AdminImagesPage() {
  const images = await getImages()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-4xl font-semibold text-charcoal mb-2">
            Images
          </h1>
          <p className="text-charcoal-200">Manage property images</p>
        </div>
        <Link href="/admin/images/new">
          <Button>Upload Image</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <Card key={image.id}>
            <div className="relative aspect-video">
              <Image
                src={image.url}
                alt={image.altText}
                fill
                className="object-cover rounded-t-lg"
              />
            </div>
            <CardContent className="p-4">
              <p className="text-sm font-semibold text-charcoal mb-1">
                {categoryLabels[image.category] || image.category}
              </p>
              <p className="text-sm text-charcoal-200 mb-4">{image.altText}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-charcoal-200">Order: {image.order}</span>
                <Button variant="ghost" size="sm">
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {images.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-charcoal-200 mb-4">No images uploaded yet</p>
            <Link href="/admin/images/new">
              <Button>Upload Your First Image</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}


