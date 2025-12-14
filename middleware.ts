import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    // Allow access to admin routes only for authenticated admins
    if (req.nextUrl.pathname.startsWith("/admin") && req.nextUrl.pathname !== "/admin/login") {
      const token = req.nextauth.token
      if (!token || token.role !== "ADMIN") {
        return NextResponse.redirect(new URL("/admin/login", req.url))
      }
    }
    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Allow public access to non-admin routes
        if (!req.nextUrl.pathname.startsWith("/admin")) {
          return true
        }
        // Allow access to login page
        if (req.nextUrl.pathname === "/admin/login") {
          return true
        }
        // Require admin role for admin routes
        return token?.role === "ADMIN"
      },
    },
  }
)

export const config = {
  matcher: ["/admin/:path*"],
}

