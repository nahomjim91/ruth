# RUTH — Luxury Human Hair

Website for **RUTH**, a luxury human-hair brand based in Winnipeg, Canada. RUTH sells ready-made units (wigs, bundles, closures and extensions) online only.

There is no cart or checkout. Customers order by direct message on **WhatsApp or Telegram**, through an order form on the site.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) with React 19, in JavaScript/JSX
- [Tailwind CSS v4](https://tailwindcss.com). Theme tokens live in `app/globals.css`
- [framer-motion](https://motion.dev). Shared variants live in `lib/motion-variants.js`
- [lucide-react](https://lucide.dev) icons
- Local fonts: Rhiffiral (serif) and Helvetica Now Display (sans)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
app/                 Routes, root layout, global styles, fonts
components/
  home/              Home page sections
  layout/            Navigation and Footer
  data/              Mock catalogue (moving to lib/catalog.js)
lib/
  business.js        Business info: phone, email, WhatsApp, socials
  motion-variants.js Brand motion system (easeOut only)
public/images/       Model and product photography
```

## Editing business details

All contact details and social handles live in **`lib/business.js`**. Never hardcode them in components.

A social handle left as `"TODO"` is hidden from the footer automatically.

## Design rules

- Colors: ivory `#fffff0`, charcoal `#2b2b2b`, card background `#f2efe8`.
- Motion: `easeOut` only. Animate only opacity, translateY of 24px or less, and scale of 1.03 or less. Always import variants from `lib/motion-variants.js`.
- Mobile and desktop are built as separate layout blocks.
- Images use `next/image` with `sizes`. Only above-the-fold images use `priority`.

See `CLAUDE.md` for the full conventions and `RUTH_PLAN.md` for the roadmap.

## Deployment

The site is deployed on [Vercel](https://vercel.com). The production domain will be `https://www.ruthhair.com`.
