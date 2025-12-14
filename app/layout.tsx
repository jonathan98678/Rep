import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Villa Mosta - Traditional Maltese Townhouse in Central Mosta",
  description: "Experience authentic Maltese heritage in a traditional townhouse. Family-run hospitality in the heart of Mosta village.",
  keywords: ["Villa Mosta", "Malta", "Mosta", "traditional", "townhouse", "heritage", "accommodation"],
  openGraph: {
    title: "Villa Mosta - Traditional Maltese Townhouse",
    description: "Experience authentic Maltese heritage in a traditional townhouse.",
    type: "website",
    locale: "en_MT",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Villa Mosta",
              "description": "Traditional Maltese townhouse accommodation in central Mosta",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Mosta",
                "addressCountry": "MT"
              },
              "url": "https://villamosta.com"
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  )
}


