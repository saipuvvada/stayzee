# STAYCRAFT — PG Website Design Platform

Complete customer enquiry, multi-step website order-request, 6 live PG demo websites, and SaaS admin analytics & manual payment tracking platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Recharts**, **Lucide Icons**, and **Supabase**.

## 1. Environment Setup

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only — never expose publicly)

## 2. Database Migration & Seed

1. Open your Supabase project's **SQL Editor**.
2. Run [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) to create all tables (`profiles`, `templates`, `packages`, `customers`, `enquiries`, `orders`, `payments`, `order_notes`, `order_status_history`), indexes, RLS policies, and automatic balance recalculation triggers.
3. Run [`supabase/seed.sql`](supabase/seed.sql) to populate the 3 packages, 6 PG templates, and clearly labelled sample preview data (`is_sample = true`).

## 3. Create an Admin Account

Public admin registration is intentionally disabled. To create your admin login:
1. Create a user in **Supabase Dashboard → Authentication → Users**.
2. Promote that user to admin in the SQL Editor:
   ```sql
   UPDATE public.profiles
   SET role = 'admin', full_name = 'STAYCRAFT Admin'
   WHERE id = '<USER_UUID>';
   ```
3. Sign in at `/admin/login`.

## 4. Run Locally

```bash
npm run dev
```

Open `http://localhost:3000` for the public marketplace or `http://localhost:3000/admin` for the business dashboard.

## 5. Deploy to Vercel

Add the same variables from `.env.local` to the Vercel project
(**Project → Settings → Environment Variables**) for Production, Preview and
Development, then redeploy. Without them the public forms fail with a
"database connection is not configured" error.

| Variable | Notes |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only, required to save orders/enquiries |
| `ADMIN_EMAIL` | Email of the Supabase account with `role = 'admin'` |
| `ADMIN_GATE_SECRET` | Optional; random string that signs the admin unlock token |
| `NEXT_PUBLIC_APP_URL` | `https://stayzee.vercel.app` in production |
| `ADMIN_ALERT_EMAIL` | Inbox for new order/enquiry alerts (defaults to `ADMIN_EMAIL`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Contact number |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Support email |

New orders and enquiries send an admin alert through
[FormSubmit](https://formsubmit.co). The very first alert triggers a one-time
activation email to the configured inbox — click the link inside it once and
all later alerts are delivered automatically.

Alerts are registered against a single fixed page URL
(`https://stayzee.vercel.app/`) so that localhost or preview deployments never
trigger a new activation. Override it with `FORMSUBMIT_FORM_URL` if the
production domain changes — changing it counts as a new form and requires one
more activation click.

Or sync them from the CLI after `npx vercel login`:

```powershell
.\scripts\sync-vercel-env.ps1 -Project stayzee
npx vercel --prod
```
