# Mphatso Mkwezalamba — Portfolio

A responsive portfolio built with HTML, CSS, and JavaScript. The static site and contact API deploy to Vercel; contact messages are saved to Supabase.

## Run locally

```sh
npm install
cp .env.example .env
# Fill in SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env
npm start
```

Open <http://localhost:3000>. Do not commit `.env` or expose the Supabase service-role key in browser code.

## Configure Supabase

1. Create a Supabase project.
2. Open **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql).
3. Copy the project URL and **service_role** key from the Supabase API settings.
4. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` under Vercel **Project Settings → Environment Variables** for the environments you deploy.
5. Redeploy after setting environment variables.

The `contact_messages` table has RLS enabled and no anon/authenticated table permissions. The serverless function uses the service-role key to insert validated messages. That key is secret and must never be prefixed with `NEXT_PUBLIC_` or added to frontend files.

## Deploy to Vercel

Import `zalamba13-alt/M17--mkwezaB` from the Vercel dashboard and deploy with the repository root as the project root. Vercel serves the static portfolio and deploys `api/contact.js` as `POST /api/contact`. The Vercel configuration adds baseline security headers.

You can also install the Vercel CLI and run `vercel` from the project directory. Make sure the Supabase environment variables are configured before testing contact submissions.

## Important production follow-ups

- Configure Vercel Firewall or another edge rate limiter for `/api/contact`; serverless instances do not share reliable in-memory rate-limit state.
- Replace any sample achievement, certificate, or project details with verified personal information and working URLs before publishing.
- Review the deployed site on mobile, test a real form submission, and check Vercel function logs if a submission fails.

## Files

- `index.html` — portfolio content
- `styles.css`, `responsive.css`, `modal.css` — presentation and responsive styles
- `script.js` — interactions and contact-form client
- `api/contact.js`, `lib/contact-handler.js` — Vercel and local Express contact endpoint
- `supabase/schema.sql` — database table and access policy
