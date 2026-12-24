# UI excellence

The quality bar for new screens and redesigns. The brief and the project's own design system win
over this file; raise the quality inside the existing look, never start a second look beside it.

## Contents

- [Plan before building](#plan-before-building)
- [Motion](#motion)
- [Toolkit](#toolkit)
- [Quality floor](#quality-floor)
- [The generic look to avoid](#the-generic-look-to-avoid)
- [Prove it](#prove-it)

## Plan before building

1. Name the mode (Persuade, Experience, Operate, Read). A product with a marketing site and an app
   uses two modes, each in its place.
2. Read the brief and the existing tokens, components, fonts and `DESIGN.md`.
3. Find three to five best-in-class live references for this kind of screen and note what makes each
   one good. Never copy one.
4. Write a short plan: palette (four to six colours), type (families, scale, weights), layout (one
   sentence and an ASCII sketch), the **one** signature moment, and the easing and duration tokens.
5. Check the plan against [the generic look](#the-generic-look-to-avoid). Change any part you would
   have produced for any similar page. Only then build.

## Motion

- **Purpose:** cause and effect, attention, or one moment of deliberate delight.
- **Frequency:** rare actions can be expressive; frequent actions stay fast and subtle.
- **One language:** shared easing and duration tokens. Feedback 100 to 200 ms, interface transitions
  200 to 300 ms. Ease out on enter, ease in on exit, springs for drag and gestures.
- **60 fps:** `transform` and `opacity` only (`clip-path` and `filter` with care). No scroll listener
  that sets layout. `will-change` only while animating. Motion stays interruptible.
- **Reduced motion:** jump to the end state, turn off parallax and autoplay, and still look finished.
  Anything that moves by itself for more than five seconds has a pause control.

## Toolkit

Use what the project has. Otherwise, in this order:

1. CSS: transitions, `@starting-style`, the View Transitions API, and scroll-driven animations
   (`animation-timeline: view()` or `scroll()`) inside `@supports` with a static fallback.
2. Motion (`motion/react`) for state, layout and gesture motion.
3. GSAP with ScrollTrigger for pinned, scrubbed scroll storytelling. Its licence is free for
   commercial use but is not MIT; check the terms for tools that compete with Webflow.
4. Lenis for smooth scrolling, only when the page is a scroll experience.

## Quality floor

- Responsive from 360 px to 1920 px and wider, with no horizontal scroll.
- Visible focus, real labels, WCAG AA contrast in every theme, 44 px targets for touch.
- Every state designed: loading, empty, error, success, disabled, hover, active, focus.
- Marketing pages: Lighthouse performance 90 or more on mobile, CLS under 0.1, sized images,
  preloaded fonts.
- Content is readable with reduced motion and before JavaScript runs.
- Real copy, never lorem ipsum. Buttons say what happens.

## The generic look to avoid

Unless the brief asks for it:

- Cream background with a large serif and a terracotta accent; near-black with one acid accent;
  purple-to-blue gradients and glow blobs.
- Everything in identical rounded cards with the same shadow; three icon cards in a row.
- Uppercase tracked labels above every heading, arrows on every link, 01/02/03 on things that are
  not steps.
- One headline word in another colour or in italics.
- Fade-and-slide-up on every section and hover-lift on every card as the only motion.
- A default font nobody chose, emoji as icons, the same rhythm in every section.

## Prove it

1. Check the rendered page, not only the code. Where agents may not open a browser, give the user
   exact steps and widths to check, and say the page is not visually verified.
2. Before and after screenshots at 1440 and 390 px, a short recording for motion, and a
   reduced-motion check.
3. Compare the result with the references. If it is not at their level, do another pass, then
   remove one decoration.
