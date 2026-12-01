# Luxury Corporate Business Website & Admin Dashboard

A production-ready, full-stack Luxury Corporate Business Website with an integrated Enquiry Management System, WhatsApp Click-to-Chat integration, SEO architecture, and a secure Supabase-powered Admin Dashboard.

All company branding, contact details, WhatsApp numbers, services, testimonials, and editorial copy use configurable placeholders and can be updated directly from the Admin Dashboard without touching code.

---

## Technology Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React
- **Backend**: Next.js Route Handlers & Server Actions, Zod validation
- **Database & Auth**: Supabase PostgreSQL, Supabase Auth, Supabase Storage (`media` bucket), Row Level Security (RLS)
- **Deployment**: GitHub + Vercel + Supabase Cloud

---

## Local Installation

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env.local

# 3. Fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local

# 4. Run development server
npm run dev
```

Visit `http://localhost:3000` for the public website and `http://localhost:3000/admin/login` for the Admin Portal.

---

## Supabase Database Setup

1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase Dashboard.
3. Run `supabase/migrations/0001_initial_schema.sql` to create:
   - Tables: `profiles`, `services`, `enquiries`, `site_settings`, `testimonials`
   - Indexes, `updated_at` triggers, and `public.is_admin()` helper
   - Strict Row Level Security (RLS) policies
   - Public-read / Admin-write `media` Storage bucket
4. Run `supabase/migrations/0002_seed_content.sql` to populate initial configurable placeholder content.

---

## Creating Your First Admin Account

1. In Supabase Dashboard, go to **Authentication → Users → Add User** and create an account with your admin email and a strong password.
2. Open **SQL Editor** and promote that user to `admin`:

```sql
update public.profiles
set role = 'admin', full_name = 'Primary Administrator'
where email = 'admin@yourcompany.com';
```

3. Sign in at `/admin/login`.

---

## GitHub & Vercel Deployment

### GitHub
```bash
git init
git add .
git commit -m "Initial luxury corporate website and admin dashboard"
git branch -M main
git remote add origin https://github.com/<your-org>/<your-repo>.git
git push -u origin main
```

### Vercel
1. Import the GitHub repository in [vercel.com](https://vercel.com).
2. Add Environment Variables:
   - `NEXT_PUBLIC_SITE_URL` = `https://yourdomain.com`
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase Anon Public Key
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = client WhatsApp number (digits only, e.g. `91XXXXXXXXXX`)
3. Deploy and verify `/`, `/about`, `/services`, `/contact`, `/sitemap.xml`, `/robots.txt`, and `/admin/login`.

---

## Client Information Checklist (Before Going Live)

- [ ] Final Company Legal Name & Short Monogram
- [ ] Official Logo (SVG/PNG)
- [ ] Business Email Address & Direct Telephone Number
- [ ] Official WhatsApp Business Number (with country code)
- [ ] Registered Office Address & Google Maps Embed URL
- [ ] Working Hours
- [ ] Final Services List (Titles, Descriptions, Features, Benefits, Images)
- [ ] About Us Copy (Overview, Vision, Mission, Leadership Bios, Achievements)
- [ ] Approved Client Testimonials
- [ ] Official Social Media URLs (LinkedIn, X, Instagram, Facebook)
- [ ] Production Domain Name (for `NEXT_PUBLIC_SITE_URL` & Vercel DNS)
