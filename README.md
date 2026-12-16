# Anas Malik S — AI Engineer Portfolio

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion

## Features
- Mouse-reactive neural-constellation hero (pauses off-screen, respects reduced motion)
- Command palette: press **Ctrl/⌘ + K** to jump to sections or copy your email
- Project filters + detail modal (Esc to close, focus returns to the card)
- Spotlight hover cards, scroll progress bar, active-section nav, mobile menu
- Animated stats band, tech marquee, experience timeline, recognition section
- Contact form: real email via Resend if configured, otherwise opens a mailto link (honeypot spam protection included)
- SEO: metadata, Open Graph image, sitemap, robots, JSON-LD, favicon, security headers
- Vercel Analytics included (activates automatically on Vercel)

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Personalize (all in `lib/data.ts`)
1. `profile.email` — currently a placeholder (**required**)
2. `projects[].repo` — add each project's GitHub URL (optional `live` for demos). Without `repo`, the modal links to your GitHub profile.
3. Verify the stack tags on **SIMIS, AI Tutor, InfoBot** — they are assumptions.
4. Replace `public/resume.pdf` with your real resume (same file name).

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. On vercel.com → **Add New → Project** → import the repo. Framework is auto-detected; click **Deploy**.
3. (Optional) Settings → Environment Variables, to enable real email delivery:
   - `RESEND_API_KEY` (from resend.com)
   - `CONTACT_TO_EMAIL` (where messages arrive)
   - `CONTACT_FROM_EMAIL` (optional, a verified sender)
   - `NEXT_PUBLIC_SITE_URL` (your final domain, for canonical URLs/OG tags)
4. Redeploy after adding variables.

See `.env.example`.
