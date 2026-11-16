# latina-dev — Design Doc

**Date:** 2026-11-29
**Status:** Approved (approach picked in conversation with Suphawit)
**Source:** Framer template "Internet Dept" — internetdept.framer.website (template credit: Noel Dario Andres)
**Recon:** All Framer JS bundles reverse-engineered 2026-11-29; every animation param below was read from the decoded source, not eyeballed.

## Intent

Pixel/param-faithful front-end clone of the 16-page "Internet Dept" creative-agency template, rebranded to **LATINA DEV©**. Front-end only (no backend, no CMS — content lives in `src/data/*.ts`). All animations replicated with **GSAP + ScrollTrigger**, including a small hand-rolled spring utility to reproduce Framer's spring physics.

## Goals / Non-goals / Anti-goals

- **Goal:** 1:1 motion fidelity — every decoded stiffness/damping/mass/ease/duration reproduced (via spring class or tuned GSAP ease).
- **Goal:** All 16 pages from the sitemap; dark/light theme toggle fully working; responsive at the source's 3 breakpoints.
- **Non-goal:** No backend — newsletter/contact form are UI-only; journal/work content is static data.
- **Non-goal:** No WebGL (source has none; the "3D" wheel is CSS perspective).
- **Anti-goal:** Adding smooth-scroll libraries (source = native scroll + springs). Adding Lenis would double-spring and feel wrong.

## Approaches considered (motion library)

