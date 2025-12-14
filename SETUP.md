# Villa Mosta - Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Database**
   - Create a PostgreSQL database
   - Update `.env` with your `DATABASE_URL`
   - Run migrations:
     ```bash
     npx prisma generate
     npx prisma db push
     ```

3. **Seed Initial Data**
   ```bash
   npm run db:seed
   ```
   This creates:
   - Admin user: `admin@villamosta.com` / `admin123` (change immediately!)
   - Sample review
   - Default price rule

4. **Configure Environment**
   Copy `.env.example` to `.env` and fill in:
   - Database URL
   - NextAuth secret (generate with: `openssl rand -base64 32`)
   - Stripe keys (get from Stripe dashboard)
   - PayPal credentials (optional)
   - iCal URLs (optional, for Airbnb/Booking.com sync)

5. **Run Development Server**
   ```bash
   npm run dev
   ```

6. **Access Admin Dashboard**
   - Go to: `http://localhost:4000/admin/login`
   - Login with: `admin@villamosta.com` / `admin123`
   - **IMPORTANT**: Change password immediately!

## Image Upload

Images can be uploaded via:
1. Admin dashboard → Images → Upload Image
2. Or directly via API: `POST /api/images`

Images should be hosted on:
- Cloud storage (AWS S3, Cloudinary, etc.)
- CDN
- Or your own server

Update image URLs in the database after uploading.

## iCal Sync Setup

1. Get iCal URLs from:
   - Airbnb: Settings → Calendar → Export calendar
   - Booking.com: Extranet → Calendar → Export

2. In Admin Dashboard → Settings:
   - Enter Airbnb iCal URL
   - Enter Booking.com iCal URL
   - Click "Sync" for each

3. Set up automatic sync (optional):
   - Use cron job or scheduled task
   - Run: `tsx scripts/sync-ical.ts` every 30-60 minutes

## Payment Setup

### Stripe
1. Create Stripe account
2. Get API keys from dashboard
3. Add to `.env`:
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`
4. Set up webhook (optional, for payment confirmations)

### PayPal
1. Create PayPal app
2. Get client ID and secret
3. Add to `.env`:
   - `PAYPAL_CLIENT_ID`
   - `PAYPAL_CLIENT_SECRET`

## Production Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy

### Database
- Use managed PostgreSQL (Vercel Postgres, Supabase, Railway, etc.)
- Update `DATABASE_URL` in production environment

### Environment Variables
Ensure all production env vars are set:
- `DATABASE_URL`
- `NEXTAUTH_URL` (your production domain)
- `NEXTAUTH_SECRET`
- Stripe keys
- PayPal credentials (if using)

## Post-Deployment

1. **Change Admin Password**
   - Login to admin dashboard
   - Update password (or create new admin user)

2. **Upload Images**
   - Add property images via admin dashboard
   - Organize by category

3. **Add Reviews**
   - Import from Airbnb/Booking.com
   - Or add manually via admin dashboard

4. **Configure Pricing**
   - Set up seasonal pricing rules
   - Add blackout dates if needed

5. **Set Up iCal Sync**
   - Configure external calendar syncs
   - Set up automatic sync schedule

## Maintenance

### Regular Tasks
- Monitor bookings and payments
- Sync iCal calendars regularly
- Update images as needed
- Moderate reviews
- Check analytics

### Backup
- Regular database backups
- Image backups (if self-hosted)

## Support

For issues or questions, refer to the main README.md or contact support.

