# Clarity with Savan — The Inner Vacation

A modern, responsive landing page for **The Inner Vacation**, a 21-day Vipassana-rooted awareness immersion in the Himalayas guided by Savan.

Inspired by [mokshahealingarts.com](https://mokshahealingarts.com/) but rebranded for a meditation-coaching practice focused on **Vipassana, clarity, habit-building, and 1:1 coaching**.

---

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** with a custom *Himalayan dawn* palette
- **Framer Motion** for scroll-triggered animations
- **Lucide React** for icons
- **React Hook Form** for the registration form

Deploy-ready for **Vercel**.

---

## Quick Start

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

```bash
# production build
npm run build
npm run start
```

---

## Project Structure

```
src/
├─ app/
│  ├─ layout.tsx       # Root layout, fonts, SEO metadata
│  ├─ page.tsx         # Single-page composition of all sections
│  └─ globals.css      # Tailwind + base styling
├─ components/
│  ├─ Header.tsx
│  ├─ Hero.tsx
│  ├─ Unique.tsx
│  ├─ Practice.tsx
│  ├─ Curriculum.tsx
│  ├─ CallCTA.tsx
│  ├─ Experience.tsx
│  ├─ Teacher.tsx
│  ├─ Learn.tsx
│  ├─ Venue.tsx
│  ├─ Pricing.tsx
│  ├─ Testimonials.tsx
│  ├─ Instagram.tsx
│  ├─ FAQ.tsx
│  ├─ RegisterForm.tsx
│  ├─ Footer.tsx
│  └─ Reveal.tsx       # Scroll-triggered fade-up wrapper
└─ lib/
   └─ content.ts       # ALL site copy (single source of truth)
```

---

## Editing Content

All site copy lives in **`src/lib/content.ts`**. Open that one file to edit:

- Brand name, tagline, dates, location, Calendly URL, contact info
- Curriculum (3 weeks, themes, modules)
- Daily session timing
- Pricing tiers
- Teacher bio
- Testimonials
- FAQ
- Venue gallery & Instagram teaser images

The components automatically re-render with the new content.

### To use your own images

Replace the Unsplash URLs in `VENUE_IMAGES` and `INSTAGRAM_POSTS`. You can either:
- Drop images into `public/` and reference them as `/your-image.jpg`, or
- Use any external image host (the `next.config.mjs` already allows `images.unsplash.com`).

### To show LIVE Instagram posts (instead of the curated teaser)

Open `src/lib/content.ts`, find `INSTAGRAM_LIVE_POSTS`, and paste up to 6 post URLs:

```ts
export const INSTAGRAM_LIVE_POSTS: string[] = [
  "https://www.instagram.com/p/CXXXXXXXXXX/",
  "https://www.instagram.com/reel/CYYYYYYYYYY/",
  // up to 6
];
```

Once at least one URL is present, the page automatically swaps the curated grid
for Instagram's official embedded posts (loads
`https://www.instagram.com/embed.js`).

To get a post URL: open the post on instagram.com → click ⋯ → Embed → copy the URL.

### To wire the registration form

Open `src/components/RegisterForm.tsx`, find the `onSubmit` handler, and replace the `setTimeout` simulation with a `fetch` call to your endpoint of choice (Formspree, Resend, Supabase, your own API).

### To set the Calendly URL

Edit `SITE.calendlyUrl` in `src/lib/content.ts`. The hero CTA, the standalone call CTA, and the footer all use this single value.

---

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — click **Deploy**.

No env vars are required for the default build.

---

## Design Notes

- **Palette:** soft dawn pinks (`dawn`), Himalayan blues (`mountain`), warm ivories
- **Type:** Cormorant Garamond (display) + Inter (body)
- **Tone:** quiet, considered, lineage-true, never preachy
- **Motion:** subtle fade-up reveals on scroll; auto-playing image and testimonial carousels with manual controls; grain texture and animated mountain silhouette in the hero

Designed to feel like the practice it sells: spacious, unhurried, present.
