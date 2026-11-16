# latina-dev Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Framer "Internet Dept" template (16 pages) as **LATINA DEV©** in Next.js 15 with 1:1 motion fidelity using GSAP + a hand-rolled spring utility.

**Architecture:** App-router Next.js app; shared animation primitives (`lib/spring.ts` SpringValue on `gsap.ticker`, `lib/gsap.ts`, `lib/split.ts`) feed every animated component; content as typed data modules in `src/data`; theme via `data-idept-theme` + CSS custom properties; CSS `position: sticky` for pinned stages (source-faithful), ScrollTrigger only for progress/velocity/trigger.

**Tech Stack:** Next.js 15, React 19, TypeScript 5, Tailwind 4, GSAP 3.13+ (ScrollTrigger), vitest + @testing-library/react + jsdom.

**Spec:** `docs/superpowers/specs/2026-11-29-latina-dev-design.md` (all animation params verbatim there — read it first).

## Global Constraints

- Every animated file: `'use client'`; SSR-safe (guard `window`/`document`).
- Animation params come from the spec, not invented. Springs = `SpringValue` with decoded `{stiffness, damping, mass}`; one-shot reveals = GSAP tweens with spec'd eases.
- `motion: auto` pattern: `useReducedMotion()` gates every animated component to its static fallback (spec lists each fallback).
- Mouse-only interactions gate on `(hover: hover) and (pointer: fine)` and `pointerType === 'mouse'`.
- Brand: **LATINA DEV©**; email `hello@latina-dev.studio`; no framerusercontent URLs anywhere; all images local under `public/images/`.
- Dev port 4320; check `lsof -i :4320` before starting; never build while dev server runs.
- One commit per task, messages `feat:/test:/chore: …`.
- Tailwind screens: `phone: '0px…809.98px'`-equivalent via `max-phone`/`tablet`/`desktop` custom breakpoints matching spec exactly.
- vitest: `globals: true`, jsdom, root-level `css.postcss.plugins: []`, mock `next/font` (series-standard setup, Task 1).

## Review Focus

1. **Theme flash (FOUC):** theme must apply before first paint — inline script in `<head>` sets `data-idept-theme` from localStorage/system before hydration; test pins that layout embeds the bootstrap script. (Task 2)
2. **Non-mouse input leaks:** trail spawn / cursor / magnet / parallax must ignore `pointerType !== 'mouse'` and coarse pointers; each has a test feeding `pointerType: 'touch'`. (Tasks 7, 9, 13, 15)
3. **Reduced-motion fallbacks:** trail→grid, wheel→flat list, marquee→static wrap, cursor→nothing, hero→static image; tests toggle matchMedia mock. (Tasks 9, 13, 15, 2)
4. **Spring convergence/params:** SpringValue must converge to target with given stiffness/damping/mass and survive `dt` jitter; pure math tests. (Task 3)
5. **SSR/ScrollTrigger crash:** ScrollTrigger registration and `getVelocity()` must not throw without window; guard + smoke render of every page. (Task 3, page tasks)

---

### Task 1: Scaffold Next.js app with GSAP + vitest toolchain

**Files:**
- Create: project root at `/Volumes/DEVELOP/DEV/STUDIO/project-cloning/latina-dev/` (docs/ already exists — scaffold around it)
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `src/app/layout.tsx`, `src/app/page.tsx`, `vitest.config.ts`, `vitest.setup.ts`, `.gitignore`
- Test: `tests/smoke.test.tsx`

**Interfaces:**
- Produces: runnable app on port 4320; vitest command `pnpm vitest run` (or npm); `src/app/layout.tsx` imports `globals.css`.

