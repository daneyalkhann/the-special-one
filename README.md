# The Main Character ✨

A mobile-first birthday website with a visitor passcode, separate Supabase admin sign-in, photo uploads, editable messages, interactive cake and three-song soundtrack.

## Before launch
This is the website project, not a live hosted URL yet. Free deployment uses Vercel + Supabase.

### 1. Supabase setup
1. Create a free project at https://supabase.com.
2. In SQL Editor, run `supabase/schema.sql`.
3. In Project Settings > API, copy Project URL, anon/public key and service_role key.
4. In Authentication > Users, create your admin user using your email and a strong password.
5. In Storage, confirm the `birthday-assets` bucket exists.

### 2. Local setup
1. Copy `.env.example` to `.env.local`.
2. Fill all values. `SITE_PASSCODE` is the code she will enter to view the page. `ADMIN_EMAIL` must exactly match the Supabase admin user email.
3. Never expose `SUPABASE_SERVICE_ROLE_KEY` or share it with anyone.
4. Install Node.js 20+, then run `npm install` and `npm run dev`.
5. Open http://localhost:3000.

### 3. Free hosting
1. Push the project to a private GitHub repository.
2. Import it at https://vercel.com (Next.js preset).
3. Add the same environment variables in Vercel settings and deploy.
4. Share the Vercel URL and visitor passcode privately.

## Editing
Open `/admin` after unlocking the visitor page. Sign in using your Supabase admin email/password. Add 2–3 photos, paste official Spotify/YouTube links, edit the messages and save.

## Song order
1. I Like Me Better — Lauv
2. Birds of a Feather — Billie Eilish
3. Golden Hour — JVKE

Music links open official streaming pages in a new tab; no copyrighted audio is copied into the website. Browser autoplay is intentionally avoided.

## Security note
Visitor access is checked on the server. Admin writes require a valid Supabase Auth session and matching admin email. Add rate limiting to `/api/unlock` before a high-traffic public launch. The storage bucket is public-read for images (not the admin editor or content database); do not upload sensitive/private photos.
