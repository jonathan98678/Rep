# Deployment Guide for villamosta.com

This guide will help you deploy your Villa Mosta website to villamosta.com using Namecheap and Vercel.

## Prerequisites

1. ✅ Namecheap account with villamosta.com domain
2. ✅ GitHub account (for code hosting)
3. ✅ Vercel account (free tier works)
4. ✅ PostgreSQL database (we'll use Vercel Postgres or Supabase)

## Step 1: Prepare Your Code for Deployment

### 1.1 Push to GitHub

1. Create a new repository on GitHub (e.g., `villa-mosta-website`)
2. Push your code:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/villa-mosta-website.git
git push -u origin main
```

### 1.2 Update for Production

- ✅ Code is ready
- ✅ Environment variables template created
- ✅ Database schema configured for PostgreSQL

## Step 2: Set Up Database

### Option A: Vercel Postgres (Recommended - Easiest)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Create a new project (we'll do this in Step 3)
3. In project settings → Storage → Create Database → Postgres
4. Copy the connection string

### Option B: Supabase (Free Tier Available)

1. Go to [Supabase](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string (URI format)

### Option C: Railway/Render (Other Options)

- Railway: https://railway.app
- Render: https://render.com

## Step 3: Deploy to Vercel

### 3.1 Import Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset:** Next.js
   - **Root Directory:** ./
   - **Build Command:** `prisma generate && next build`
   - **Output Directory:** .next
   - **Install Command:** `npm install`

### 3.2 Environment Variables

Add these in Vercel project settings → Environment Variables:

```
DATABASE_URL=your_postgres_connection_string
NEXTAUTH_URL=https://villamosta.com
NEXTAUTH_SECRET=generate_a_random_secret_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
STRIPE_SECRET_KEY=your_stripe_secret
PAYPAL_CLIENT_ID=your_paypal_id
PAYPAL_CLIENT_SECRET=your_paypal_secret
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 3.3 Deploy

1. Click "Deploy"
2. Wait for build to complete
3. You'll get a Vercel URL (e.g., `villa-mosta.vercel.app`)

## Step 4: Configure Domain in Namecheap

### 4.1 Get Vercel DNS Records

1. In Vercel project → Settings → Domains
2. Click "Add Domain"
3. Enter `villamosta.com` and `www.villamosta.com`
4. Vercel will show you DNS records to add

### 4.2 Update Namecheap DNS

1. Log into [Namecheap](https://www.namecheap.com)
2. Go to Domain List → Manage → villamosta.com
3. Go to "Advanced DNS" tab
4. Add these records (Vercel will provide exact values):

**Type A Record:**
- Host: `@`
- Value: `76.76.21.21` (Vercel's IP - check Vercel dashboard for current)
- TTL: Automatic

**Type CNAME Record:**
- Host: `www`
- Value: `cname.vercel-dns.com` (or what Vercel provides)
- TTL: Automatic

**OR use Vercel's Nameservers (Easier):**

1. In Vercel → Domains → villamosta.com
2. Copy the nameservers shown
3. In Namecheap → Domain → Nameservers → Custom DNS
4. Paste the nameservers

### 4.3 Verify Domain

1. Wait 5-30 minutes for DNS propagation
2. Check in Vercel → Domains → Status should show "Valid Configuration"
3. Visit villamosta.com to verify

## Step 5: Set Up Database Schema

### 5.1 Run Migrations

After deployment, you need to run Prisma migrations:

**Option 1: Via Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel link
npx prisma migrate deploy
```

**Option 2: Via Database Directly**
```bash
npx prisma db push
```

**Option 3: Create Migration Script**

Add to `package.json`:
```json
"scripts": {
  "db:migrate": "prisma migrate deploy",
  "db:push": "prisma db push"
}
```

Then run in Vercel:
- Go to project → Settings → Functions
- Or use Vercel CLI: `vercel env pull` then `npm run db:push`

### 5.2 Seed Initial Data

Create a seed script that runs automatically or run manually:

```bash
npm run db:seed
```

## Step 6: Configure Production Settings

### 6.1 Update Environment Variables

Make sure all production env vars are set in Vercel:
- ✅ DATABASE_URL
- ✅ NEXTAUTH_URL (https://villamosta.com)
- ✅ NEXTAUTH_SECRET
- ✅ Stripe keys (if using)
- ✅ PayPal keys (if using)

### 6.2 Update Next.js Config

The `next.config.js` is already configured for images.

### 6.3 Set Up Image Hosting

For production images, use:
- **Cloudinary** (recommended)
- **AWS S3**
- **Vercel Blob Storage**

Update image URLs in database after uploading.

## Step 7: Final Steps

### 7.1 Create Admin User

1. Access your database directly
2. Or use Prisma Studio: `npx prisma studio`
3. Create admin user in User table:
   - Email: your-admin-email@example.com
   - Password: (hashed with bcrypt)
   - Role: ADMIN

**Or use seed script:**
```bash
npm run db:seed
```

Default admin:
- Email: `admin@villamosta.com`
- Password: `admin123` (CHANGE IMMEDIATELY!)

### 7.2 Test Everything

1. ✅ Visit villamosta.com
2. ✅ Test booking flow
3. ✅ Test admin login: villamosta.com/admin/login
4. ✅ Upload test images
5. ✅ Test payment flow (use Stripe test mode)

### 7.3 SSL Certificate

Vercel automatically provides SSL certificates. No action needed!

## Troubleshooting

### Domain Not Working

1. Check DNS propagation: https://dnschecker.org
2. Verify nameservers in Namecheap
3. Check Vercel domain status

### Database Connection Issues

1. Verify DATABASE_URL in Vercel env vars
2. Check database firewall settings
3. Ensure connection string format is correct

### Build Errors

1. Check build logs in Vercel
2. Ensure all dependencies are in package.json
3. Verify Prisma is generating correctly

## Support Resources

- Vercel Docs: https://vercel.com/docs
- Namecheap DNS Guide: https://www.namecheap.com/support/knowledgebase/article.aspx/767/10/how-to-change-dns-for-a-domain/
- Prisma Deployment: https://www.prisma.io/docs/guides/deployment

## Quick Checklist

- [ ] Code pushed to GitHub
- [ ] Vercel project created and deployed
- [ ] Database set up (PostgreSQL)
- [ ] Environment variables configured
- [ ] Domain added in Vercel
- [ ] DNS configured in Namecheap
- [ ] Database schema migrated
- [ ] Admin user created
- [ ] SSL certificate active (automatic)
- [ ] Website tested and working

---

**Your website will be live at: https://villamosta.com** 🎉

