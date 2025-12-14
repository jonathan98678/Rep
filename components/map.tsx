"use client"

import { useEffect, useRef } from "react"

export function Map() {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mapRef.current) return

    // Google Maps will be embedded here
    // For now, show a placeholder
    const iframe = document.createElement("iframe")
    iframe.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3230.123456789!2d14.4256!3d35.9096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDU0JzM0LjYiTiAxNMKwMjUnMzIuMiJF!5e0!3m2!1sen!2smt!4v1234567890123!5m2!1sen!2smt"
    iframe.width = "100%"
    iframe.height = "450"
    iframe.style.border = "0"
    iframe.allowFullScreen = true
    iframe.loading = "lazy"
    iframe.referrerPolicy = "no-referrer-when-downgrade"
    
    mapRef.current.appendChild(iframe)

    return () => {
      if (mapRef.current && mapRef.current.contains(iframe)) {
        mapRef.current.removeChild(iframe)
      }
    }
  }, [])

  return (
    <div ref={mapRef} className="w-full h-[450px] bg-sand-100 flex items-center justify-center">
      <p className="text-charcoal-200">Loading map...</p>
    </div>
  )
}


