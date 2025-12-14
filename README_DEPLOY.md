# Quick Deployment Steps for villamosta.com

## 🚀 Fast Track Deployment

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/villa-mosta-website.git
git push -u origin main
```

### 2. Deploy to Vercel (5 minutes)

1. Go to https://vercel.com
2. Sign up/Login with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure:
   - Framework: Next.js (auto-detected)
   - Build Command: `prisma generate && next build`
6. Add Environment Variables (see below)
7. Click "Deploy"

### 3. Set Up Database

**Easiest: Vercel Postgres**
- In Vercel project → Storage → Create Database → Postgres
- Copy connection string to `DATABASE_URL` env var

**Alternative: Supabase (Free)**
- Go to supabase.com → New Project
- Settings → Database → Copy connection string

### 4. Environment Variables in Vercel

Add these in Project Settings → Environment Variables:

```
DATABASE_URL=your_postgres_connection_string
NEXTAUTH_URL=https://villamosta.com
NEXTAUTH_SECRET=run: openssl rand -base64 32
```

### 5. Connect Domain

1. In Vercel → Project → Settings → Domains
2. Add `villamosta.com` and `www.villamosta.com`
3. Vercel will show DNS instructions

### 6. Update Namecheap DNS

**Option A: Use Vercel Nameservers (Easiest)**
1. In Vercel → Domains → Copy nameservers
2. Namecheap → Domain → Nameservers → Custom DNS
3. Paste Vercel nameservers

**Option B: Use A/CNAME Records**
- Follow instructions shown in Vercel dashboard

### 7. Run Database Migrations

After first deployment:
```bash
npm i -g vercel
vercel login
vercel link
npx prisma db push
```

Or use Vercel's built-in database tools.

### 8. Create Admin User

Run seed script or create manually:
```bash
npm run db:seed
```

Default login:
- Email: `admin@villamosta.com`
- Password: `admin123` (CHANGE IMMEDIATELY!)

### 9. Done! 🎉

Visit https://villamosta.com

---

## Need Help?

- Vercel Support: https://vercel.com/support
- Check deployment logs in Vercel dashboard
- Verify DNS propagation: https://dnschecker.org

