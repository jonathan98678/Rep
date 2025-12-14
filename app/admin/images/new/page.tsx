"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"

const imageSchema = z.object({
  url: z.string().url("Valid URL is required"),
  altText: z.string().min(1, "Alt text is required"),
  category: z.enum(["EXTERIOR", "COURTYARD", "BEDROOM", "BATHROOM", "LIVING", "DETAILS"]),
  order: z.number().int().min(0).default(0),
})

type ImageFormData = z.infer<typeof imageSchema>

export default function NewImagePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ImageFormData>({
    resolver: zodResolver(imageSchema),
    defaultValues: {
      order: 0,
    },
  })

  const onSubmit = async (data: ImageFormData) => {
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error("Failed to upload image")
      }

      toast({
        title: "Image uploaded",
        description: "The image has been added successfully.",
      })

      router.push("/admin/images")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload image. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-semibold text-charcoal mb-2">
          Upload New Image
        </h1>
        <p className="text-charcoal-200">Add a new image to the gallery</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Image Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Label htmlFor="url">Image URL</Label>
              <Input
                id="url"
                type="url"
                {...register("url")}
                placeholder="https://example.com/image.jpg"
              />
              {errors.url && (
                <p className="text-sm text-destructive mt-1">{errors.url.message}</p>
              )}
              <p className="text-xs text-charcoal-200 mt-1">
                Upload your image to a hosting service (e.g., Cloudinary, AWS S3) and paste the URL here.
              </p>
            </div>

            <div>
              <Label htmlFor="altText">Alt Text</Label>
              <Input
                id="altText"
                {...register("altText")}
                placeholder="Description of the image"
              />
              {errors.altText && (
                <p className="text-sm text-destructive mt-1">{errors.altText.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                {...register("category")}
                className="flex h-10 w-full rounded-md border border-charcoal-50 bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="EXTERIOR">Exterior</option>
                <option value="COURTYARD">Courtyard</option>
                <option value="BEDROOM">Bedroom</option>
                <option value="BATHROOM">Bathroom</option>
                <option value="LIVING">Living</option>
                <option value="DETAILS">Details</option>
              </select>
              {errors.category && (
                <p className="text-sm text-destructive mt-1">{errors.category.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="order">Display Order</Label>
              <Input
                id="order"
                type="number"
                min="0"
                {...register("order", { valueAsNumber: true })}
              />
              {errors.order && (
                <p className="text-sm text-destructive mt-1">{errors.order.message}</p>
              )}
              <p className="text-xs text-charcoal-200 mt-1">
                Lower numbers appear first. Use 0 for default ordering.
              </p>
            </div>

            <div className="flex gap-4">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Uploading..." : "Upload Image"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


