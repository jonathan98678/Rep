import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-charcoal-50 bg-limestone-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-lg font-semibold text-charcoal mb-4">
              Villa Mosta
            </h3>
            <p className="text-sm text-charcoal-200 leading-relaxed">
              A traditional Maltese townhouse in the heart of Mosta village.
              Family-run hospitality with authentic heritage character.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-sm font-semibold text-charcoal mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/gallery" className="text-charcoal-200 hover:text-charcoal">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/availability" className="text-charcoal-200 hover:text-charcoal">
                  Availability
                </Link>
              </li>
              <li>
                <Link href="/location" className="text-charcoal-200 hover:text-charcoal">
                  Location
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-charcoal-200 hover:text-charcoal">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-sm font-semibold text-charcoal mb-4">
              Contact
            </h4>
            <p className="text-sm text-charcoal-200">
              Mosta, Malta
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-charcoal-50 text-center text-sm text-charcoal-200">
          <p>&copy; {new Date().getFullYear()} Villa Mosta. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}


