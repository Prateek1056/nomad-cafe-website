# Nomad Cafe — Website

A single-page marketing website for **Nomad Cafe**, a rooftop cafe in Ratanada, Jodhpur (opposite MBM College).

## Tech stack

- React 19 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Framer Motion (animation)
- Lucide React (icons)

No backend, database, CMS, or authentication — this is a frontend marketing site (v1).

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, "Add New Project" -> import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist` (Vercel detects this automatically).
4. Deploy.

## Where things live

- **Business information** (address, phone, hours, rating, social links, reservation URL, Google Maps URL): `src/data/cafeData.js`. This is the single source of truth -- components read from it instead of hard-coding facts, so updates only need to happen in one place.
- **Menu items**: also in `src/data/cafeData.js` (`menuItems`, `menuCategories`). No prices are shown because verified per-item pricing wasn't provided -- add a `price` field per item once confirmed and update `src/components/Menu.jsx` to render it.
- **Gallery images**: `galleryImages` array in `src/data/cafeData.js`. Currently using temporary development imagery (Unsplash placeholders, clearly labelled in `alt` text). Replace `src` with real Nomad Cafe photography -- component logic doesn't need to change.
- **Reservation link**: Swiggy Dineout URL, stored in `business.links.reservation`.
- **Instagram / social links**: `business.social` in `cafeData.js`.
- **WhatsApp**: not enabled by default (`business.whatsappVerified = false`) since the number hasn't been confirmed as WhatsApp-enabled. Flip it to `true` once verified and the floating mobile action bar will automatically show a WhatsApp button.

## Sections

Navbar, Hero, About/Experience, Featured Menu (filterable), Rooftop Experience, Gallery (with lightbox), Events/Open Mic, Reviews, Reservation CTA, Location/Contact, Footer, Floating mobile actions (Call / Reserve).

## Notes on content honesty

No prices, reviews, events, or statistics have been invented. Where verified data wasn't available (menu prices, testimonials, event schedules), the site shows an honest, on-brand empty state or a link to the primary source (Instagram, Google Reviews) instead of fabricated content.

## Replacing placeholder images

Search the codebase for `"Development placeholder"` in `alt` text -- every temporary image is labelled this way so it's easy to find and swap out once real photography is available.
