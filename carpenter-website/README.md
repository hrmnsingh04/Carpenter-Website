# Craft & Grain website

Fonts: Cormorant Garamond (headings) + Jost (body), self-hosted via @fontsource, so no external font requests.
Opening splash: `src/components/ui/Splash.tsx` (timing in that file, styling in `src/index.css`). Page fade transitions: `src/components/layout/Layout.tsx`.

React + Vite + Tailwind CSS v4 + Framer Motion + React Router (hash routing).

## Run it
```bash
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # production build into /dist
```
Upload the contents of `/dist` to any static host (Netlify, Vercel, GitHub Pages, cPanel...). No server config needed.

## Where to change things
| What | File |
| --- | --- |
| Phone, WhatsApp, address, hours, social links, stats | `src/data/site.ts` |
| Services | `src/data/services.ts` |
| Portfolio projects | `src/data/projects.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Process steps / wood finishes | `src/data/process.ts`, `src/data/finishes.ts` |
| Colours and fonts | `@theme` block in `src/index.css` |

## Adding real photos
1. Put images in `public/images/` (e.g. `public/images/walnut-tv-unit.jpg`).
2. Projects: set `image: "./images/walnut-tv-unit.jpg"` in `src/data/projects.ts`.
3. Hero, About portrait and workshop photo: pass `src="./images/..."` to the `<WoodImage>` in
   `components/sections/Hero.tsx`, `pages/About.tsx` and `components/contact/ContactDetails.tsx`.

## Structure
```
src/
  data/         content (edit text here, not in components)
  components/
    layout/     Navbar, Footer, Layout
    ui/         Reveal, WoodImage, SectionHeading, ButtonLink, PageHeader, Stars
    sections/   Hero, ServicesGrid, ProjectCard, PortfolioGrid, ProcessSteps, Finishes, TestimonialList, CtaBanner
    contact/    InquiryForm, ContactDetails
  pages/        Home, Services, Portfolio, About, Contact, NotFound
```
