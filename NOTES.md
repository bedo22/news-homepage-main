# Design-to-Code Walkthrough — News Homepage

A complete 10-phase guide to building this Frontend Mentor challenge from the
ground up. Each phase references specific code from the implementation and
explains the **why** behind every decision.

---

## Table of Contents

- [Phase 1: Design Analysis](#phase-1-design-analysis)
- [Phase 2: Planning](#phase-2-planning)
- [Phase 3: HTML Semantic Structure](#phase-3-html-semantic-structure)
- [Phase 4: CSS Foundation](#phase-4-css-foundation)
- [Phase 5: Mobile Layout](#phase-5-mobile-layout)
- [Phase 6: Mobile Navigation](#phase-6-mobile-navigation)
- [Phase 7: Desktop Layout](#phase-7-desktop-layout)
- [Phase 8: Interactive States](#phase-8-interactive-states)
- [Phase 9: JavaScript](#phase-9-javascript)
- [Phase 10: Accessibility & Polish](#phase-10-accessibility--polish)

---

## Phase 1: Design Analysis

### Goal

Before writing code, answer:

1. What content exists?
2. What changes between mobile and desktop?
3. What is interactive?
4. What is semantic vs purely visual?
5. What tokens can I extract up front?

### 1) Start with the Style Guide

From `style-guide.md`:

- Mobile design width: **375px**
- Desktop design width: **1440px**
- Font: **Inter**
- Weights: **400 / 700 / 800**
- Colors: 6 total

Those design tokens are implemented in `styles.css:33-44`:

```css
:root {
  --color-soft-orange: hsl(35, 77%, 62%);
  --color-soft-red: hsl(5, 85%, 63%);
  --color-off-white: hsl(36, 100%, 99%);
  --color-grayish-blue: hsl(233, 8%, 79%);
  --color-dark-grayish-blue: hsl(236, 13%, 42%);
  --color-very-dark-blue: hsl(240, 100%, 5%);
}
```

That's the first good design-to-code move: **turn design constants into code
constants**.

### 2) Compare All Design Screens

The design folder provides four views:

- desktop
- mobile
- mobile-menu
- active-states

When you compare them, the layout reveals 4 main blocks:

1. **Header/navigation**
2. **Hero feature article**
3. **"New" sidebar**
4. **Top stories ranked list**

That structure maps almost 1:1 to the HTML:

- Header: `index.html:24-54`
- Hero section: `index.html:57-132`
- Top stories section: `index.html:134-202`

### 3) Extract Layout Behavior, Not Just Pixels

A common beginner mistake is to think the design file is a pixel-copying
exercise. It's not. You want to extract **rules**.

**Rules from this design:**

- Mobile is a **single-column stack**
- Desktop becomes:
  - header with inline nav
  - hero + sidebar in **2 columns**
  - top stories in **3 columns**
- Hero image has **different crops** on mobile vs desktop
- Mobile nav is an **off-canvas drawer**
- Active states are mostly **color changes**
- Typography has a clear hierarchy:
  - large bold hero title
  - orange "New" section title
  - smaller card headings
  - muted body text

That becomes:

- mobile defaults in base CSS
- one desktop media query in `styles.css:513-603`
- responsive image via `<picture>` in `index.html:59-70`
- mobile menu behavior in `script.js`

### 4) Extract Content Model

This matters because good HTML starts from content meaning.

- The hero is a **featured article**
- The "New" panel is related but secondary content
- The bottom stories are a **ranked list**
- The navigation is a standard primary nav
- The mobile menu is the same nav, just displayed differently

That's why the code uses:

- `<article>` for hero and cards
- `<aside>` for "New"
- `<ol>` for ranked stories
- one `<nav>` reused across mobile/desktop

**Model the content truth first, then style it.**

### Common Pitfalls

- Treating 375px and 1440px as the only sizes that matter
- Planning layout from exact pixels instead of structural relationships
- Missing interaction states from the design
- Forgetting that "mobile-menu" is not new content, just a different nav
  presentation

---

## Phase 2: Planning

### Goal

Decide the architecture before touching the details.

### 1) Plan the HTML Structure First

A good outline for this page is:

- `<header>` — logo, menu button, `<nav>`, overlay
- `<main>` — hero layout section, top stories section
- `<footer>` — attribution

That plan becomes:

```html
<header class="site-header">...</header>
<main id="main-content">
  <section class="hero-layout">...</section>
  <section class="top-stories-section">...</section>
</main>
<footer class="attribution">...</footer>
```

See `index.html:24-209`.

### 2) Plan CSS Architecture

The stylesheet is organized in a very teachable order:

1. font-face
2. design tokens
3. reset
4. base
5. utilities
6. layout
7. header
8. mobile menu
9. hero
10. button
11. sidebar
12. story cards
13. attribution
14. desktop media query
15. reduced motion

**Why this is good:** It mirrors how you think while building — global
foundations → shared helpers → page layout → individual components → responsive
overrides → accessibility polish.

### 3) Plan Naming Conventions

The CSS uses a BEM-like pattern:

- `.hero-feature`
- `.hero-feature__title`
- `.new-sidebar__item`
- `.story-card__link`

This is a good middle ground: clear component ownership, easy to scan, low
risk of selector collisions, no need for a full CSS framework.

### 4) Plan JS Responsibilities

Before writing any JS, decide what it is allowed to do.

**JS should not:**

- calculate layout
- swap classes all over the DOM
- manipulate lots of inline styles

**JS should only:**

- open/close the mobile menu
- sync ARIA/state
- trap focus
- close on Escape/overlay click
- sync with the desktop breakpoint

The central state is:

```js
document.body.classList.contains("nav-open");
```

See `script.js:14`. That gives CSS and JS one shared source of truth.

### Common Pitfalls

- Building desktop first for a mobile-first design
- Letting JS control presentation details that CSS should own
- Using generic class names like `.left` or `.box1`
- Creating separate desktop and mobile nav HTML instead of reusing one nav

---

## Phase 3: HTML Semantic Structure

### Goal

Write HTML that is meaningful **before** it is styled.

### 1) Document Setup

At the top of `index.html`:

- language set on `<html lang="en">` (`index.html:2`)
- viewport meta (`index.html:5`)
- description meta (`index.html:6-9`)

These are easy to skip, but they matter for accessibility and responsive
behavior.

### 2) Skip Link

`index.html:20`

```html
<a class="skip-link" href="#main-content">Skip to main content</a>
```

Keyboard users shouldn't have to tab through the whole header every time. It
works because the main area has `<main id="main-content">` at
`index.html:56`.

### 3) Header and Navigation

`index.html:24-54`

```html
<header class="site-header">
  ...
  <button
    class="menu-toggle"
    aria-expanded="false"
    aria-controls="site-navigation"
    aria-label="Open menu"
  >
  ...
  <nav class="site-nav" id="site-navigation" aria-label="Primary">
```

**Why these choices:**

- `<header>` = page intro region
- `<nav>` = landmark for primary navigation
- `<button>` = correct interactive element for opening a menu
- `aria-controls` points to the nav
- `aria-expanded` communicates state
- `aria-label` gives the icon button a spoken name

The menu icon images use `alt=""` (`index.html:36`, `41`) because the button
itself already has the accessible name. That prevents duplicate screen reader
announcements.

### 4) Hero Section

`index.html:57-92`

```html
<section class="hero-layout" aria-labelledby="hero-title">
  <article class="hero-feature">
    <picture class="hero-feature__media">...</picture>
    <div class="hero-feature__content">
      <h1 class="hero-feature__title" id="hero-title">...</h1>
```

- `<section>` groups the main hero region
- `aria-labelledby="hero-title"` gives the section a clear accessible name
- `<article>` is appropriate because the hero is a self-contained story
- `<h1>` is the page's main heading

**Why `<picture>`:** The design gives different image crops, so:

```html
<picture>
  <source
    media="(min-width: 62rem)"
    srcset="./assets/images/image-web-3-desktop.jpg"
  />
  <img src="./assets/images/image-web-3-mobile.jpg" ... />
</picture>
```

That's better than swapping backgrounds in CSS because it serves the right
asset to the browser, preserves semantic image markup, and improves
performance.

### 5) "New" Sidebar

`index.html:94-131`

```html
<aside class="new-sidebar" aria-labelledby="new-articles-title">
  <h2 class="new-sidebar__title" id="new-articles-title">New</h2>
```

**Why `<aside>`:** Because this block is related to the main content but not
the primary story. Each item inside is an `<article>` with an `<h3>` — they
are independent news snippets.

### 6) Top Stories Section

`index.html:134-202`

```html
<section class="top-stories-section" aria-labelledby="top-stories-heading">
  <h2 class="sr-only" id="top-stories-heading">Top stories</h2>
  <ol class="story-list">
```

**Why `<ol>` instead of `<ul>`:** Because the stories are explicitly ranked
01, 02, 03. The order is meaningful.

**Why the hidden `<h2>`?** The visual design doesn't show a heading, but the
section still needs an accessible name and heading structure. A great example
of balancing design and semantics.

### 7) Document Outline

The heading structure is:

- `h1` — hero title
- `h2` — New
- `h2` — Top stories (screen-reader only)
- `h3` — each sidebar/top-story card title

That is a clean hierarchy.

### Common Pitfalls

- Using too many `<div>`s where landmarks would help
- Using clickable `<div>`s instead of real `<button>`/`<a>`
- Forgetting section headings
- Using `<ul>` for ranked content
- Putting the mobile and desktop nav in separate duplicated markup

---

## Phase 4: CSS Foundation

### Goal

Create a strong base so component styling stays simple.

### 1) Font Loading

`styles.css:5-27`

Three `@font-face` rules load Inter at 400, 700, and 800.

**Why separate `@font-face` rules per weight?** This lets the browser select
the correct physical font file rather than algorithmically faking bold from the
regular weight (which looks noticeably worse).

**Why `font-display: swap`?** Users see text immediately in a fallback font,
then Inter swaps in later. Better than invisible text (FOIT).

### 2) Design Tokens

`styles.css:33-44`

Besides colors, there are also tokens for:

- `--layout-max-width`
- `--transition-standard`
- `--focus-ring`

Even on a small challenge, tokens reduce repetition, make the code easier to
tweak, and mirror real design system habits.

### 3) Reset

`styles.css:50-92`

This reset is intentionally minimal:

| Rule                             | Why                                                                           |
| -------------------------------- | ----------------------------------------------------------------------------- |
| `box-sizing: border-box`         | Widths/heights include padding and border, preventing layout math surprises   |
| `margin: 0` on common elements   | Removes inconsistent browser defaults so we control spacing intentionally     |
| `list-style: none` on `ul`/`ol`  | We use lists semantically but style them visually without bullets/numbers     |
| `display: block; max-width: 100%` on images | Removes the inline baseline gap and makes images responsive        |
| `-webkit-tap-highlight-color`    | Prevents the colored flash on tap in mobile browsers                          |
| `font: inherit` on form elements | Form controls don't inherit typography by default — this fixes that           |

### 4) Base Styles

`styles.css:98-133`

```css
body {
  min-height: 100vh;
  overflow-x: hidden;
  background-color: var(--color-off-white);
  color: var(--color-dark-grayish-blue);
  font-family: "Inter", Arial, sans-serif;
  font-size: 0.9375rem;
  line-height: 1.7333;
}
```

- `overflow-x: hidden` prevents the off-canvas nav from causing horizontal
  scroll
- font-size `15px` matches the style guide
- line-height improves readability

Global focus styling:

```css
:focus-visible {
  outline: var(--focus-ring);
  outline-offset: 0.25rem;
}
```

Keyboard focus should be obvious.

### 5) Utilities

Two classic accessible building blocks:

- `.skip-link` (`styles.css:139-153`)
- `.sr-only` (`styles.css:156-166`)

### 6) Mobile-First Approach

Everything before the media query is the mobile version. Desktop enhancements
begin at `styles.css:513`:

```css
@media (min-width: 62rem) {
```

**Why 62rem instead of 1440px?**

- You don't use the desktop artboard width as the breakpoint — you choose
  where the layout needs to change
- `rem`-based breakpoints scale with the user's font-size preference

### Common Pitfalls

- Importing fonts from a third-party CDN when local files are already provided
- Forgetting visible focus styles
- Skipping tokens and hardcoding colors everywhere
- Starting desktop styles first, then trying to "undo" them for mobile

---

## Phase 5: Mobile Layout

### Goal

Build the default single-column layout first. This is the most important
phase, because mobile is the base.

### 1) Page Wrapper

`styles.css:172-176`

```css
.page {
  width: min(calc(100% - 2rem), var(--layout-max-width));
  margin-inline: auto;
  padding-block: 1.75rem 2.5rem;
}
```

- `calc(100% - 2rem)` gives side gutters
- `margin-inline: auto` centers the page
- `max-width` prevents the desktop layout from stretching too wide

### 2) Header Layout

`styles.css:182-197`

The header uses flex to place the logo on the left and the menu button on the
right. Simple, correct, minimal.

### 3) Hero Stack

`styles.css:312-343`

```css
.hero-layout {
  display: grid;
  gap: 4rem;
}

.hero-feature {
  display: grid;
  gap: 1.5rem;
}

.hero-feature__content {
  display: grid;
  gap: 1rem;
}
```

**Why grid even in one column?** Because it gives consistent spacing control
and scales nicely into desktop changes later.

### 4) Hero Image

`styles.css:322-326`

```css
.hero-feature__media img {
  width: 100%;
  aspect-ratio: 343 / 300;
  object-fit: cover;
}
```

- `width: 100%` makes it fluid
- `aspect-ratio` preserves the intended crop box
- `object-fit: cover` makes the image fill the area cleanly

### 5) Hero Typography

`styles.css:333-338`

```css
.hero-feature__title {
  max-width: 10ch;
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1;
}
```

`max-width: 10ch` controls line length by character count rather than
arbitrary pixels, so the headline wraps naturally.

### 6) CTA Button

`styles.css:353-374`

```css
.button {
  width: 11.5625rem;
  min-height: 3rem;
  background-color: var(--color-soft-red);
  letter-spacing: 0.285em;
  text-transform: uppercase;
}
```

Fixed-ish visual width, adequate touch target, uppercase and tracking to match
the comps.

### 7) New Sidebar

`styles.css:380-427`

Key choices: dark background, orange heading, gray summaries, separators
between items. Visually distinct, which matches its role as a secondary
content block.

### 8) Top Stories List

`styles.css:433-486`

```css
.story-list {
  display: grid;
  gap: 2rem;
}

.story-card {
  display: grid;
  grid-template-columns: 6.25rem 1fr;
  gap: 1.5rem;
}
```

Even on mobile, each story card uses a compact image/content two-column layout
to save vertical space.

Important detail:

```css
.story-card__content {
  min-width: 0;
}
```

This prevents text overflow inside grid layouts — a subtle but very real CSS
gotcha.

### Common Pitfalls

- Forcing fixed heights everywhere
- Using margins randomly instead of component gap systems
- Ignoring image aspect ratio
- Missing `min-width: 0` in grid/flex children

---

## Phase 6: Mobile Navigation

### Goal

Turn the desktop nav into an accessible off-canvas drawer on small screens.

### 1) Keep One Nav in the DOM

The HTML comment says it clearly (`index.html:23`):

```html
<!-- Nav stays in DOM at all times; CSS/JS toggle mobile drawer vs desktop inline -->
```

You avoid duplicated content, syncing two navs, and accessibility confusion.
One nav, two presentations.

### 2) Overlay Pattern

`styles.css:228-239`

```css
.menu-overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  background: rgba(0, 0, 0, 0.5);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
```

**Why this is better than `display: none`:** Because it can animate. The key
trick is the combined use of `opacity`, `visibility`, and `pointer-events` —
so the overlay can fade visually while also becoming non-interactive when
closed.

### 3) Drawer Pattern

`styles.css:241-260`

```css
.site-nav {
  position: fixed;
  top: 0;
  right: 0;
  width: min(70vw, 18rem);
  min-height: 100vh;
  min-height: 100dvh;
  transform: translateX(100%);
  opacity: 0;
  visibility: hidden;
}
```

- `position: fixed` makes it screen-bound
- `right: 0` creates the drawer effect
- `transform: translateX(100%)` is efficient for animation
- `100dvh` helps with mobile browser chrome issues
- capped width prevents the drawer from feeling too wide

Open state (`styles.css:271-279`):

```css
body.nav-open .site-nav {
  transform: translateX(0);
  opacity: 1;
  visibility: visible;
}
```

**One body class changes the whole UI state.**

### 4) The Visibility/Opacity Transition Trick

```css
/* Default (closed) — visibility hides AFTER opacity fades out */
.menu-overlay {
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 250ms ease,
    visibility 0s linear 250ms; /* ← 250ms delay */
}

/* Open — visibility shows IMMEDIATELY as opacity fades in */
body.nav-open .menu-overlay {
  opacity: 1;
  visibility: visible;
  transition:
    opacity 250ms ease,
    visibility 0s; /* ← no delay */
}
```

**How it works:**

- **Opening:** `visibility` becomes `visible` instantly (0s, no delay), then
  `opacity` fades from 0 → 1 over 250ms. The element is interactive
  immediately.
- **Closing:** `opacity` fades from 1 → 0 over 250ms, and `visibility` waits
  the full 250ms before switching to `hidden`. The element becomes
  non-interactive only after the fade completes.

If you only set `opacity: 0`, the nav may still receive clicks, receive focus,
and be announced by assistive tech.

### Common Pitfalls

- Animating `display`
- Hiding with only `opacity`
- Forgetting to disable background scrolling
- Using `100vh` only and getting odd mobile viewport behavior
- Creating a separate mobile-only nav instead of reusing the primary nav

---

## Phase 7: Desktop Layout

### Goal

Enhance the mobile foundation once the viewport has enough room.

Desktop begins at `62rem` in `styles.css:513-603`.

### 1) Switch Nav from Drawer to Inline

`styles.css:526-545`

```css
.menu-toggle,
.nav-close,
.menu-overlay {
  display: none;
}

.site-nav {
  position: static;
  width: auto;
  min-height: auto;
  padding: 0;
  background: transparent;
  display: block;
  transform: none;
  opacity: 1;
  visibility: visible;
}
```

Desktop does not need a modal-like menu. The same nav becomes a normal inline
block.

### 2) Horizontal Nav List

`styles.css:547-552`

```css
.nav-list {
  display: flex;
  align-items: center;
  gap: 2.5rem;
  margin-top: 0;
}
```

### 3) Hero + Sidebar Grid

`styles.css:559-564`

```css
.hero-layout {
  grid-template-columns: minmax(0, 1fr) 21.875rem;
  gap: 1.875rem;
  align-items: start;
}
```

- Left side grows
- Sidebar has a stable width
- `minmax(0, 1fr)` prevents overflow issues

### 4) Hero Content Splits into 2 Columns

`styles.css:570-580`

```css
.hero-feature__content {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 1.875rem;
}

.hero-feature__title {
  max-width: 7.5ch;
  font-size: 3.5rem;
}
```

On mobile, title and body stack. On desktop, they sit side-by-side — without
changing the HTML structure at all. A sign of good planning.

### 5) Responsive Image Switching

HTML handles asset selection:

```html
<source
  media="(min-width: 62rem)"
  srcset="./assets/images/image-web-3-desktop.jpg"
/>
```

CSS handles aspect ratio for the larger crop:

```css
.hero-feature__media img {
  aspect-ratio: 730 / 300;
}
```

- HTML decides **which image file**
- CSS decides **how the image fits the layout**

That separation is ideal.

### 6) Top Stories Become 3 Columns

`styles.css:594-598`

```css
.story-list {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.875rem;
}
```

The mobile default stays intact; desktop only adds what's necessary.

### Common Pitfalls

- Using the design artboard width as the breakpoint
- Rebuilding the layout with totally different HTML
- Forgetting to reset mobile-only nav styles on desktop
- Letting long text overflow because columns lack `minmax(0, 1fr)`

---

## Phase 8: Interactive States

### Goal

Translate the "active states" design into usable hover/focus behavior.

### 1) Global Focus Behavior

`styles.css:130-133`

```css
:focus-visible {
  outline: var(--focus-ring);
  outline-offset: 0.25rem;
}
```

Better than removing outlines or styling only `:hover`.

### 2) Nav Links

`styles.css:303-306`

```css
.nav-link:hover,
.nav-link:focus-visible {
  color: var(--color-soft-red);
}
```

Mouse users need hover feedback; keyboard users need focus feedback.

### 3) Sidebar Links

`styles.css:419-422`

```css
.new-sidebar__link:hover,
.new-sidebar__link:focus-visible {
  color: var(--color-soft-orange);
}
```

Orange is used here because it already belongs to the dark sidebar palette.

### 4) Story Links

`styles.css:478-481`

```css
.story-card__link:hover,
.story-card__link:focus-visible {
  color: var(--color-soft-red);
}
```

### 5) Button State

`styles.css:371-374`

```css
.button:hover,
.button:focus-visible {
  background-color: var(--color-very-dark-blue);
}
```

The button starts as soft red, so the darker hover/focus state creates strong
contrast and feels intentional.

### 6) Consistent Transition Timing

`styles.css:42`

```css
--transition-standard: 250ms ease;
```

That same timing is reused across links, buttons, overlay, and drawer.
Consistent motion makes the interface feel more cohesive.

### Common Pitfalls

- Styling `:hover` but not keyboard focus
- Making focus styles weaker than hover styles
- Using too many different transition timings
- Overanimating subtle UI states

---

## Phase 9: JavaScript

### Goal

Add only the behavior CSS cannot do alone: state, keyboard interaction, and
accessibility.

### 1) Element Selection and Guards

`script.js:3-8`

```js
const menuButton = document.querySelector(".menu-toggle");
const closeButton = document.querySelector(".nav-close");
const navigation = document.getElementById("site-navigation");
const overlay = document.querySelector(".menu-overlay");

if (menuButton && closeButton && navigation && overlay) {
```

The guard prevents errors if markup changes or JS loads on a page without
those elements.

### 2) Breakpoint Sync

`script.js:9-15`

```js
const desktopBreakpoint = window.matchMedia("(min-width: 62rem)");
const isDesktop = () => desktopBreakpoint.matches;
const isMenuOpen = () => document.body.classList.contains("nav-open");
```

**This is one of the best parts of the script.** The JS uses the **same
breakpoint as CSS**.

Without syncing, resizing from mobile (with the drawer open) to desktop would
leave `body.nav-open` applied, causing broken layout. And resizing from
desktop to mobile would leave the nav without `inert`, allowing focus into a
visually-hidden drawer.

### 3) State Functions

Three clean state setters:

**Desktop state** (`script.js:17-23`):

```js
function setDesktopState() {
  document.body.classList.remove("nav-open");
  menuButton.setAttribute("aria-expanded", "false");
  overlay.setAttribute("aria-hidden", "true");
  navigation.inert = false;
  navigation.removeAttribute("aria-hidden");
}
```

**Mobile closed state** (`script.js:26-32`):

```js
function setMobileClosedState() {
  document.body.classList.remove("nav-open");
  menuButton.setAttribute("aria-expanded", "false");
  overlay.setAttribute("aria-hidden", "true");
  navigation.inert = true;
  navigation.setAttribute("aria-hidden", "true");
}
```

**Open state** (`script.js:34-43`):

```js
function openMenu() {
  if (isDesktop()) return;

  document.body.classList.add("nav-open");
  menuButton.setAttribute("aria-expanded", "true");
  overlay.setAttribute("aria-hidden", "false");
  navigation.inert = false;
  navigation.setAttribute("aria-hidden", "false");
  closeButton.focus();
}
```

JS does not micromanage animation. It only toggles one CSS state class, syncs
ARIA, and manages focus. That's exactly the right level of responsibility.

### 4) Close Behavior and Focus Restoration

`script.js:46-59`

```js
function closeMenu({ restoreFocus = true } = {}) {
  if (isDesktop()) {
    setDesktopState();
    return;
  }

  setMobileClosedState();

  if (restoreFocus) {
    menuButton.focus();
  }
}
```

When a keyboard user closes a menu, focus should return to the element that
opened it. There's also a thoughtful note about Safari not always focusing
buttons on click, so returning to the known trigger is more reliable than
reading `document.activeElement`.

### 5) Focus Trapping

`script.js:61-82`

This function keeps `Tab` and `Shift+Tab` inside the drawer while it is open.
Once the mobile menu behaves like an overlay, keyboard users should not tab
into the dimmed page behind it. That's modal-like behavior, and it's the
accessible expectation.

### 6) Keyboard Handling

`script.js:84-96`

```js
if (event.key === "Escape") {
  closeMenu();
}

if (event.key === "Tab") {
  trapFocus(event);
}
```

- `Escape` closes the menu
- `Tab` stays trapped in the open drawer

These are standard, expected behaviors.

### 7) Event Wiring

`script.js:107-119`

```js
menuButton.addEventListener("click", openMenu);
closeButton.addEventListener("click", () => closeMenu());
overlay.addEventListener("click", () => closeMenu());
```

Also:

- nav link click closes the menu on mobile (`script.js:111-117`)
- document keydown handles Escape/Tab (`script.js:119`)

This covers the full interaction model.

### 8) Initial Sync + Resize Sync

`script.js:121-129`

```js
desktopBreakpoint.addEventListener("change", syncNavigationToViewport);
syncNavigationToViewport(desktopBreakpoint);
```

The page starts in the correct state even if you load directly on desktop, and
it stays correct when resizing/rotating. Legacy `addListener()` is kept for
older Safari versions.

### Common Pitfalls

- Toggling inline styles instead of classes
- Forgetting to update `aria-expanded`
- Letting hidden nav links remain tabbable
- Not closing on Escape
- Not syncing with responsive breakpoints
- Forgetting focus restoration

---

## Phase 10: Accessibility & Polish

### Goal

Do the final pass that turns "works visually" into "works well."

### 1) Skip Link

- HTML: `index.html:20`
- CSS: `styles.css:139-153`

Simple and high-value.

### 2) Screen-Reader-Only Content

- `.sr-only`: `styles.css:156-166`
- hidden heading: `index.html:136`

Preserves document structure without changing the visual design.

### 3) ARIA Attributes

Important examples:

- `aria-expanded` on menu button: `index.html:32`
- `aria-controls`: `index.html:33`
- `aria-label` on menu buttons: `index.html:34`, `40`
- `aria-hidden` on overlay: `index.html:53`
- `aria-labelledby` on sections: `index.html:57`, `94`, `134`

These aren't decorative extras; they clarify structure and interaction.

### 4) Decorative vs Meaningful Images

Decorative menu icons: `alt=""` at `index.html:36`, `41`.

Meaningful content images: hero image and story thumbnails have descriptive
`alt` text.

That distinction is exactly right.

### 5) Layout Stability

The images include `width` and `height` attributes in HTML. Browsers can
reserve space before the image loads, reducing Cumulative Layout Shift (CLS).

### 6) Reduced Motion

`styles.css:610-621`

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Respects OS-level accessibility preferences. `!important` is one of its rare
legitimate uses — the override must apply universally.

### 7) Focus-Visible Instead of Focus-Everywhere

Using `:focus-visible` avoids showing focus rings for every mouse click while
still preserving keyboard accessibility. A nice balance between UX and
accessibility.

### 8) Scroll Locking

`styles.css:109-111`

```css
body.nav-open {
  overflow: hidden;
}
```

Prevents the page behind the menu from scrolling on mobile. Small detail,
big UX improvement.

### Common Pitfalls

- Removing focus outlines
- Using vague alt text like "image"
- Forgetting reduced motion
- Leaving hidden menu content reachable by keyboard
- Building a visually correct nav drawer that fails screen reader/keyboard
  testing

---

## Guardrails to Keep

1. **Use one nav, not two**
2. **Keep mobile as the default**
3. **Use semantic headings and landmarks**
4. **Make hidden nav inert + aria-hidden**
5. **Keep CSS and JS breakpoints synchronized**
6. **Always test keyboard navigation**
7. **Test between 320px and desktop, not only at 375 and 1440**

---

## Core Principle

The real lesson is not "how to match a mockup." It's how to move through a
professional front-end workflow:

1. Study the design
2. Extract content, layout, and states
3. Plan semantic HTML
4. Build mobile-first CSS foundations
5. Style components in natural document flow
6. Enhance for desktop
7. Add minimal, accessibility-focused JS
8. Polish focus, motion, and keyboard behavior

**HTML carries meaning → CSS owns layout and animation → JS only manages state
and keyboard behavior.** Structure first, visuals second, behavior third.
