"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const adminNavItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/calendar", label: "Calendar" },
  { href: "/admin/images", label: "Images" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/settings", label: "Settings" },
]

export function AdminNavbar() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-charcoal-50 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/admin" className="font-serif text-xl font-semibold text-charcoal">
              Admin
            </Link>
            <div className="hidden md:flex items-center space-x-4">
              {adminNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-charcoal-300",
                    pathname === item.href
                      ? "text-charcoal font-semibold"
                      : "text-charcoal-200"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-sm text-charcoal-200 hover:text-charcoal">
              View Site
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}


