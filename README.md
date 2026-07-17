# Riya Hule — Portfolio (Next.js)

Converted from the original static HTML/CSS/JS build into a Next.js 14 (App Router) + TypeScript project. Same look, same interactions:

- Boot-sequence preloader with typed lines and a progress bar
- Typewriter effects (hero tagline + email reveal)
- Draggable sticky notes on "the desk" (pointer events, resettable)
- Scroll-triggered reveal animations (`IntersectionObserver`)
- Respects `prefers-reduced-motion`
- Fonts (Fredoka / Space Grotesk / JetBrains Mono) loaded via `next/font/google`

## Structure

```
app/
  layout.tsx      – fonts + metadata
  page.tsx         – assembles all sections
  globals.css      – all design tokens & styles (converted 1:1 from the original CSS)
components/
  Preloader.tsx
  Nav.tsx
  Hero.tsx
  Mascot.tsx       – the waving SVG character
  DeskSection.tsx  – draggable canvas
  StickyNote.tsx
  Experience.tsx
  About.tsx
  Education.tsx
  Contact.tsx
  Footer.tsx
  Reveal.tsx       – reusable scroll-reveal wrapper
hooks/
  useTypewriter.ts
  useReveal.ts
```

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Notes / things you'll probably want to personalize

- The "View project →" links and social links (GitHub, LinkedIn, Resume) are placeholder `#` hrefs — swap in real URLs.
- Content (projects, experience, skills, education) lives directly in each component as typed data — easy to move into a CMS or JSON file later if you want.
- Sticky note positions live in `DeskSection.tsx` (`INITIAL_NOTES`); drag state is per-note in React state rather than direct DOM manipulation, since the original vanilla-JS version mutated inline styles directly.
