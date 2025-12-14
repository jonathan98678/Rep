# Villa Mosta Booking Website

A production-grade booking website for Villa Mosta, a traditional Maltese townhouse in central Mosta, Malta.

## Features

- **Authentic Heritage Design** - Editorial, architectural design reflecting Maltese character
- **Full Booking System** - Calendar-based availability, booking flow, and payment processing
- **iCal Sync** - Import bookings from Airbnb and Booking.com, export availability
- **Payment Integration** - Stripe and PayPal support
- **Admin Dashboard** - Complete management system for bookings, images, reviews, and settings
- **Image Gallery** - Categorized image management with lightbox
- **Reviews System** - Guest testimonials with ratings and source tracking
- **SEO Optimized** - Schema.org markup and proper metadata

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS** with custom heritage color palette
- **shadcn/ui** components
- **Prisma** with PostgreSQL
- **NextAuth** for authentication
- **Stripe** and **PayPal** for payments
- **FullCalendar.js** for calendar views
- **node-ical** for iCal sync

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Stripe account (for payments)
- PayPal account (optional)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd "Website for Villa Mosta"
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env` file in the root directory:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/villa_mosta?schema=public"

# NextAuth
NEXTAUTH_URL=http://localhost:4000
NEXTAUTH_SECRET=your-secret-key-here

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# PayPal (optional)
PAYPAL_CLIENT_ID=your-paypal-client-id
PAYPAL_CLIENT_SECRET=your-paypal-client-secret

# iCal Sync (optional)
AIRBNB_ICAL_URL=https://...
BOOKING_ICAL_URL=https://...
```

4. Set up the database
```bash
npx prisma generate
npx prisma db push
```

5. Create an admin user
You'll need to create an admin user directly in the database or via Prisma Studio:
```bash
npx prisma studio
```

Or use a seed script to create a default admin:
```bash
npm run db:seed
```

6. Run the development server
```bash
npm run dev
```

Open [http://localhost:4000](http://localhost:4000) to see the site.

## Admin Access

- Admin login: `/admin/login`
- Default admin credentials (change after first login):
  - Email: admin@villamosta.com
  - Password: (set via seed script or database)

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── admin/             # Admin dashboard pages
│   ├── gallery/           # Gallery page
│   ├── availability/      # Availability calendar
│   ├── booking/           # Booking flow
│   ├── location/          # Location page
│   ├── reviews/           # Reviews page
│   └── contact/           # Contact page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── ...               # Custom components
├── lib/                  # Utility functions
│   ├── prisma.ts         # Prisma client
│   ├── auth.ts           # NextAuth configuration
│   ├── ical-sync.ts      # iCal sync logic
│   └── utils.ts          # Helper functions
├── prisma/               # Prisma schema
└── types/                # TypeScript type definitions
```

## Key Features

### Booking System
- Date selection with overlap protection
- Guest information collection
- Payment processing (Stripe/PayPal)
- Booking status management
- Blackout dates support
- Seasonal pricing rules

### iCal Sync
- Import bookings from external sources (Airbnb, Booking.com)
- Export availability calendar
- Automatic conflict detection
- Scheduled sync support

### Admin Dashboard
- Booking management and calendar view
- Image upload and organization
- Review moderation
- Pricing and blackout date management
- Analytics tracking
- iCal sync configuration

### Design System
- Heritage-inspired color palette (limestone, sand, olive, charcoal, wood)
- Serif headings (Playfair Display) for heritage feel
- Clean sans-serif body text (Inter)
- Editorial, architectural layout
- Calm, respectful tone

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Railway
- Render
- DigitalOcean App Platform
- AWS Amplify

Make sure to:
- Set up PostgreSQL database
- Configure all environment variables
- Run database migrations: `npx prisma db push`
- Set up Stripe webhooks (if using)

## Database Schema

Key models:
- **User** - Admin users
- **Booking** - Guest bookings
- **Image** - Property images
- **Review** - Guest reviews
- **Payment** - Payment records
- **PriceRule** - Seasonal pricing
- **BlackoutDate** - Blocked dates
- **ICalSync** - iCal sync configuration
- **Analytics** - Event tracking

## Customization

### Colors
Edit `tailwind.config.ts` to adjust the heritage color palette.

### Content
- Update homepage content in `app/page.tsx`
- Modify location description in `app/location/page.tsx`
- Customize amenities in homepage sections

### Images
Upload images via admin dashboard or directly to your storage solution.

## Support

For issues or questions, please contact the development team.

## License

Proprietary - Villa Mosta

