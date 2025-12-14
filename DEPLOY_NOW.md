# 🚀 Deploy villamosta.com - Step by Step

Follow these steps to deploy your website to villamosta.com:

## Step 1: Push Code to GitHub (5 minutes)

### 1.1 Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `villa-mosta-website`
3. Make it **Private** (or Public if you prefer)
4. Click "Create repository"

### 1.2 Push Your Code

Run these commands in your terminal (in the project folder):

```bash
git add .
git commit -m "Initial commit - Villa Mosta website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/villa-mosta-website.git
git push -u origin main
```

**Replace `YOUR_USERNAME` with your GitHub username!**

## Step 2: Deploy to Vercel (10 minutes)

### 2.1 Sign Up for Vercel

1. Go to https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel

### 2.2 Import Project

1. In Vercel dashboard, click "Add New..." → "Project"
2. Find and select your `villa-mosta-website` repository
3. Click "Import"

### 2.3 Configure Project

**Framework Preset:** Next.js (auto-detected)
**Root Directory:** ./
**Build Command:** `prisma generate && next build`
**Output Directory:** .next (default)

### 2.4 Add Environment Variables

Click "Environment Variables" and add:

```
DATABASE_URL=we_will_set_this_next
NEXTAUTH_URL=https://villamosta.com
NEXTAUTH_SECRET=generate_with_openssl_rand_base64_32
```

**For now, leave DATABASE_URL as placeholder - we'll set it in Step 3.**

### 2.5 Deploy

1. Click "Deploy"
2. Wait 2-3 minutes for build
3. You'll get a URL like: `villa-mosta-website.vercel.app`

## Step 3: Set Up Database (10 minutes)

### Option A: Vercel Postgres (Easiest - Recommended)

1. In your Vercel project → Go to "Storage" tab
2. Click "Create Database"
3. Choose "Postgres"
4. Click "Create"
5. Go to "Settings" → Copy the connection string
6. Go back to project → Settings → Environment Variables
7. Update `DATABASE_URL` with the connection string

### Option B: Supabase (Free Alternative)

1. Go to https://supabase.com
2. Sign up and create new project
3. Wait for project to be ready
4. Go to Settings → Database
5. Copy the connection string (URI format)
6. Paste into Vercel → Environment Variables → DATABASE_URL

## Step 4: Run Database Setup

### 4.1 Install Vercel CLI

```bash
npm install -g vercel
```

### 4.2 Link and Push Database Schema

```bash
vercel login
cd "C:\Users\jonat\Desktop\Website for Villa Mosta"
vercel link
npx prisma db push
```

This will create all tables in your database.

### 4.3 Seed Initial Data

```bash
npm run db:seed
```

This creates:
- Admin user: `admin@villamosta.com` / `admin123`
- Sample review
- Default price rule

**⚠️ IMPORTANT: Change admin password immediately after first login!**

## Step 5: Connect Domain (15 minutes)

### 5.1 Add Domain in Vercel

1. In Vercel project → Settings → Domains
2. Click "Add Domain"
3. Enter: `villamosta.com`
4. Click "Add"
5. Enter: `www.villamosta.com`
6. Click "Add"

### 5.2 Configure Namecheap DNS

**Method 1: Use Vercel Nameservers (Easiest)**

1. In Vercel → Domains → villamosta.com
2. You'll see nameservers like:
   - `ns1.vercel-dns.com`
   - `ns2.vercel-dns.com`
3. Copy these nameservers
4. Go to Namecheap → Domain List → villamosta.com → Manage
5. Go to "Nameservers" section
6. Select "Custom DNS"
7. Paste the Vercel nameservers
8. Click "Save"

**Method 2: Use A/CNAME Records**

1. In Vercel → Domains → You'll see DNS records to add
2. In Namecheap → Advanced DNS
3. Add the records shown in Vercel

### 5.3 Wait for DNS Propagation

- Usually takes 5-30 minutes
- Check status: https://dnschecker.org
- Check in Vercel → Domains → Status should show "Valid Configuration"

## Step 6: Final Configuration

### 6.1 Update Environment Variables

Make sure these are set in Vercel:

- ✅ `DATABASE_URL` (from Step 3)
- ✅ `NEXTAUTH_URL=https://villamosta.com`
- ✅ `NEXTAUTH_SECRET` (generate: `openssl rand -base64 32`)
- ⚠️ `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (when ready)
- ⚠️ `STRIPE_SECRET_KEY` (when ready)

### 6.2 Redeploy

After adding environment variables:
1. Go to Vercel → Deployments
2. Click "Redeploy" on latest deployment
3. Or push a new commit to trigger redeploy

## Step 7: Test Everything

1. ✅ Visit https://villamosta.com
2. ✅ Test admin login: https://villamosta.com/admin/login
   - Email: `admin@villamosta.com`
   - Password: `admin123`
3. ✅ Upload test images
4. ✅ Test booking flow
5. ✅ Check all pages load correctly

## 🎉 Done!

Your website is now live at **https://villamosta.com**

## Troubleshooting

### Domain Not Working?
- Wait 30 minutes for DNS propagation
- Check DNS: https://dnschecker.org
- Verify nameservers in Namecheap match Vercel

### Database Errors?
- Verify DATABASE_URL in Vercel env vars
- Check database is accessible
- Run `npx prisma db push` again

### Build Errors?
- Check build logs in Vercel
- Ensure all dependencies are in package.json
- Verify Prisma generates correctly

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Namecheap Support: https://www.namecheap.com/support/
- Check deployment logs in Vercel dashboard

---

**Quick Command Reference:**

```bash
# Push to GitHub
git add .
git commit -m "Deploy to production"
git push

# Deploy database schema
npx prisma db push

# Seed data
npm run db:seed

# Check deployment
vercel logs
```

