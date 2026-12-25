# LATINA DEV — Creative Agency Website

> Multi-page independent creative agency portfolio built with Next.js 15 (App Router), Tailwind CSS v4, GSAP, and Lenis smooth scroll, featuring a scroll-expanding hero, vertical selected-work panels, interactive service previews, velocity marquee, cursor image trail, and custom scramble text animations.

![Desktop Full-Page Preview](./docs/preview-desktop.png)

## Page Structure (Hero → Footer)

- **Header (`SiteHeader`, `LiveClock`, `ThemeToggle`, `BurgerOverlay`):** Top navigation bar (`Work`, `Studio`, `Services`, `Journal`, `Contact`), live Berlin studio clock, theme switcher, and full-screen burger menu overlay.
- **Hero (`HeroScroll`, `HeroLabels`):** Editorial `LATINA DEV©` headline framing an inset architectural stairwell image that scales on scroll.
- **Manifesto (`Manifesto`):** Positioning statement (*"We're a small, stubborn studio for brands that would rather be remembered than liked."*) with links to `/studio` and `/services`.
- **Selected Work:** Six tall vertical project showcase columns linking to individual case studies.
- **Capabilities (`HomeSections`):** Interactive 6-row service selector (*Brand Identity*, *Websites*, *Motion*, *Campaigns*, *Products*, *Strategy*) paired with a live preview image card.
- **Velocity Marquee & Stats (`VelocityMarquee`, `StatsGrid`):** Scroll-velocity client ticker (*Arc Mobility*, *Kinfolk*, *Oatside*, etc.) and studio metrics grid.
- **Cursor Playground (`ImageTrail`):** Interactive cursor-following image trail (*"Move your cursor. Fridays are for side quests."*).
- **Journal (`JournalCard`):** Three studio articles (*"Notes from the studio"*).
- **CTA & Footer (`CallToAction`, `SiteFooter`):** *"Let's make the internet weirder."* callout leading into a dark multi-column footer (`hello@latina-dev.studio`, newsletter form, and full-width `LATINA DEV` wordmark).

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Motion & Scroll:** GSAP, Lenis smooth scroll, custom scramble text & kinetic wheel components
- **Testing:** Vitest + Testing Library (`jsdom`)

## Routes

- `/` — Main agency homepage
- `/work`, `/studio`, `/services`, `/journal`, `/contact` — Multi-page studio routes

## Quick Start

```bash
npm install
npm run dev      # Start dev server at http://localhost:4320
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # Run ESLint
npm test         # Run Vitest suite
```
