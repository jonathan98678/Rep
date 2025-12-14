import { Map } from "@/components/map"

export const metadata = {
  title: "Location - Villa Mosta",
  description: "Discover Mosta village and the central location of Villa Mosta",
}

export default function LocationPage() {
  return (
    <div className="min-h-screen bg-limestone">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-semibold text-charcoal mb-4">
            Location
          </h1>
          <p className="text-lg text-charcoal-200 max-w-2xl mx-auto">
            Central Mosta village, perfectly positioned for exploring all of Malta.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                Central Mosta
              </h2>
              <div className="space-y-4 text-charcoal-200 leading-relaxed">
                <p>
                  Mosta is a central Maltese town, perfectly positioned for exploring the entire island. 
                  Whether you want to visit Valletta, Mdina, the beaches, or the countryside, everything 
                  is within easy reach.
                </p>
                <p>
                  The villa is located in the heart of the village, walking distance to daily life: 
                  local cafés, traditional bakeries, shops, and the famous Rotunda of Mosta. This is 
                  authentic village life, not a tourist resort strip.
                </p>
                <p>
                  Despite being in the center of town, the villa offers a quiet, private interior behind 
                  traditional limestone walls. Step through the door and leave the street behind.
                </p>
              </div>
            </div>
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
                Nearby Attractions
              </h2>
              <ul className="space-y-3 text-charcoal-200">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span><strong className="text-charcoal">Rotunda of Mosta</strong> — 5 minute walk. One of Malta's most impressive churches.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span><strong className="text-charcoal">Local Cafés & Bakeries</strong> — Traditional Maltese pastizzi, ftira, and coffee.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span><strong className="text-charcoal">Valletta</strong> — 15 minutes by car or bus. Malta's capital city.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span><strong className="text-charcoal">Mdina</strong> — 20 minutes by car. The Silent City.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span><strong className="text-charcoal">Beaches</strong> — Golden Bay, Mellieha Bay, and more within 30 minutes.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span><strong className="text-charcoal">Airport</strong> — 20 minutes by car. Easy arrival and departure.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-charcoal-50 p-6 mb-12">
            <h2 className="font-serif text-2xl font-semibold text-charcoal mb-4">
              Getting Around
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold text-charcoal mb-2">By Car</h3>
                <p className="text-sm text-charcoal-200">
                  Easy parking nearby. Mosta is well-connected to all major roads.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal mb-2">By Bus</h3>
                <p className="text-sm text-charcoal-200">
                  Bus stops within walking distance. Routes to Valletta, Sliema, and more.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal mb-2">Walking</h3>
                <p className="text-sm text-charcoal-200">
                  Everything in Mosta village is within easy walking distance.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-charcoal-50 overflow-hidden">
            <Map />
          </div>
        </div>
      </div>
    </div>
  )
}


