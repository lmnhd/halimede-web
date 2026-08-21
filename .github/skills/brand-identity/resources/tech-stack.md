# Tech Stack & Implementation Rules - Halimede Web

**Updated**: 2026-08-21. Defines the **mandatory** technology choices and implementation patterns for the `halimede.tech` site.

## 🎯 Project Purpose

One static Next.js project, one Vercel deployment, two routes:

- **`/`** - Halimede AI company home, written for small-business buyers
- **`/orange`** - Nathaniel Orange's developer portfolio, written for hiring managers

---

## Core Stack

| Layer | Technology | Notes |
|-------|------------|-------|
| **Framework** | Next.js 15 (App Router) | Fully static, no backend |
| **Language** | TypeScript | Strict mode, no `any` |
| **Styling** | Tailwind CSS | Utility-first over CSS variables |
| **UI Components** | Custom + shadcn/ui patterns | Radix `Slot` for the button |
| **Icons** | React Icons (`react-icons`) | `FaXxx` (Font Awesome) |
| **Fonts** | `next/font` (Inter) | Self-hosted, no network request |
| **Data** | `app/*-data.json` | All content is data-driven |

**Animation: none.** `framer-motion` and `simplex-noise` were removed with the animated hero. Do not reinstall them.

---

## 🚫 Forbidden

| Category | Forbidden |
|----------|-----------|
| AI/LLM | OpenAI, Anthropic, LangChain, Vercel AI SDK |
| Database | Prisma, PostgreSQL, MongoDB, Supabase |
| Backend | API routes with business logic, serverless functions |
| CSS | Bootstrap, styled-components, CSS Modules |
| Animation | Animated background libraries, canvas effects, scroll-reveal |
| Legacy | jQuery, class components |

---

## Implementation Guidelines

### 1. Tailwind + CSS variables

```tsx
// ✅ Token-backed utilities
<div className="bg-primary text-primary-foreground">

// ✅ Arbitrary-value syntax for tokens without a Tailwind mapping
<p className="text-[var(--muted-foreground)]">
<div className="bg-[var(--surface)] border-[var(--border-strong)]">

// ❌ Hardcoded hex
<div style={{ backgroundColor: '#1a4fd6' }}>
```

**CSS variables** (`app/globals.css`):

| Variable | Value | Use |
|----------|-------|-----|
| `--primary` | `#1a4fd6` | Links, focus, one CTA |
| `--primary-hover` | `#143fae` | CTA hover |
| `--primary-subtle` | `#eef2fd` | Production status chip |
| `--foreground` | `#14161a` | Primary text |
| `--muted-foreground` | `#5f6570` | Secondary text |
| `--background` | `#ffffff` | Base |
| `--surface` | `#fafaf9` | Alternating section tint |
| `--surface-strong` | `#f4f4f2` | Neutral status chip |
| `--border` | `#e3e3e0` | Hairlines |
| `--border-strong` | `#cfcfcb` | Secondary button border |
| `--radius` | `0.25rem` | `rounded-sm` |

### 2. Component patterns

**Server Components by default.** Both `app/page.tsx` and `app/orange/page.tsx` are Server Components and must stay that way. Content is read from JSON at build time.

**There are currently zero client components.** The nav uses native anchors, so no `'use client'` is needed anywhere. Add the directive only if genuine interactivity is introduced - and prefer a CSS or native-HTML solution first.

### 3. Data-driven architecture

```tsx
import portfolioData from "./portfolio-data.json";
import type { PortfolioData } from "./types";

const data: PortfolioData = portfolioData as PortfolioData;
const { personalInfo, featuredProjects, capabilities } = data;
```

Each route imports its own content model; the home page additionally reads `portfolio-data.json` for its work list so the two pages cannot disagree.

Components import portfolio types via the `@portfolio/types` alias (mapped in `tsconfig.json`):

```tsx
import type { FeaturedProject } from "@portfolio/types";
```

**Type definitions** (`app/types.ts`): `PortfolioData` (root), `PersonalInfo`, `About`, `FeaturedProject`, `EarlierProject`, `ProjectStatus`, `CapabilityGroup`, `Experience`, `Education`.

`ProjectStatus` is a closed union - keep it that way so a POC cannot be typed as production.

### 4. Image handling

```tsx
<Image
  src={project.image}
  alt={project.imageAlt || `${project.title} interface`}
  width={1600}
  height={1000}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 900px"
  className="h-auto w-full"
/>
```

- Project images are **optional**; an empty `image` renders a typographic card with no placeholder.
- Store in `/public/portfolio_img/`. `width`/`height` reserve layout space at roughly the right ratio; `h-auto w-full` renders each image at its true aspect ratio, so screenshots are never distorted. Aim for a broadly consistent landscape crop (current screenshots are ~3:2) rather than forcing an exact ratio.
- The headshot uses explicit `width`/`height` of 128 with `priority`.
- Real screenshots only. Crop out secrets and customer data.

### 5. Buttons

Prefer the shared component for real `<button>` elements:

```tsx
<Button variant="default">Contact</Button>
<Button variant="outline">Secondary</Button>
<Button variant="ghost">Tertiary</Button>
```

Navigational actions are anchors styled directly, since a link should not be a `<button>`:

```tsx
// Primary action
<a className="inline-flex h-11 items-center rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-[var(--primary-hover)]">

// Secondary action
<a className="inline-flex h-11 items-center rounded-sm border border-[var(--border-strong)] px-6 text-sm font-medium transition-colors hover:bg-[var(--surface)]">
```

No glassmorphism, no `rounded-full` on buttons, no translate/scale hovers.

---

## File Structure

```
app/
  layout.tsx            # Root layout, Inter via next/font, Halimede metadata
  globals.css           # Tokens, focus, reduced-motion, print
  page.tsx              # Halimede home (Server Component)
  halimede-data.json    # Company content
  halimede-types.ts     # Company interfaces
  orange/
    page.tsx            # Portfolio (Server Component)
  portfolio-data.json   # Portfolio content (also feeds the home work list)
  types.ts              # Portfolio interfaces (@portfolio/types)

src/
  components/
    site/
      SiteNav.tsx            # Shared fixed nav, used by BOTH routes
    portfolio/
      Hero.tsx               # Compact hero
      Section.tsx            # Section shell (eyebrow/title/intro)
      FeaturedProjectCard.tsx# Case-study card
      CapabilitiesGrid.tsx
      ExperienceList.tsx
      EarlierProjectList.tsx
      AboutSection.tsx
      StatusBadge.tsx
    ui/
      button.tsx
  lib/utils.ts

public/
  portfolio_img/        # Project screenshots (optional)
  headshot.jpg
```

Keep every file well under the 500-line limit. `page.tsx` composes; it does not hold markup for a whole section.

---

## Accessibility Requirements

- One `h1`; no skipped heading levels.
- Global `:focus-visible` ring (2px, offset 2px) - do not remove it.
- `[id]` carries `scroll-margin-top: 5rem` so anchors clear the fixed nav.
- Meaningful `alt` text; decorative icons get `aria-hidden="true"`.
- `prefers-reduced-motion` is honored globally.
- Verify long technical labels (stack lists, channel lists) at 320px width.

---

## Validation

Never start a dev server.

```bash
npx tsc --noEmit
npx next build
```

`next lint` is **not configured** and prompts interactively - do not run it in automation or add ESLint config without asking.

---

## Performance

1. The page renders fully static with no client JavaScript for content.
2. Use `next/image` with accurate `sizes`.
3. Inter is self-hosted through `next/font`.
4. No canvas, no animation loops, no scroll listeners.
