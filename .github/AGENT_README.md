# Agent README - Halimede Web

> **Superseded in part (2026-12-10):** the site was redesigned as the home of an app company. Where this file disagrees with `PDR.md` §§1-5 on routes, look, colours or motion, follow `PDR.md`.

> **For AI Agents**: Guidance for maintaining the `halimede.tech` site.

**Updated**: 2026-08-21. One Next.js project, two routes: `/` is the Halimede company home, `/orange` is Nathaniel's developer portfolio. Guidance in this file supersedes any older instructions about a single-page portfolio, moving the Projects section, gradient prominence, or hero animation.

---

## 🎯 Purpose

The `halimede.tech` site, serving two audiences on two routes:

1. `/` - **Small-business owners** looking for a concrete system to commission
2. `/orange` - **Hiring managers** evaluating Nathaniel for AI integration / product engineering roles

**CRITICAL**: Changes here affect real job and client prospects. Accuracy matters more than polish.

---

## Before Making Changes

1. ✅ Read `.github/copilot-instructions.md`
2. ✅ Read `.github/skills/brand-identity/SKILL.md` and `resources/voice-tone.md`
3. ✅ Read `PDR.md` for structure and visual principles
4. ✅ Create a checkpoint: `git add . ; git commit -m "checkpoint: before [description]"`
5. ✅ Confirm multi-step changes with Nathaniel

---

## 🏗️ Architecture

```
app/
  layout.tsx              shared; Halimede default metadata + title template
  page.tsx                Halimede home  ← halimede-data.json + halimede-types.ts
  orange/page.tsx         portfolio      ← portfolio-data.json + types.ts
src/components/
  site/SiteNav            shared nav, used by BOTH routes
  portfolio/              Section, Hero, cards, lists — reused by both routes
  ui/button
```

Data flows one way: JSON → typed interface → page → presentation components. No component holds content of its own.

**Important:** `app/page.tsx` also imports `portfolio-data.json` for its Selected Work list. That is deliberate - the two pages must never disagree about the projects. Edit the project once, both routes update.

**Metadata:** `layout.tsx` sets the Halimede default and a `%s | Halimede` template. `/orange` overrides with `title.absolute`. If you add a route, decide which it needs.

---

## 📄 Page Layout

### `/` - Halimede home

| # | Section | ID |
|---|---------|-----|
| 1 | Hero | `#top` |
| 2 | Services | `#services` |
| 3 | Selected work | `#work` |
| 4 | How it works | `#process` |
| 5 | Contact | `#contact` |

### `/orange` - developer portfolio

| # | Section | ID | Notes |
|---|---------|-----|-------|
| 1 | Hero | `#top` | Positioning, value prop, two actions, LinkedIn/GitHub |
| 2 | **Selected Work** | `#work` | Three case studies - the primary evidence |
| 3 | Capabilities | `#capabilities` | Four service groups |
| 4 | Experience | `#experience` | Career history |
| 5 | Earlier Work | `#earlier-work` | Secondary experiments |
| 6 | About + Education | `#about` | Completed credentials only |
| 7 | Contact | `#contact` | |

Projects already sit directly below the hero. **Do not** "add prominence" with gradient backgrounds or badges - the layout gives them prominence through position and depth.

Each route defines its own `NAV_LINKS` array at the top of its `page.tsx` and passes it to the shared `SiteNav`. If you add a section with an `id`, add it to that route's array and confirm the anchor resolves.

---

## 📝 Content Updates

### Adding a featured project

Add a `FeaturedProject` object to `featuredProjects` in `portfolio-data.json`:

```json
{
  "slug": "kebab-case-id",
  "title": "Project Name",
  "businessContext": "What kind of business this serves",
  "summary": "One or two sentences on what the system is",
  "challenge": "The operational problem",
  "role": "What Nathaniel personally designed or implemented",
  "status": "Proof of concept",
  "statusNote": "Plain statement of what this actually is",
  "year": "2026",
  "built": ["Implemented functionality, one item per line"],
  "evidence": ["What a reader could verify in the repository"],
  "technologies": ["Next.js", "TypeScript"],
  "channels": ["Phone", "Web chat"],
  "liveUrl": "https://...",
  "image": "",
  "imageAlt": ""
}
```

**Before writing a single claim**, inspect the actual source repository. See `voice-tone.md` for the evidence rules - they are not optional.

`status` accepts only: `Production`, `Active development`, `Proof of concept`, `Prototype`.

### Adding images

Optional. An empty `image` renders a clean typographic card with no placeholder - that is a supported state, not a bug.

Real screenshots only, landscape, in `/public/portfolio_img/`. Crop out API keys, customer data, and private phone numbers. Never fabricate an interface or imply a mockup is the shipped product.

Screenshots render at `max-w-md` (448px) - a supporting thumbnail beside the case-study text, **not** a full-bleed banner. Save sources at ~900px wide (covers 2x retina) and keep them under ~100KB. Do not widen the image container; the evidence text carries the case study.

### Adding experience or education

Append to the matching array. Education lists **completed credentials only** - do not add in-progress or unfinished coursework. Nathaniel's experience carries this section; a partial degree is not an asset here. The `status` field exists on the `Education` type but is currently unused.

---

## ⚠️ Pitfalls

### DON'T
- ❌ Reintroduce animated backgrounds, glow, pulsing, glass, or gradient treatments
- ❌ Add `framer-motion` or `simplex-noise` back
- ❌ Add shadows for separation - use borders and surface tint
- ❌ Present a proof of concept as a production or paid client system
- ❌ Invent metrics, customer counts, revenue, or testimonials
- ❌ Claim Vapi, Retell, or live call transfer - no evidence exists
- ❌ Add `'use client'` to either `page.tsx` - both routes are Server Components
- ❌ Duplicate project content into `halimede-data.json` - the home page reads it from `portfolio-data.json`
- ❌ Use `any`, or hardcode content in components
- ❌ Add a link without verifying it returns 200

### DO
- ✅ Verify claims against source repositories
- ✅ Keep all copy in `portfolio-data.json` or `halimede-data.json`
- ✅ Update the matching types file when a data shape changes
- ✅ Maintain heading order and meaningful alt text
- ✅ Check mobile widths for long technical labels
- ✅ Use encoding-safe punctuation (see `voice-tone.md`)

---

## ✅ Validation

Never start a dev server. Run:

```bash
npx tsc --noEmit
npx next build
```

Then confirm against the prerendered output for **both** routes - `.next/server/app/index.html` and `.next/server/app/orange.html`:
- heading order has one `h1` and no skipped levels
- every `href="#..."` matches an existing `id`
- all images carry meaningful `alt` text
- external URLs resolve

Note: `next lint` is not configured in this repo and will prompt interactively. Do not add ESLint config without asking.

---

## 📚 Related

- [copilot-instructions.md](copilot-instructions.md)
- [brand-identity/SKILL.md](skills/brand-identity/SKILL.md)
- [design-tokens.json](skills/brand-identity/resources/design-tokens.json)
- [voice-tone.md](skills/brand-identity/resources/voice-tone.md)
- [tech-stack.md](skills/brand-identity/resources/tech-stack.md)
- `PDR.md` - structure, visual principles, and the resume-download decision
