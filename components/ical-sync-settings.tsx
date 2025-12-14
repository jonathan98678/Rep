"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"

export function ICalSyncSettings() {
  const { toast } = useToast()
  const [airbnbUrl, setAirbnbUrl] = useState("")
  const [bookingUrl, setBookingUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Fetch current sync settings
    fetch("/api/ical/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.airbnb) setAirbnbUrl(data.airbnb.url || "")
        if (data.booking) setBookingUrl(data.booking.url || "")
      })
      .catch((error) => console.error("Error fetching settings:", error))
  }, [])

  const handleSync = async (source: "airbnb" | "booking", url: string) => {
    if (!url) {
      toast({
        title: "URL required",
        description: "Please enter an iCal URL",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("/api/ical/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source, url }),
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "Sync successful",
          description: `Imported ${result.bookingsCount} bookings from ${source}`,
        })
      } else {
        toast({
          title: "Sync failed",
          description: result.error || "Failed to sync",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Label htmlFor="airbnb-url">Airbnb iCal URL</Label>
        <div className="flex gap-2 mt-2">
          <Input
            id="airbnb-url"
            value={airbnbUrl}
            onChange={(e) => setAirbnbUrl(e.target.value)}
            placeholder="https://..."
          />
          <Button
            onClick={() => handleSync("airbnb", airbnbUrl)}
            disabled={isLoading}
          >
            Sync
          </Button>
        </div>
      </div>

      <div>
        <Label htmlFor="booking-url">Booking.com iCal URL</Label>
        <div className="flex gap-2 mt-2">
          <Input
            id="booking-url"
            value={bookingUrl}
            onChange={(e) => setBookingUrl(e.target.value)}
            placeholder="https://..."
          />
          <Button
            onClick={() => handleSync("booking", bookingUrl)}
            disabled={isLoading}
          >
            Sync
          </Button>
        </div>
      </div>

      <div className="pt-4 border-t border-charcoal-50">
        <p className="text-sm text-charcoal-200 mb-2">
          Export availability as iCal:
        </p>
        <a href="/api/ical/export" download>
          <Button variant="outline">Download iCal</Button>
        </a>
      </div>
    </div>
  )
}