1. **Keep framer-motion** — zero-translation, lowest risk. Rejected: user wants GSAP experience/variety.
2. **GSAP + ScrollTrigger + hand-rolled spring class (CHOSEN)** — scroll pinning/progress/velocity in one cohesive API; springs (the site's core feel) reproduced by a ~60-line `SpringValue` driven by `gsap.ticker`, keeping decoded params (stiffness/damping/mass) meaningful. One-shot reveals use tuned GSAP eases.
3. react-spring / WAAPI-CSS — rejected: scroll/velocity/exit-anim gaps; browser support risk.

## Global design tokens

Light / Dark (theme = `data-idept-theme` on `<html>` + `color-scheme`; localStorage key, follows `prefers-color-scheme` when unset):

| Token | Light | Dark |
|---|---|---|
| bg | `#F2F1EE` | `#0C0C0C` |
| surface | `#E7E5E0` | `#161616` |
| text | `#0C0C0C` | `#F2F1EE` |
| muted | `#6B6B6B` | `#8C8C8C` |
| border (24% text alpha) | `rgba(12,12,12,.14)` | `rgba(242,241,238,.16)` |
| accent | `#FF4D00` | `#FF5A12` |

- Fonts: **Geist** (400–900) + **Geist Mono** (labels) via `next/font/google`. Label style everywhere: Mono 11px, tracking `0.04em`, uppercase, weight 500.
- Radius: cards/rows 4px; sticky-stack/lanyard/step cards 6px; pills 999.
- Section rhythm: desktop padding `140px 32px`; tablet `104px 24px`; phone `80px 20px`. Container max-width 1440px. Headings tracking −0.04…−0.06em, Geist 500/600.
- Breakpoints: **phone ≤809.98px, tablet 810–1199.98px, desktop ≥1200px** (Tailwind `custom` screens to match exactly).
- Footer = **inverted panel**: bg uses the text token (dark theme → light footer), text uses bg token.

## Animation spec (decoded, verbatim params)

### Reduced-motion & pointer rules (every animated component)
Every component has `motion: auto|on|off`; `auto` respects `prefers-reduced-motion: reduce` and renders the source's static fallback. Mouse effects gate on `(hover: hover) and (pointer: fine)`.

### SpringValue (lib/spring.ts) — the framer-motion replacement
Numeric semi-implicit Euler spring on `gsap.ticker` with per-frame `dt` (clamped ≤ 32ms): `v += (-stiffness*(x-target) - damping*v)/mass*dt; x += v*dt`. Exposes `.set(target)`, `.get()`, `.onUpdate(cb)`. All decoded `{stiffness, damping, mass}` triples below feed this class directly.

### Hero "Scroll to open" (home)
- Section `height: 100vh + 120vh` (scrollLength 120), inner `position: sticky; top: 0; height: 100vh`, overflow hidden, bg token.
- ScrollTrigger on section (`start start` / `end end`) → progress → **spring(140, 30, 0.4)** → drives:
  - Window clip-path: `inset(33% 36% round 6px)` → `inset(0% 0% 0% 0% round 0px)` over p 0→0.85 (window = 28%w × 34%h).
  - Image scale 1.35→1 over p 0→1 (container `inset:-24px`).
  - Words: left word x `0→-55vw`, right word x `0→+55vw` over p 0→0.85; opacity 1→0 over p 0.55→0.85.
  - Black overlay opacity 0→0.25 over p 0→1.
- **Dual-layer word trick:** dark words layer (outside, text token) + light words layer (#F2F1EE) inside the clipped window at identical position — window opens to reveal inverted words.
- H1 `clamp(56px, 15.5vw, 280px)`, weight 600, tracking −0.055em, line-height 0.85, two lines ("LATINA" / "DEV©" right-aligned).
- Mouse parallax on image: x/y **spring(80, 20)**, range ±24px (normalized pointer × −24).
- Corner labels (Mono 11px, gutter `clamp(20px,3.4vw,48px)`, top 88 / bottom 24, max-width 45%): "(Index) Independent creative agency" | "Berlin <LiveClock Europe/Berlin, en-GB HH:MM:SS, 1s tick>" | "52.5200° N, 13.4050° E" | "Scroll to open ↓".
- Reduced-motion fallback: static full image + overlay 0.25 + words at bottom.

### Selected Work — Image Row (home)
- Flex row height 560px, gap 8, radius 4; 6 projects.
- Hover: hovered card `flexGrow` 1→**6** via **spring(170, 26, 0.9)** (SpringValue per card or gsap tween with our spring ticker).
- Inner image wrapper scale 1.15→1 on hover, `1.1s cubic-bezier(.22,1,.36,1)`; non-hovered images `brightness(0.8)`.
- Shade overlay: `linear-gradient(to top, #000 0%, rgba(0,0,0,.2) 55%, transparent 100%)`, opacity 0.45 hovered / min(0.7) not.
- Vertical label on non-hovered: `writing-mode: vertical-rl; rotate(180deg)`, bottom 16 center, Mono; "01 — Title"; crossfades .25s.
- Hovered meta reveal (bottom 20, l/r 20): "(01) Category" (Mono, opacity .75) + title 32px Geist 500 −0.035em + year right; `y 16→0 + opacity`, `.45s cubic-bezier(.22,1,.36,1)`, delay .15.
- `data-cursor="View"`; keyboard arrows move focus; mobile (<700px container) → scroll-snap carousel, cards 78% wide, aspect 4/5, meta below card (labels text token).

### Kinetic Wheel (home Capabilities + /services)
- 6 items, step **22°**, perspective **1400px**; wheel radius = `itemH/2 / tan(step/2)`, itemH desktop 84 (×1.05 visual step), mobile 44.
- Items absolutely positioned `rotateX(-i*22deg) translateZ(radius)` on preserve-3d group; backface hidden; opacity = `cos(|angleDistance| clamped 90°)^1.6`.
- Rotation value = scroll progress×(items−1)×step + dragOffset, clamped ±0.4 step; **spring(120, 22, 0.6)**.
- Sources of input: ScrollTrigger progress over the wheel container (container height = preview height + items×320px, sticky top 110px); pointer drag (pointerdown capture, dy×0.35, release snaps to nearest); ArrowUp/Down/Left/Right keys; click item.
- Active item: title accent color + x 12 (0.3s), counter "(01/06)" Mono.
- Blur-on-scroll: `blur(min(|scrollY|/3000, .8px))` applied to wheel while scrolling (spring-smoothed).
- Mask fade top/bottom: `linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)`.
- Two 1px divider lines above/below wheel (border token), gap itemH/2+8.
- Preview card beside wheel: image 4/5 (max-height `calc(100vh - 300px)`, min 260), image crossfade 0.2s, counter overlay `mixBlendMode: difference` #F2F1EE, text 16px muted, tag pills (Mono, 1px border, radius 999, padding 5/10).
- Mobile <760px: flat list rows (border-bottom), hover/focus/click selects, preview compact 16/9.

### Velocity Marquee (home clients; reused small on /studio lanyards)
- rAF (gsap.ticker) x-position loop over 3 copies of content, wrap by modulo content width; base speed 60px/s, direction left.
- Scroll velocity (ScrollTrigger `self.getVelocity()`) → **spring(400, 50)** → multiplier `[-1500,0,1500] → [-5,0,5]` unclamped; speed = base × (1 + |v|); direction flips when v sign flips.
- **Velocity skew:** skewX `[-2500,0,2500] → [12,0,-12]`.
- Text 72px Geist 500 tracking −0.04em lh 1.1, separator ✳ accent, gap 32; role="marquee" aria-label; outline variant available (`-webkit-text-stroke: 1px`).
- Reduced-motion: static wrapped row, font ×0.6.

### Numbers (home stats)
- Grid 4 cols gap 24 (tablet/phone 2 cols), cards border-top 1px text token, padding-top 16, gap 56 internal.
- Reveal per card: opacity 0 + y 30 → spring feel, stagger **0.08** (0/.08/.16/.24), duration .8, re-triggers on every re-entry (threshold 0.3). GSAP: ScrollTrigger + `gsap.fromTo` with tuned ease (`back.out(1.1)` starting point).
- Numbers 96px Geist 500 tracking −0.05em; "(0n)" Mono muted; label 16px muted.

### Playground Image Trail (home)
- Section ≥620px tall (tablet 560, phone 640), cursor: crosshair.
- On pointermove (mouse only): spawn if cursor moved ≥90px since last spawn; image 200×250px, radius 4, rotation random ±8°(×2 initial), max 11 concurrent, lifetime 0.9s.
- Enter: opacity 0→1, scale .6→1, rotate rot×2→rot, **spring(260, 22)**; exit: opacity→0, scale→.85, y→+24, .5s, then remove node.
- Center content behind: eyebrow Mono muted + title Geist 56px −0.045em weight 500 max-width 820 text-wrap balance; `(04) Playground` / "Move your cursor. Fridays are for side quests."
- Touch/reduced-motion fallback: 3-col grid of first 6 images.

### Text reveals
- **WordReveal** (manifesto, intros, section bodies): split words; initial `filter: blur(6px), opacity .001, y 18` → visible; per-word stagger .05s, duration .7, spring feel ≈ `back.out(1.2)` (tune); trigger in-view threshold 0.3, once.
- **CharReveal** (CTA heading): split chars; initial `blur(10px), opacity .001, rotate 8deg, y 40` → visible; per-char stagger .05s, duration .8, ≈ `back.out(1.5)` (tune); trigger in-view 0.3.
- Splitter must wrap words in `white-space: nowrap` spans (no mid-word breaks) and chars inside words; preserve nbsp.

### ScrambleText (CTA email, /contact email)
- rAF progressive decode 0.9s: chars before resolve-index show glyph `#%&*+=/<>?ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`; spaces preserved; trigger on appear (in-view 0.6, once) **and** on hover (CTA email = hover only per home usage).
- Color 26px/36px/48px (phone/tablet/desktop) Geist 500 −0.04em; hover color → accent; `font-variant-numeric: tabular-nums`; width max-content.

### Custom cursor (site-wide, desktop fine-pointer only)
- Inject `html * { cursor: none }` except inputs/textareas/contenteditables; component hidden on touch/reduced-motion (reduced-motion fallback: static ring graphic).
- Follow: x/y **spring(380, 32, 0.5)**; fade in 0.2s on first move.
- Modes (sized by **spring(300, 26)** width/height, translate(-50%,-50%), radius 999):
  - **default**: 36px ring, 1px border white, 6px white dot centered, outer wrapper `mix-blend-mode: difference`, z 10000, fixed.
  - **magnet**: over `button, [role=button], [data-magnetic], a` with height <80px → pill = element box +14px, centers on element with 0.25 lerp pull, blend off.
  - **label**: over `[data-cursor]` (uses attr value) or links containing an image (uses default label "View") → 86.4px solid accent circle, label Mono 11px uppercase color `#0C0C0C`, blend off.
- Re-detect target under cursor on scroll via `elementFromPoint`; hide when pointer leaves document.

### Theme toggle (header right)
- 36×36 round button, 1px border (border token), icon 18px currentColor.
- SVG sun/moon morph: whole svg rotate 0→−90° **spring(260, 22)**; center circle r 4.5→8; mask circle slides cx 30→17 / cy −6→7 (crescent bite); 8 ray lines (45° steps, x 12, y 1.8→4.2, strokeWidth 1.6, round caps) fade out.
- Logic: init from localStorage → else system pref; write `data-idept-theme` + `color-scheme`; dispatch `latina-dev:theme` CustomEvent; listen to system change while unset.

### Header
- Sticky top 0, z 10, height 68px, transparent (no blur, no hide-on-scroll). Desktop: wordmark left ("LATINA DEV©" 15px Geist 600 −0.01em), center menu links with mono index ("Work (01)" … "Contact (05)"), right = status dot + "Booking Q1 2027" (Mono) + theme toggle.
- Status dot: 8px accent circle, loop opacity 1→0.25 + rotate 360°, 1.1s, ease [.44,0,.56,1], mirror repeat, pause when offscreen (GSAP repeat: 1, yoyo: true... i.e., `repeatDelay: 0`, `yoyo`, `repeat: -1`).
- Phone ≤809.98px: wordmark + toggle + burger (nav hidden).

### Burger overlay (portal to body)
- Trigger icon 40×40: two 26×1.5px lines; open: top→top 4.5 + rotate 45, bottom (width 62%, top 8.5)→top 4.5 + width 100% + rotate −45; .35s ease [.76,0,.24,1].
- Overlay: fixed inset 0 bg bg-token; **clip-path reveal** `inset(0 0 100% 0)→inset(0 0 0 0)` .55s ease [.76,0,.24,1] (close reverses with .2s delay); per-link `y 110%→0%` in overflow-hidden row, .8s same ease, stagger .07 + baseline .07; divider lines scaleX 0→1 origin-left .7s opacity .2; links show "(01)" index Mono opacity .5; Escape / link click closes; body scroll locked while open.

### Journal (home section, /journal, article pages)
- Card: image wrap 300px tall radius 4 overflow clip; **whileHover scale 1.06** (≈ spring(200,20) or `.3s power2.out` — tune); category in accent, date Mono muted, title h3.
- Home: 3-col grid gap 40/24; /journal: featured card (large image + "Read article ↗") + archive rows (date, category, title, border-bottom rows, hover indent/sweep); article page: hero (← Journal, category/date/read-time Mono, title, excerpt) + cover + body sections (h3 + paragraphs) + "Written by…" + next-article row.

### /work index
- Intro (Mono label + h1 + filter line + description), Project List: 6 Project Cards (cover image wrap radius 4, title 24–32px, blurb, category + year Mono row) with hover scale-1.06 covers + CTA block "Your project?".

### /work/[slug] case study
- Case Intro: "(Case Study)" Mono + category + h1 title + subtitle; Meta table (dl): Client / Year / Role / Services; Cover image; Story "(01) Overview Scroll to read ↓" with h3 paragraphs (challenge/approach/what-we-made/result); Gallery (2-col image grid radius 4); Results "(02)" with 2 stat blocks (big number 96px + label); Next Project row (↗ next slug title) links.

### /studio
- Intro: "(Studio) About us" + h1 "Nine people, one studio dog, zero beige." + Est. 2014 paragraph + Studio Image.
- Values: 4 numbered rows "(01) Ideas over decoration …" border-top rows (title h3 + body muted).
- Team: **Lanyard badges** — 4 cards (radius 6, surface bg): each has marquee strip "LATINA DEV ✳ " repeating (CSS keyframes translateX −50% loop, slow linear), badge body: "STUDIO PASS 2026" Mono, name, role, "LD-000n", "ID©", footer line "If found, please return to the internet."; hover tilt (small rotate spring) tune live.
- CTA reuse.

### /services
- Intro; **Kinetic Wheel** (reuse home component, data = 6 services); "In detail" **Accordion** 6 rows: border-top rows "(01) Brand Identity" + plus icon (rotate 45° when open, .3s), body height animate (gsap height auto↔0, .45s ease [.22,1,.36,1]), body = paragraph + tag line Mono; first row open by default ("Open" state in source).
- Process: **Sticky Stack** — 4 step cards radius 6 z1–4, alternating bg surface/inverted, sticky `top: 110px + i*24px`; each following card scrolls over; previous card scales toward .96 + dims (ScrollTrigger scrub per card boundary, tune).
- Engagement: 3 pricing cards (duration Mono, title, blurb, ✳ bullet lines accent, price line).
- FAQ: same Accordion, 4 questions, all closed.
- CTA "Book an intro call".

### /contact
- Intro "Say hello"; ScrambleEmail large (hover); **Contact form** (UI only): Name / Email / Company / Budget (select: €10k–€25k / €25k–€50k / €50k–€100k / €100k+) / Project (textarea), styled inputs (transparent bg, border-bottom token, focus accent), Submit button component (hover invert + icon shift); Info column: New business / Studio — Berlin / Press & careers emails.
- Submit = no-op with small success toast inline (UI-only, honest label "Demo form — no backend").

### Site-wide
- **Custom cursor** on all pages; `data-cursor="View"` on work cards, `data-cursor="Drag"` on wheel.
- **Footer** (all pages): Top = "Got a weird idea? Good. Tell us everything." + ScrambleEmail + ↗; Columns: (Studio) address/phone, (Sitemap) links, (Social) Instagram/LinkedIn/Are.na/Read.cv (dummy `#` links), (Newsletter) blurb + Subscribe button (UI-only); **Giant Wordmark** "LATINA DEV" full-width SVG-preserved text (Geist 600 −0.06em lh 1, `viewBox`-scaled to 100% width — implement as inline SVG `<text>` with textLength or width-100% trick); Bottom bar border-top: "© 2026 LATINA DEV. All rights reserved." / credit "Based on the Internet Dept template (Noel Dario Andres) — rebuilt as latina-dev" / "Berlin — Worldwide".
- **Page transitions:** source = plain Framer page loads (no transition choreography detected) → none; use next/link everywhere.
- `scrollRestoration: manual` + `scrollTo(0,0)` on route change (reload-mid-page gotcha).

## Content & rebrand rules

- Wordmark: **LATINA DEV©**; Giant wordmark **LATINA DEV**; brand line "Independent creative agency Berlin" (keep); email `hello@latina-dev.studio`; press/jobs `press@` / `jobs@latina-dev.studio`; phone keep +49 30 1234 5678; address keep Torstraße 109.
- All copy keeps the source's tone; every "Internet Dept" → "Latina Dev"; © 2026.
- Team: keep 4 fictional members (Mika Lindqvist / Ada Okafor / Jonas Weber / Lea Marchetti) with badge IDs LD-0001…0004.
- Nav: Work / Studio / Services / Journal / Contact as real pages; CTA "Start a project" → /contact; status "Booking Q1 2027".
- **Images: zero framerusercontent hotlinks.** Source all 20+ images fresh (stock: WebSearch-sourced CDN URLs, Wikimedia Commons, Pexels direct files), download to `public/images/`, visually verify every download, name by slot (`hero-window.jpg`, `work-soft-machines-cover.jpg`, `trail-01.jpg` … `team-mika.jpg`). Grayscale-treat where source is grayscale (hero stairs, studio image).

## Constraints

- Next.js 15 + React 19 + TypeScript (pin ts 5), Tailwind 4, **gsap 3.13+** (ScrollTrigger included), vitest + @testing-library/react + jsdom; no other animation libs.
- Dev server port **4320** (check `lsof -i :4320` first); never `next build` over a running dev server.
- One git commit per task (never batch fixes).
- Test config gotchas (from series memory): vitest `globals: true`, vite plugin + `@testing-library/dom` peers, root-level `css.postcss.plugins: []`; next/font mock in vitest; framer hover-era tests now use pointer events with `pointerType: 'mouse'`; gsap under jsdom creates tweens but rAF doesn't tick — assert tween/initial-state/spring math, not advanced timelines.
- Page transitions none; `next/image` for local images; `next/font/google` Geist + Geist Mono.