- [ ] **Step 1: Scaffold** — run `create-next-app@latest` in a temp dir (TS, Tailwind 4, app router, no src-refs off, no import alias needed → use `@/*`), move its contents into `latina-dev/` (folder is non-empty: merge, don't delete `docs/`). Add deps: `gsap`, dev: `vitest @vitejs/plugin-react @testing-library/react @testing-library/dom @testing-library/jest-dom jsdom`.
- [ ] **Step 2: Configure vitest** — `vitest.config.ts` with react plugin, `globals: true`, environment jsdom, setup file; root `postcss.config.mjs` keeps `plugins: []` for tests (series gotcha). `vitest.setup.ts` imports `@testing-library/jest-dom`; mock `next/font/google` to identity objects returning `{ className, variable }`.
- [ ] **Step 3: Smoke test**

```ts
// tests/smoke.test.tsx
it('renders home placeholder', () => {
  render(<div>latina-dev</div>);
  expect(screen.getByText('latina-dev')).toBeInTheDocument();
});
```

- [ ] **Step 4: Verify** — `vitest run` PASS; `npm run dev -p 4320` serves 200 (check `lsof -i :4320` first); stop server.
- [ ] **Step 5:** `git init` + commit `chore: scaffold next15 + tailwind4 + gsap + vitest`.

---

### Task 2: Design tokens, fonts, theme system + toggle

**Files:**
- Create: `src/app/globals.css`, `src/components/theme/ThemeToggle.tsx`, `src/lib/theme.ts`, `src/lib/hooks/useReducedMotion.ts`, `src/lib/hooks/useMediaQuery.ts`
- Modify: `src/app/layout.tsx` (fonts, inline theme script, body tokens)
- Test: `tests/theme.test.tsx`

**Interfaces:**
- Produces: CSS vars `--bg --surface --text --muted --border --accent` (values per spec table) on `[data-idept-theme="light|dark"]`; `useTheme(): {theme, toggle}`; `useReducedMotion(): boolean`; `useMediaQuery(q): boolean`; `THEME_EVENT = 'latina-dev:theme'`.
- Fonts: `next/font/google` Geist (weights 400 500 600 900) + Geist_Mono (500), exposed as `--font-geist` / `--font-geist-mono`, wired into Tailwind theme.

- [ ] **Step 1: Failing test** — render ThemeToggle: clicking swaps `document.documentElement.dataset.ideptTheme` between light/dark, persists `localStorage`, dispatches `THEME_EVENT`; default = system pref via mocked matchMedia. Inline script presence test: `layout.tsx` source contains `data-idept-theme` bootstrap before hydration (`renderToString(layout)` check or string read).
- [ ] **Step 2:** run, verify FAIL.
- [ ] **Step 3: Implement** — spec §Global design tokens + §Theme toggle exactly (SVG mask-crescent icon, rotate −90 spring via SpringValue(260,22) from Task 3 — import lazily; if Task 3 not merged yet, wire plain CSS transition now and swap in Task 3). Tailwind 4: define tokens in `globals.css` `@theme inline` + `:root`/`[data-idept-theme]` blocks; `color-scheme` per theme.
- [ ] **Step 4:** run, verify PASS.
- [ ] **Step 5:** commit `feat: theme tokens, fonts, toggle with sun/moon morph`.

---

### Task 3: GSAP core + SpringValue + velocity helper

**Files:**
- Create: `src/lib/gsap.ts`, `src/lib/spring.ts`, `src/lib/scrollVelocity.ts`
- Test: `tests/spring.test.ts`

**Interfaces:**
- Produces: `import { gsap, ScrollTrigger } from '@/lib/gsap'` (client-guarded registration, idempotent). `new SpringValue(value: number, {stiffness, damping, mass})` → `.set(target)`, `.get()`, `.onUpdate(cb): unsub`, `.destroy()`; integrates semi-implicit Euler on `gsap.ticker` with clamped dt ≤ 32ms, stops ticking when settled (|x−target|<.01 && |v|<.01). `trackScrollVelocity(st: ScrollTrigger): SpringValue` — springs st velocity with (400, 50).
- Consumers: Tasks 5, 7, 9, 10, 12, 13, 21, 22.

- [ ] **Step 1: Failing math tests** (no DOM): with (140,30,0.4), `set(1)`, tick dt=1/60 ×600 → get() ≈1 (±.001); settles (ticker removed); overshoot count ≤ 2 for (120,22,.6); dt jitter [1/120, 1/30] never diverges (x finite); onUpdate fires per change with value.
- [ ] **Step 2:** FAIL (module missing).
- [ ] **Step 3: Implement** per spec §SpringValue.
- [ ] **Step 4:** PASS; also `gsap.registerPlugin(ScrollTrigger)` guarded `typeof window !== 'undefined'`.
- [ ] **Step 5:** commit `feat: gsap core + SpringValue spring physics`.

---

### Task 4: Split text + WordReveal + CharReveal

**Files:**
- Create: `src/lib/split.ts`, `src/components/text/WordReveal.tsx`, `src/components/text/CharReveal.tsx`
- Test: `tests/reveal.test.tsx`

**Interfaces:**
- Produces: `splitWords(el): HTMLElement[]` (word spans, `white-space: nowrap`, chars inside each word as spans; preserves nbsp); `splitChars(el): HTMLElement[]`. `<WordReveal as="p" className children>` and `<CharReveal>` — split on mount, `gsap.fromTo` initial states per spec §Text reveals (word: blur 6px/opacity .001/y18, stagger .05, .7s `back.out(1.2)`; char: blur 10px/.001/rotate 8deg/y40, stagger .05, .8s `back.out(1.5)`), ScrollTrigger `start: 'top 70%'` threshold 0.3, once.
- Consumers: Manifesto (10), CTA (17), page intros (19–25).

- [ ] **Step 1: Failing tests** — split preserves text content and word count for "Stay weird  always" (nbsp kept, 3 words); WordReveal renders children text intact (`getByText` matches), spans carry initial `opacity: 0.001` inline style; CharReveal same for chars; reduced-motion → no split, no inline transforms.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: word/char split reveals`.

---

### Task 5: Header (desktop nav, status dot, LiveClock) + burger icon

**Files:**
- Create: `src/components/header/SiteHeader.tsx`, `src/components/header/BurgerIcon.tsx`, `src/components/header/LiveClock.tsx`
- Test: `tests/header.test.tsx`

**Interfaces:**
- Consumes: `useTheme`, SpringValue.
- Produces: `<SiteHeader>` — sticky h-68px transparent; nav links Work/Studio/Services/Journal/Contact with `(0n)` Mono indices; status dot GSAP yoyo loop (opacity 1→.25 + rotate 360°, 1.1s `[.44,0,.56,1]`, pause offscreen via ScrollTrigger toggle); `LiveClock(timeZone)` ticking `Intl.DateTimeFormat('en-GB', {hour:'2-digit',minute:'2-digit',second:'2-digit'})` 1s; `<BurgerIcon open onToggle>` morph per spec (two lines, .35s `[.76,0,.24,1]`); `phone:` breakpoint hides nav/burger wiring to Task 6 overlay. All links `next/link`.

- [ ] **Step 1: Failing tests** — 5 nav links with correct hrefs; clock renders `–:–:–` placeholder then updates (fake timers); burger icon aria-expanded flips; status dot element exists with accent bg class.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: header nav + live clock + burger icon`.

---

### Task 6: Burger overlay

**Files:**
- Create: `src/components/header/BurgerOverlay.tsx`
- Modify: `SiteHeader.tsx` (portal render, body scroll lock)
- Test: `tests/burger.test.tsx`

**Interfaces:**
- Consumes: BurgerIcon.
- Produces: `<BurgerOverlay open onClose>` portal → fixed inset-0; GSAP timeline: container `clipPath inset(0 0 100% 0)→inset(0 0 0 0)` .55s `[.76,0,.24,1]`; per-link `yPercent 110→0` .8s stagger .07; divider scaleX 0→1 .7s origin-left opacity .2; reverse on close (delay .2); Escape + link click → `onClose`; `role="dialog" aria-modal`; links mirror header (with `(0n)`).

- [ ] **Step 1: Failing tests** — open=true renders portal with 5 links; close animates then unmounts (waitFor removed); Escape key calls onClose; body overflow hidden while open.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: burger overlay clip-path reveal`.

---

### Task 7: Custom cursor

**Files:**
- Create: `src/components/cursor/CustomCursor.tsx`
- Modify: `layout.tsx` (mount once)
- Test: `tests/cursor.test.tsx`

**Interfaces:**
- Consumes: SpringValue(380,32,.5) follow; SpringValue(300,26) size.
- Produces: `<CustomCursor size={36} viewLabel="View" blend />` — injects `cursor:none` style (`id: latina-cursor-style`, skip inputs); modes default/magnet/label per spec §Custom cursor; `data-cursor` attr = label text; image-link fallback label; `elementFromPoint` re-detect on scroll; hidden for touch/reduced-motion (renders nothing).

- [ ] **Step 1: Failing tests** (pointer events with `pointerType:'mouse'`): default mode renders 36px ring + dot with `mix-blend-mode: difference`; hover over mock `<button data-cursor="View">` → accent circle + label text "View"; hover over `<button>` ≥ some size → magnet size = box+14; `pointerType:'touch'` event → no mode change; reduced-motion → renders null.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: 3-mode custom cursor`.

---

### Task 8: Footer (inverted panel + giant wordmark)

**Files:**
- Create: `src/components/footer/SiteFooter.tsx`, `src/components/scramble/ScrambleText.tsx` (first consumer: footer email)
- Test: `tests/footer.test.tsx`

**Interfaces:**
- Consumes: ScrambleText (defined here per spec §ScrambleText: rAF progressive decode .9s, glyphs, hover+appear trigger, tabular-nums, hover→accent).
- Produces: `<SiteFooter>` — inverted panel (bg=text token, text=bg token); Top row: "Got a weird idea? Good. Tell us everything." + `<ScrambleText text="hello@latina-dev.studio" link>`; 4 columns (Studio address, Sitemap 5 links, Social 4 dummy links, Newsletter blurb + Subscribe button); Giant wordmark **"LATINA DEV"** as inline SVG `<text>` stretched to 100% width (Geist 600, tracking −0.06em, lh 1); Bottom bar: © 2026 LATINA DEV · template credit "Based on the Internet Dept template (Noel Dario Andres) — rebuilt as latina-dev" · "Berlin — Worldwide".

- [ ] **Step 1: Failing tests** — footer inverted: root has expected bg/text token classes; all 11 links present; ScrambleText decodes to full email after rAF ticks (fake timers + `performance.now` mock); giant wordmark is `<svg>` with viewBox and text "LATINA DEV".
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: footer + scramble text`.

---

### Task 9: VelocityMarquee

**Files:**
- Create: `src/components/marquee/VelocityMarquee.tsx`
- Test: `tests/marquee.test.tsx`

**Interfaces:**
- Consumes: `trackScrollVelocity`.
- Produces: `<VelocityMarquee items: string[] separator="✳" speed=60 size=72 direction="left" skew outline?>` — 3 content copies, ticker-driven x wrap modulo width; speed×(1+|v|), direction flips on v sign; skewX from velocity (spec §Velocity Marquee); `role="marquee"` aria-label join; reduced-motion → static wrapped ×0.6 font.

- [ ] **Step 1: Failing tests** — renders 3 aria-hidden copies + 1 live; ticker math: expose internal `step(dt, velocity)` (unit-test wrap: x wraps into [−w,0]); velocity 1500 → speed×(1+5)=360px/s direction flip; skew = +12 at v −2500. (Expose via `useImperativeHandle` ref or module-level pure fn `wrapX(x,w)` + `speedMultiplier(v)` + `skewFor(v)` — prefer pure fns.)
- [ ] **Step 2:** FAIL. **Step 3:** implement (pure fns in `src/lib/marqueeMath.ts`). **Step 4:** PASS. **Step 5:** commit `feat: velocity marquee`.

---

### Task 10: Home — Hero "Scroll to open"

**Files:**
- Create: `src/components/hero/HeroScroll.tsx`, `src/components/hero/HeroLabels.tsx`
- Test: `tests/hero.test.tsx`

**Interfaces:**
- Consumes: SpringValue(140,30,.4) progress; SpringValue(80,20) parallax; LiveClock.
- Produces: `<HeroScroll>` per spec §Hero — section 100vh+120vh; sticky stage; ScrollTrigger (`start:'start start'`, `end:'end end'`, onUpdate→spring.set(self.progress)); onUpdate maps: clipPath inset(33% 36% round 6px)→inset(0%) over p≤.85; img scale 1.35→1; words x ∓55vw + fade .55–.85; overlay 0→.25; dual-layer words (dark outside / #F2F1EE inside clip, same layout); pointer parallax ±24px mouse-only; labels 4 corners + clock; h1 `clamp(56px,15.5vw,280px)` 600 −0.055em lh .85 ("LATINA" / "DEV©"); reduced-motion → static fallback; window image = `/images/hero-window.jpg`.

- [ ] **Step 1: Failing tests** — renders two word layers identical text; initial clipPath computed style = inset(33% 36% round 6px) (after gsap.set); corner labels present incl. coords; pointermove `pointerType:'mouse'` sets parallax springs target ≠0, `pointerType:'touch'` no-op; reduced-motion path renders static variant (no ScrollTrigger create — spy).
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: hero scroll-to-open with clip-path window`.

---

### Task 11: Home — SectionHead + Manifesto + intro shell

**Files:**
- Create: `src/components/sections/SectionHead.tsx`, `src/components/sections/Manifesto.tsx`, `src/components/ui/Button.tsx`
- Test: `tests/manifesto.test.tsx`

**Interfaces:**
- Consumes: WordReveal.
- Produces: `<SectionHead label="(00) Manifesto" right="Est. 2014 — Berlin" />` (Mono muted labels, border-bottom, 280px left col / flex-1 right col desktop; stacks on phone); `<Button href label variant?>` — 56px height, 1px border, radius 4, hover invert (bg↔text tokens) — consumed by Tasks 17, 19, 22, 25; `<Manifesto>`: h2 WordReveal "We're a small, stubborn studio for brands that would rather be remembered than liked. " + muted span continuation + buttons "About the studio" → /studio, "Our services" → /services.

- [ ] **Step 1: Failing tests** — SectionHead renders both labels with border class; manifesto text present with muted continuation span; 2 links correct hrefs.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: section head + manifesto`.

---

### Task 12: Home — Work accordion image row

**Files:**
- Create: `src/components/work/WorkImageRow.tsx`
- Test: `tests/work-row.test.tsx`

**Interfaces:**
- Consumes: `projects` data (Task 18 — define minimal local fixture now, swap to data import in Task 18).
- Produces: `<WorkImageRow projects>` per spec §Selected Work — flexGrow spring(170,26,.9) hover accordion, image scale 1.15→1 `1.1s cubic-bezier(.22,1,.36,1)`, brightness .8, shade overlay, vertical label rotate(180deg) vertical-rl, meta reveal y16→0 delay .15, `data-cursor="View"`, keyboard arrows, mobile <700px container → snap carousel 78%; links `/work/[slug]`.

- [ ] **Step 1: Failing tests** — 6 cards render, first title "Soft Machines"; hover card 1 → its aria-expanded/flexGrow target set (assert spring target or class), others compressed; vertical label present on non-hovered (opacity 1 vs 0 after hover state change); links to `/work/soft-machines`; touch container (`matchMedia` <700px) renders carousel variant.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: work accordion image row`.

---

### Task 13: KineticWheel

**Files:**
- Create: `src/components/wheel/KineticWheel.tsx`, `src/lib/wheelMath.ts`
- Test: `tests/wheel.test.tsx`

**Interfaces:**
- Consumes: SpringValue(120,22,.6); `services` data (Task 18 fixture now).
- Produces: pure fns `radiusFor(itemH, stepDeg)`, `opacityFor(angle, activeAngle, stepDeg)` (`cos^1.6` clamped 90°), `blurFor(scrollY)`; `<KineticWheel items={ServiceItem[]} showPreview stickyTop=110 scrollPerItem=320 step=22 perspective=1400>` per spec §Kinetic Wheel — CSS 3D wheel, scroll + drag(.35) + keys + click, active accent + x12, counter `(0n/06)`, mask fade 22/78%, divider lines, blur-on-scroll, preview card crossfade .2s, mobile <760px flat list, `data-cursor="Drag"`, aria listbox.

- [ ] **Step 1: Failing math tests** — radiusFor(88.2,22) ≈ 88.2/2/tan(11°); opacityFor(0)=1, opacityFor(22)=cos22°^1.6, opacityFor(90)=0; blurFor(3000)=0.8, blurFor(9000)=0.8.
- [ ] **Step 2: Failing component tests** — renders 6 options with aria-selected on first; ArrowDown activates item 2 (spring target = step); pointerdown+move dy 100 → rotation offset −35; preview title swaps to active item; reduced-motion → flat list.
- [ ] **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: kinetic wheel 3D services`.

---

### Task 14: Home — Stats grid

**Files:**
- Create: `src/components/stats/StatsGrid.tsx`
- Test: `tests/stats.test.tsx`

**Interfaces:**
- Produces: `<StatsGrid stats={{value,label}[]}>` — grid 4 cols gap 24 (`tablet:grid-cols-2 phone:grid-cols-2`), border-top cards; ScrollTrigger batch: `gsap.fromTo(y:30, opacity:0 → 1, back.out(1.1) .8s, stagger .08)` re-triggering (`toggleActions: 'restart none none reset'`, threshold .3 via `start: 'top 70%'`).

- [ ] **Step 1: Failing tests** — renders data ("12 Years online", "140+ Projects shipped", "31 Awards & mentions", "9 People, one studio dog"); 4 cards each with `(0n)` Mono index; cards start with opacity 0 inline style (gsap.fromTo applied); 2-col class on phone mock.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: stats grid`.

---

### Task 15: Home — ImageTrail playground

**Files:**
- Create: `src/components/trail/ImageTrail.tsx`
- Test: `tests/trail.test.tsx`

**Interfaces:**
- Consumes: `trailImages` list (Task 18 fixture: 6 local `/images/trail-0n.jpg`).
- Produces: `<ImageTrail images eyebrow title>` per spec §Playground — spawn ≥90px travel, ≤11 nodes, lifetime .9s, enter spring(260,22) scale .6→1 rot ±8°, exit y24/.5s remove; crosshair cursor; touch/reduced-motion → 3-col grid of first 6.

- [ ] **Step 1: Failing tests** — pointermove mouse ×2 (distance <90) → 0 images; move 100px → 1 img child appended with rotation style; 13 rapid spawns (>90px each) → children capped 11; `pointerType:'touch'` → grid fallback with 6 `<img>`; reduced-motion → grid fallback.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: image trail playground`.

---

### Task 16: Home — Journal section + CTA block

**Files:**
- Create: `src/components/journal/JournalCard.tsx`, `src/components/sections/CallToAction.tsx`
- Test: `tests/home-sections.test.tsx`

**Interfaces:**
- Consumes: ScrambleText, CharReveal; `articles` fixture (Task 18).
- Produces: `<JournalCard article featured?>` — cover 300px clip radius 4, hover scale 1.06 (GSAP to on pointerenter .3s power2.out, back on leave), category accent + date Mono + h3 title, link `/journal/[slug]`; home grid 3 cols (featured variant for /journal Task 23). `<CallToAction>` — "(06) Next" label, CharReveal h1 "Let's make the internet weirder." 168px 600, "Start a project" → /contact, ScrambleEmail 48px; section padding per spec (160/180).

- [ ] **Step 1: Failing tests** — card renders title/date/category with accent class on category; link correct; hover sets scale tween (assert element style scale=1.06 after enter); CTA renders char-reveal heading + email scramble + button link.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: journal card + CTA block`.

---

### Task 17: Home page assembly

**Files:**
- Create: `src/app/page.tsx`
- Modify: `layout.tsx` (SiteHeader + CustomCursor + SiteFooter wrap)
- Test: `tests/home.test.tsx`

**Interfaces:**
- Consumes: Tasks 5–16 components.

- [ ] **Step 1: Failing test** — home renders in order: HeroScroll, Manifesto, WorkImageRow, Capabilities(SectionHead + KineticWheel), VelocityMarquee(6 clients: Nothing Studio/Arc Mobility/Kinfolk/Oatside/Hypha Labs/Museo Nuevo), StatsGrid, ImageTrail, Journal(3), CallToAction; header/footer/cursor present.
- [ ] **Step 2:** FAIL. **Step 3:** assemble with section paddings per spec. **Step 4:** PASS. **Step 5:** commit `feat: home page assembly`.

---

### Task 18: Data modules + all images sourced & downloaded

**Files:**
- Create: `src/data/projects.ts`, `src/data/articles.ts`, `src/data/services.ts`, `src/data/site.ts` (values/process/engagement/faq/team/clients arrays)
- Create: `public/images/…` (~26 files, named per spec §Images)
- Test: `tests/data.test.ts`

**Interfaces:**
- Produces (all tasks 19–25 consume):
```ts
type Project = { slug; title; category; year; blurb; client; role: string[]; services: string[]; cover: string; gallery: string[]; results: {value; label}[] };
type Article = { slug; category; date: string; readTime; title; excerpt; cover; sections: {heading; paragraphs: string[]}[]; author };
```
- Content: from decoded template pages (verbatim copy, INTERNET DEPT→Latina Dev; 6 projects with real meta from /work + /work/[slug] pages; 4 articles incl. "Naming things is hard…"; services 6 items with text+tags from KineticWheel defaults; values 4; process 4 steps; engagement 3; FAQ 4; team 4; stats 4).

- [ ] **Step 1: Failing data tests** — 6 projects with slugs soft-machines…copper-lab; 4 articles; every image path `startsWith('/images/')` and `fs.existsSync` in `public/images` (no framerusercontent strings anywhere in `src/`).
- [ ] **Step 2: Source images** — WebSearch for suitable stock CDN URLs per slot (hero: grayscale stairs/concrete architecture; work covers: robotics/e-commerce/campaign/gallery/motion/copper themes; trail 6 misc studio; journal 4; studio workspace; 4 team portraits `randomuser.me` allowed; wheel previews reuse work covers); download with curl → visually verify each (Read tool) → resize if >2400px → convert to jpg.
- [ ] **Step 3:** tests PASS. **Step 4:** commit `feat: content data + sourced local images`.

---

### Task 19: /work index

**Files:**
- Create: `src/app/work/page.tsx`
- Test: `tests/work-page.test.tsx`

**Interfaces:**
- Consumes: SectionHead pattern, WordReveal, ProjectCard (= JournalCard pattern generalized — extract `src/components/media/CoverCard.tsx` shared by work/journal if identical).

- [ ] **Step 1: Failing test** — renders Intro ("(Index) Work — 2019 → 2026" + h1 "Selected work for brave clients." + filter line "Identity · Websites · Motion · Campaigns · Products"), 6 ProjectCards (title+blurb+category+year), CTA "Your project? Your idea could be the seventh." + Start a project.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: /work index page`.

---

### Task 20: /work/[slug] case study

**Files:**
- Create: `src/app/work/[slug]/page.tsx`, `src/components/work/CaseStudy.tsx`
- Test: `tests/case-study.test.tsx`

**Interfaces:**
- Consumes: projects data; generateStaticParams for 6 slugs.

- [ ] **Step 1: Failing tests** — renders Case Intro ("(Case Study)" + category + h1 + blurb), Meta dl (Client/Year/Role/Services), Cover image, Story "(01) Overview Scroll to read ↓" with 4 h3 paragraphs, Gallery images, Results "(02)" 2 stat blocks, Next Project link cycles slug order; `notFound()` on unknown slug.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: case study template page`.

---

### Task 21: /studio (values + lanyard badges)

**Files:**
- Create: `src/app/studio/page.tsx`, `src/components/studio/Lanyard.tsx`
- Test: `tests/studio.test.tsx`

**Interfaces:**
- Consumes: site data (values/team); marquee strip CSS keyframes (local `lanyard.css` or styled-jsx: translateX −50% loop ~20s linear infinite).

- [ ] **Step 1: Failing tests** — Intro + h1 "Nine people, one studio dog, zero beige."; Values 4 rows numbered; 4 Lanyards with name/role/ID-000n, marquee strip contains "LATINA DEV ✳" repeated, footer line "If found, please return to the internet."; studio image renders.
- [ ] **Step 2:** FAIL. **Step 3:** implement (lanyard card radius 6 surface bg per spec; small hover tilt spring via SpringValue — pointer rotate ±4°, mouse-only). **Step 4:** PASS. **Step 5:** commit `feat: studio page + lanyard badges`.

---

### Task 22: /services (accordion, sticky stack, engagement, FAQ)

**Files:**
- Create: `src/app/services/page.tsx`, `src/components/accordion/Accordion.tsx`, `src/components/sections/StickyStack.tsx`
- Test: `tests/services.test.tsx`

**Interfaces:**
- Consumes: KineticWheel (reuse), Accordion (rows: border-top, "(0n)" label, plus icon rotate 45° .3s, body gsap height auto↔0 .45s `[.22,1,.36,1]`; controlled `defaultOpen` index 0 for services detail); StickyStack (cards sticky `top: 110px + i*24px`, radius 6, alternating surface/inverted bg z1–4, previous card scale→.96 + dim via ScrollTrigger scrub).

- [ ] **Step 1: Failing tests** — wheel renders (6 options); accordion: 6 service rows, row 1 open default, click row 2 → aria-expanded true + body height animates (style change), plus icon rotates; process 4 steps with sticky classes + alternating bgs; engagement 3 cards with prices "From €12k/€45k/Monthly retainer" + ✳ bullets accent; FAQ 4 rows all closed; CTA "Book an intro call".
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: services page`.

---

### Task 23: /journal index

**Files:**
- Create: `src/app/journal/page.tsx`
- Test: `tests/journal-page.test.tsx`

**Interfaces:**
- Consumes: JournalCard featured + archive rows.

- [ ] **Step 1: Failing test** — Intro "(Journal) Notes from the studio"; FeaturedCard (image + "Read article ↗") for slow-websites article; Archive list 3 remaining rows (date/category/title) with border-bottom + hover shift; links correct.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: journal index page`.

---

### Task 24: /journal/[slug] article page

**Files:**
- Create: `src/app/journal/[slug]/page.tsx`, `src/components/journal/ArticleBody.tsx`
- Test: `tests/article.test.tsx`

**Interfaces:**
- Consumes: articles data; generateStaticParams ×4.

- [ ] **Step 1: Failing tests** — hero: "← Journal" link, category/date/read-time Mono row, h1 title, excerpt; cover; body sections h3 + paragraphs; "Written by the LATINA DEV team" + "All articles ↗"; Next Article row links next slug (cycles); `notFound()` unknown slug.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: article template page`.

---

### Task 25: /contact (form UI + info)

**Files:**
- Create: `src/app/contact/page.tsx`, `src/components/contact/ContactForm.tsx`
- Test: `tests/contact.test.tsx`

**Interfaces:**
- Consumes: ScrambleEmail; Button component.

- [ ] **Step 1: Failing tests** — Intro "Say hello"; ScrambleEmail large; form fields Name/Email/Company/Project + Budget `<select>` with 4 options (€10k – €25k … €100k +); inputs transparent with border-bottom, focus accent class; Submit "Send message" → click shows inline "Demo form — no backend" note (no fetch); Info column 3 groups (New business, Studio — Berlin, Press & careers) with correct emails.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: contact page`.

---

### Task 26: Page transitions guard + scroll restoration + metadata

**Files:**
- Modify: `src/app/layout.tsx` (metadata titles per page, theme-color meta both themes), all `page.tsx` (`export const metadata` title "X — LATINA DEV"), `src/lib/scrollRestoration.ts`
- Test: `tests/meta.test.ts`

**Interfaces:**
- Produces: `scrollRestoration: 'manual'` + `window.scrollTo(0,0)` on route change (component in layout); metadata per page; sitemap.ts + robots.ts optional-but-cheap.

- [ ] **Step 1: Failing tests** — every route file exports metadata with "— LATINA DEV" suffix; layout includes scrollRestoration script. **Step 2:** FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5:** commit `feat: metadata + scroll restoration`.

---

### Task 27: Responsive + reduced-motion sweep, visual verification, spring tuning

**Files:**
- Modify: any component where live check disagrees with spec
- Test: full suite + build

- [ ] **Step 1:** `npm run build` (dev server stopped) — zero errors.
- [ ] **Step 2:** full-page screenshots of every route at 1440/900, 1000/800, 390/844 (IAB rAF-freeze known: judge layout/static states, not tween frames); compare against source screenshots (`/tmp/latina-analysis` + fresh browser captures).
- [ ] **Step 3:** tune spring feel differences (hero clip pacing, wheel snap, marquee skew, cursor follow) — one commit per fix `fix: <component> <what>`.
- [ ] **Step 4:** verify theme toggle + burger + cursor + wheel drag + trail live on dev server; `vitest run` green; final commit `chore: round-1 gates green`.

---

## Provenance of key params

All numbers in the spec were decoded from `framerusercontent.com/sites/7yuqnLq610WS7jsYuHVhOx/*` bundles (Hero `main page chunk`, ImageTrail/KineticWheel/ScrambleText plugin chunks, cursor/theme/burger in `script_main`) on 2026-11-29, and cross-checked live (dark/light screenshots, computed styles, clip-path initial value). Subpage structures extracted from server-rendered HTML of all 16 sitemap URLs.
