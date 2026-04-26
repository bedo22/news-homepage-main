# Visual Design Process — News Homepage

A complete 11-phase guide to creating the news homepage design mockups from
scratch — from a blank Figma canvas to developer-ready handoff artifacts.

This covers the UI/UX design craft that happens **before** any code is
written.

---

## Table of Contents

- [Phase 1: Research & Inspiration](#phase-1-research--inspiration)
- [Phase 2: Content Inventory & Information Architecture](#phase-2-content-inventory--information-architecture)
- [Phase 3: Wireframing](#phase-3-wireframing)
- [Phase 4: Typography System](#phase-4-typography-system)
- [Phase 5: Color System](#phase-5-color-system)
- [Phase 6: Spacing & Grid System](#phase-6-spacing--grid-system)
- [Phase 7: Component Design](#phase-7-component-design)
- [Phase 8: Visual Hierarchy & Eye Flow](#phase-8-visual-hierarchy--eye-flow)
- [Phase 9: Responsive Adaptation](#phase-9-responsive-adaptation)
- [Phase 10: Interaction Design](#phase-10-interaction-design)
- [Phase 11: Design Handoff](#phase-11-design-handoff)

---

## Phase 1: Research & Inspiration

### Goal

Understand what kind of **news homepage** this is supposed to be, and what
conventions users already expect.

### What a Designer Studies First

Before drawing anything, review:

- Editorial homepages and magazine-style landing pages
- Tech/news sites with strong hierarchy
- Examples of **featured article + trending sidebar + supporting stories**

### Patterns You'd Notice

A news homepage usually needs:

- One **dominant lead story**
- One **secondary content block** for timely/trending items
- A row/list of **smaller supporting articles**
- Fast scanability
- Strong contrast between "featured" and "browseable" content

### Content-First Design Thinking

This design is deliberately **small and curated**:

- A **single featured story**: "The Bright Future of Web 3.0?"
- A **sidebar titled "New"** for fresh/trending articles
- A **3-item story row** for supporting content

That tells you the product intent: **"We're highlighting a few high-value
editorial items, not overwhelming the user with endless content."**

### Why the Final Design Looks the Way It Does

The visual system reflects editorial priorities:

- Large hero image = emotional/visual hook
- Huge bold headline = primary story importance
- Dark sidebar = distinct content zone for "New"
- Numbered story cards = structured secondary browsing

This is typical of editorial UX: **lead with a flagship story, then offer
clear secondary paths**.

---

## Phase 2: Content Inventory & Information Architecture

### Goal

Decide **what content exists** and **how important each piece is** before
layout decisions.

### Step 1: Inventory All Content

**Global navigation:**

- Logo
- Home, New, Popular, Trending, Categories

**Hero section:**

- Large image
- Main headline: "The Bright Future of Web 3.0?"
- Supporting paragraph
- CTA button: "Read More"

**Sidebar section:**

- Section label: "New"
- 3 article headlines with teaser descriptions

**Lower story row:**

- 3 story cards, each with: thumbnail image, numeric index (01, 02, 03),
  headline, summary text

### Step 2: Rank by Hierarchy

**Primary:**

1. Main headline
2. Hero image
3. "New" sidebar block

**Secondary:**

4. CTA button
5. Sidebar headlines
6. Story card headlines

**Tertiary:**

7. Paragraph descriptions
8. Navigation
9. Numeric labels

### Why This Hierarchy Matters

Users don't read homepages linearly. They **scan**. Your information
architecture must answer:

- What should they notice first?
- What can they notice second?
- What can wait?

This design answers clearly:

1. Hero visual → 2. Big headline → 3. Dark "New" block → 4. Supporting
   stories

### Why Content Goes Where It Does

- The **hero story** gets the largest footprint because it's the editorial
  centerpiece.
- The **"New" sidebar** sits beside it because it's important, but still
  secondary.
- The **3 stories below** feel browseable and lightweight, ideal for lower
  priority content.

**Layout follows content priority.**

---

## Phase 3: Wireframing

### Goal

Explore structure with **boxes and text placeholders**, not polished visuals.

### Desktop Wireframe Setup

Create a **1440px desktop frame** in Figma, then set a centered content
container at **1110px max width**.

Wireframe the page into 4 zones:

1. Header/navigation
2. Main content area (left: hero, right: sidebar)
3. Hero text area beneath image
4. Bottom row of 3 smaller stories

### Low-Fidelity Blocking

At wireframe stage, use:

- Gray boxes for images
- Simple rectangles for cards
- Placeholder text lines
- No final colors yet

### Wireframe Structure

Inside the 1110px container:

- Top header row
- Large 2-column content block: wide hero area + narrower sidebar
- Bottom 3-column story row

### Why This Layout Is Effective

This composition creates:

- **Asymmetry with balance** — the large hero is offset by the dense dark
  sidebar
- Strong editorial feel
- Clear scanning zones
- A premium look without needing many decorative elements

### Wireframing Decisions Visible in the Final Comp

- The hero image spans wide across the left
- The text under the image breaks into a mini 2-column composition: bold
  headline on left, paragraph + button on right
- The sidebar is a vertical block
- The story row becomes 3 equal browseable units

### Mobile Wireframing

Create a **375px mobile frame**. Instead of shrinking the desktop layout,
**reorganize it**:

1. Header with logo + hamburger
2. Hero image
3. Headline
4. Intro paragraph
5. CTA
6. Sidebar content as a full-width block
7. 3 story cards stacked

**Responsive design is re-prioritization, not miniaturization.**

---

## Phase 4: Typography System

### Goal

Define a type system that carries the hierarchy without needing extra visual
noise.

### Font Choice: Inter

Why Inter works here:

- Clean, contemporary, neutral
- Excellent legibility at small paragraph sizes
- Strong bold weights for editorial headlines
- Feels digital and modern, which suits a tech-news homepage

### Type Scale

| Role                    | Size  | Weight | Context           |
| ----------------------- | ----- | ------ | ----------------- |
| Hero H1 (desktop)       | 56px  | 800    | Main headline     |
| Hero H1 (mobile)        | 40px  | 800    | Main headline     |
| Section heading ("New") | 32–40px | 700  | Sidebar title     |
| Sidebar article titles  | 20px  | 800    | "New" items       |
| Story card titles / nav | 18px  | 800    | Cards, mobile nav |
| Body copy               | 15px  | 400    | Paragraphs        |
| Button text / metadata  | 14px  | 700    | CTA, small labels |

### Line-Height Decisions

- **Large display headings:** tighter line-height (~1.0) — creates impact
  and visual density
- **Body text:** looser line-height (~1.73) — improves readability and
  reduces fatigue
- **Sidebar teasers:** moderate line-height — compact, but still easy to scan

The hero headline is large and tightly stacked, which makes it feel powerful.
The paragraph copy is more relaxed, which softens the page and improves
readability.

### Weight Strategy

- **400** for body text
- **700** for medium emphasis (navigation, section titles)
- **800** for headlines and key article titles

### Why Limited Weights Are Good

A restrained weight system gives consistency. You don't need 6 font weights if
your hierarchy is already clear through size, color, spacing, and placement.
That's why this design feels clean rather than noisy.

---

## Phase 5: Color System

### Goal

Create a palette with clear roles: background, text, accents, emphasis, and
interaction.

### The 6-Color Palette

**Primary accents:**

- **Soft orange** — `hsl(35, 77%, 62%)`
- **Soft red** — `hsl(5, 85%, 63%)`

**Neutrals:**

- **Off-white** — `hsl(36, 100%, 99%)`
- **Grayish blue** — `hsl(233, 8%, 79%)`
- **Dark grayish blue** — `hsl(236, 13%, 42%)`
- **Very dark blue** — `hsl(240, 100%, 5%)`

### Assign Color Roles

A strong designer does not just collect colors — they assign jobs.

**Off-white** → page background

- Keeps the page soft and editorial
- Less stark than pure white
- Makes dark text and colorful images feel richer

**Very dark blue** → headlines, logo, sidebar background, button hover

- Establishes authority and strong contrast
- Feels more sophisticated than pure black
- Anchors the composition

**Dark grayish blue** → body copy, default nav links

- Readable, but less visually aggressive than the headline color

**Grayish blue** → dividers, low-emphasis text, story card numbers

- Helps separate without shouting

**Soft orange** → "New" heading, sidebar hover highlight

- Warm, urgent, topical
- Visually associated with freshness and editorial emphasis
- Pops beautifully against the dark sidebar background

**Soft red** → nav hover, story hover, CTA fill, numeric labels

- Attention-grabbing and energetic
- Ideal for calls-to-action and interactive emphasis

### Why Soft Orange + Soft Red as Accents

Having **two warm accents** creates nuance:

- **Orange** feels editorial/highlighted
- **Red** feels interactive/action-oriented

The design uses this distinction precisely:

- Sidebar links hover to **soft orange** (editorial context)
- Nav links and story links hover to **soft red** (interactive context)
- CTA starts as **soft red**, then shifts to **very dark blue** on hover

Users unconsciously learn that not all emphasis means the same thing.

### Accessibility and Contrast

The design uses accents only for:

- Headings
- Hovers
- CTA fill
- Index numbers

Accent colors are **not** overused for long body text passages. Very dark blue
on off-white provides strong contrast. Off-white text on very dark blue
provides strong contrast. This is correct usage.

---

## Phase 6: Spacing & Grid System

### Goal

Create invisible structure so the page feels aligned, breathable, and
intentional.

### Canvas Setup

**Desktop:**

- Frame: **1440px**
- Content container: **1110px centered**

Why 1110 inside 1440?

- Generous left/right margins
- Premium editorial feel
- Content doesn't stretch too wide
- Improves reading comfort

**Mobile:**

- Frame: **375px**
- Single-column layout with padded edges (~16px each side)

### Base Spacing System: 8px

Use an 8px base unit: 8, 16, 24, 32, 40, 48, 64…

Why:

- Creates rhythm
- Makes spacing predictable
- Easier to scale across desktop and mobile

### 30px Gutters

The design uses **30px gutters** between major columns:

- Gives enough air between major columns
- Prevents the sidebar from crashing into the hero content
- Keeps the layout feeling open, not cramped

### Whitespace Rhythm

Whitespace does major UX work in this design:

- Separates content zones
- Prevents the bold typography from feeling heavy
- Makes scanning easier

Vertical spacing between:

- Nav and main content: ~55px
- Hero image and hero text: ~24px
- Paragraph and CTA: ~24px
- Sidebar articles: ~30px internal padding
- Main content area and lower story row: ~70px

### Why the Page Feels "Clean"

Not because it uses few elements — but because spacing is disciplined:

- Large margins around the whole layout
- Consistent internal padding
- Even gaps between stories
- Generous room around the headline and sidebar

### Practical Figma Setup

In Figma, set:

- A **layout grid** on the desktop frame
- Center the 1110px content area
- Use columns for structure
- Use spacing tokens based on 8px
- Keep repeated gaps consistent across components

That's how visual polish happens before any color or effects.

---

## Phase 7: Component Design

### Goal

Turn the layout into reusable, well-behaved UI pieces.

### 7.1 Header / Navigation

**Parts:** Logo on left, nav links on right (desktop), hamburger on mobile.

**Why it's designed lightly:** The header is intentionally minimal — no heavy
bars, no boxed buttons, lots of whitespace. The page content should lead, not
the navigation. News sites benefit from restrained global chrome.

**Nav styling logic:** Default links are quiet (dark grayish blue). On hover,
they shift to **soft red** — clear affordance without overpowering the content.

### 7.2 Hero Article

**Parts:** Large visual, H1 headline, short paragraph, CTA button.

**Large image:** Bold, colorful, geometric, modern. Visually reinforces the
future-tech theme.

**Huge H1:** Intentionally oversized. Establishes unmistakable priority,
creates an editorial "cover story" feeling, gives the layout drama.

**Supporting paragraph:** Placed beside the headline (not directly under it)
to break the hero into digestible chunks and keep the CTA near the
explanation, where conversion intent is strongest.

**CTA button:** Default is **soft red** with white text; hover shifts to
**very dark blue** with white text. The color inversion makes the action feel
more committed on hover.

### 7.3 "New" Sidebar

**Structure:** Dark background block, orange section heading, 3
headline/teaser pairs, dividers between items.

**Why dark:** The dark panel creates a **visual island** beside the hero. It
separates "New" from the main feature story, increases contrast and urgency,
and creates a secondary scanning zone.

**Why the heading is orange:** Signals freshness and editorial emphasis. Pops
against the dark background.

**Why article titles are white:** Inside a dark panel, high-contrast titles
are needed for quick scanning.

**Why hover turns sidebar links orange:** Matches the section label color,
reinforces the identity of the content block, creates local consistency.

### 7.4 Story Cards

**Each card:** Thumbnail image, large number, headline, summary.

**Why numbers are large and red:** The 01, 02, 03 act as visual anchors. They
create scan order, provide structure, and add rhythm across the row. Soft red
is attention-getting but not as dominant as the headline.

**Why horizontal layout:** Image + text side by side makes cards compact and
scannable, allowing 3 stories in one row without feeling cramped.

**Why titles hover red:** Connects them to the global interactive behavior
used in the nav.

### 7.5 CTA Button

**Design choices:** Wide enough to feel deliberate, uppercase text,
letter-spacing, strong rectangular fill, no rounded corners.

**Why uppercase + tracking works:** It makes the button feel editorial,
confident, and intentional. Rather than a soft rounded app button, this feels
like a **news call-to-action**.

### 7.6 Numbered List Pattern

The bottom cards act like a ranked list. Numbers create order, speed up
scanning, add editorial structure, and break repetition between the image
thumbnails and text blocks.

---

## Phase 8: Visual Hierarchy & Eye Flow

### Goal

Guide the viewer's eye through the page in a predictable, satisfying order.

### The Eye Flow in the Desktop Design

1. **Hero image** — largest colorful object on the page
2. **Main headline** — huge, bold, very dark, placed directly below the image
3. **Sidebar "New" block** — strong contrast pulls the eye right
4. **Hero paragraph + CTA** — the reader continues into the body text
5. **Bottom 3 stories** — smaller, lower, meant for exploration

### Why the Sidebar Competes Successfully

Even though it's secondary, it gets strong emphasis through:

- Dark background
- Orange label
- Vertical containment
- Position adjacent to hero

**Contrast can elevate secondary content without making it primary.**

### Why the Lower Stories Don't Dominate

They are smaller, lower on the page, more repetitive, and supported by
thumbnails rather than large display type. They're meant for exploration after
the top content is understood.

### Tools Used to Create Hierarchy

| Tool         | How It's Used                                       |
| ------------ | --------------------------------------------------- |
| **Size**     | Hero headline vs smaller story titles               |
| **Weight**   | 800 on major titles                                 |
| **Color**    | Dark panel, orange label, red accents               |
| **Contrast** | Dark sidebar on light page                          |
| **Grouping** | Boxed sidebar, repeated lower cards                 |
| **Position** | Primary content appears higher and larger           |

---

## Phase 9: Responsive Adaptation

### Goal

Translate the design to mobile without losing hierarchy or usability.

### Desktop vs Mobile Mental Model

**Desktop** is about **parallel scanning**: hero + sidebar side by side, lower
stories in a row.

**Mobile** loses side-by-side scanning, so the design must become
**sequential**.

### Mobile Structure (375px)

1. Header with logo + hamburger
2. Hero image (full width)
3. Large headline (40px, down from 56px)
4. Supporting paragraph
5. CTA button
6. "New" sidebar content as a full-width block
7. 3 stacked story cards

### Why Stacking Order Matters

The order preserves editorial importance: lead story first, supporting topical
block second, supporting browse items third. This maintains meaning, not just
appearance.

### What Scales vs What Reorganizes

**Scales down:**

- H1 from **56px to 40px**
- Image width to container width
- Spacing tightens

**Reorganizes:**

- Desktop two-column hero becomes one column
- Story row becomes stacked list
- Nav becomes hamburger + drawer

### Touch-Target Thinking

Mobile requires:

- Bigger tap-friendly menu trigger
- Clear spacing between links
- Roomy CTA button
- Card titles easy to tap

The mobile menu drawer shows this well: large list items, plenty of vertical
spacing, clean uncluttered panel.

### Why This Mobile Design Works

It doesn't try to preserve desktop geometry. It preserves desktop
**priority**. That's the correct mental model for responsive design.

---

## Phase 10: Interaction Design

### Goal

Define what changes on hover, active, focus, and how the mobile navigation
behaves.

### Active-States Decisions

**Nav links → soft red:**

- Consistent with global interactive accent
- Lightweight for a subtle text link hover
- Doesn't overpower the content

**Sidebar article links → soft orange:**

- Stays consistent with the "New" module branding
- Helps the sidebar feel like its own content cluster

**CTA button → very dark blue:**

- The default red already attracts attention
- The dark hover state signals stronger commitment
- Creates high-contrast feedback with light text

**Story links → soft red:**

- Matches nav hover logic
- Establishes a coherent "clickable headline" pattern

### Focus State Thinking

Even if the mockup only shows hover/active, a UI designer should also define:

- Visible focus outline
- Enough contrast for keyboard users
- Not relying on color alone

In Figma, add these to the component documentation even if they aren't in the
marketing JPG.

### Mobile Menu Drawer UX

**Pattern:** Hamburger icon → right-side slide-in drawer → dimmed
overlay/scrim → close icon inside the drawer.

**Why this pattern:**

- Preserves a clean header
- Avoids cramming nav links into the top bar
- Keeps navigation reachable without consuming permanent space
- The overlay clearly indicates a modal navigation state

**Why the drawer is white over a darkened page:**

- The dimmed background signals temporary modal focus
- Keeps context visible underneath
- Helps users understand they haven't navigated away
- The white drawer keeps text legible and avoids visual competition with the
  colorful hero image beneath

---

## Phase 11: Design Handoff

### Goal

Package the design so a developer can implement it accurately.

### Artifacts to Produce

1. **Desktop comp** — 1440px frame, 1110px centered content, final colors,
   type, spacing
2. **Mobile comp** — 375px frame, stacked layout, mobile typography
   adjustments
3. **Mobile menu screen** — open drawer state, overlay visible, close icon
   included
4. **Active states screen** — nav hover, sidebar hover, button hover/active,
   story link hover
5. **Style guide** — colors, typography, layout widths, spacing principles,
   state behaviors
6. **Asset export** — logo, menu icons, images, optimized output format,
   naming conventions

### Figma File Organization

A good handoff file would include:

- **Pages:** Foundations / Components / Screens / Handoff
- **Color styles** for all 6 palette colors
- **Text styles** for each type scale step
- **Components** with variants for interactive states
- **Auto Layout** for repeatable sections
- Export-ready assets

### Component List for Handoff

- Header
- Nav link (default / hover / focus)
- Mobile menu trigger
- Mobile drawer + overlay
- Hero block
- CTA button (default / hover / focus)
- Sidebar news item (default / hover)
- Story card (default / hover)
- Divider

### Why Good Handoff Matters

A polished mockup is not enough. If the file lacks structure, the build
becomes guesswork. Good handoff reduces spacing inconsistencies, color
mismatches, ambiguity around hover states, and implementation drift between
desktop and mobile.

---

## Guardrails

1. **Design from content hierarchy, not decoration** — clutter comes from
   weak focus
2. **Keep the type scale tight** — too many sizes makes the page inconsistent
3. **Use accents sparingly** — overuse weakens their meaning
4. **Reorganize for mobile, don't shrink** — cramped layouts fail users
5. **Define interaction states early** — adding them last leads to
   inconsistency
6. **Create styles and tokens before polishing screens** — consistency first
7. **Use the 8px spacing system consistently** — rhythm creates polish

---

## Core Principle

The design succeeds because it is **systematic, not decorative**. Its strength
comes from:

- A clear editorial hierarchy
- Restrained typography choices
- A disciplined neutral palette with two warm accents
- Strong grid and whitespace control
- Thoughtful adaptation to mobile

Think of this as a **small design system applied to one page**, not isolated
screens. You don't need advanced motion, complex card styles, gradients, or
extra UI patterns. Strong foundations + polished key screens + clear
interaction states + clean handoff = a professional result.
