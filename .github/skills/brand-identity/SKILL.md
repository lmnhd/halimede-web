---
name: brand-identity
description: Provides the single source of truth for Nathaniel Orange's portfolio brand guidelines, design tokens, technology choices, and voice/tone. Use this skill whenever generating UI components, styling applications, writing copy, or creating user-facing assets to ensure brand consistency.
---

# Brand Identity & Guidelines - Nathaniel Orange Portfolio

**Brand:** Nathaniel Orange Portfolio
**Positioning:** AI Integration Developer building voice agents, operational tools, and vertical business systems.
**Company:** Halimede AI

The portfolio is a **restrained editorial/product-studio** site. It must read as credible to a hiring manager and to a small-business owner at the same time. Authority comes from hierarchy, typography, and verifiable evidence.

---

## Quick Reference

| Aspect | Value |
|--------|-------|
| **Accent** | `#1a4fd6` - one controlled accent, used sparingly |
| **Background** | `#ffffff`, alternating with `#fafaf9` surface |
| **Text** | `#14161a` primary, `#5f6570` secondary |
| **Radius** | `0.25rem` (`rounded-sm`) - no pills, no large radii |
| **Heaviest weight** | `600` semibold |
| **Framework** | Next.js 15 App Router, Server Component page |
| **Data Source** | `app/portfolio-data.json` |
| **Types** | `app/types.ts` via `@portfolio/types` |

---

## Hard Constraints

These override any older guidance found elsewhere in the repository:

- **No animated background.** `WavyBackground`, the canvas hero, `framer-motion`, and `simplex-noise` were removed. Do not reintroduce them or an equivalent.
- **No pulsing, glowing, or decorative moving gradients.** No glass/backdrop-blur cards.
- **One accent treatment.** No gradients on badges, buttons, borders, headings, or images.
- **No shadows.** Separation comes from borders and surface tint.
- **Honor `prefers-reduced-motion`** (already global in `app/globals.css`).
- **A proof of concept is never presented as a production client system.**

---

## Reference Documentation

Read the specific resource for the task. Do not guess brand elements.

### Visual design & UI styling
👉 **[`resources/design-tokens.json`](resources/design-tokens.json)** - colors, typography scale, spacing, component classes, motion policy, accessibility rules, and an explicit list of removed tokens.

### Coding & component implementation
👉 **[`resources/tech-stack.md`](resources/tech-stack.md)** - stack, forbidden technologies, server/client boundaries, data-driven architecture, file structure.

### Copywriting & content
👉 **[`resources/voice-tone.md`](resources/voice-tone.md)** - evidence-first case-study voice, status honesty rules, banned language, and claims that must never be made without evidence.

---

## Page Section Order (Implemented)

1. **Hero** (`#top`) - positioning, value proposition, two actions
2. **Selected Work** (`#work`) - three featured case studies
3. **Capabilities** (`#capabilities`) - four service groups
4. **Experience** (`#experience`)
5. **Earlier Work** (`#earlier-work`) - secondary experiments
6. **About + Education** (`#about`)
7. **Contact** (`#contact`)

Featured order is **Leisure Life Interactive → USA Pawn → LINDA**: lead with the only verified production system, then the two labeled proofs of concept. See `PDR.md` for the rationale.

---

## Component Inventory

`src/components/portfolio/` - `Hero`, `Section`, `FeaturedProjectCard`, `CapabilitiesGrid`, `ExperienceList`, `EarlierProjectList`, `AboutSection`, `StatusBadge`, `NavbarManager`
`src/components/ui/` - `button`

All are typed presentation components with no client-side state. Keep `app/page.tsx` a Server Component and keep every file well under 500 lines.

---

## Brand Assets

- **Headshot**: `/headshot.jpg` - rendered 128x128, `rounded-sm` with a border. No ring, no glow.
- **Project images**: `/public/portfolio_img/`. Optional per project; cards render cleanly without them. Real screenshots only, landscape crop, rendered at their true aspect ratio - never fabricate an interface, and remove secrets and customer data before committing.

---

## Color Usage Examples

```tsx
// Primary action
className="bg-primary text-primary-foreground hover:bg-[var(--primary-hover)]"

// Secondary action
className="border border-[var(--border-strong)] hover:bg-[var(--surface)]"

// Secondary text
className="text-[var(--muted-foreground)]"

// Section tint (alternating)
className="bg-[var(--surface)]"
```
