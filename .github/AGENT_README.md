# Agent README - Nathaniel Orange Portfolio

> **For AI Agents**: Guidance for maintaining Nathaniel Orange's professional portfolio.

**Updated**: 2026-08-10 for the restrained business-focused redesign. Guidance in this file supersedes any older instructions about moving the Projects section, adding gradient prominence, or hero animation.

---

## 🎯 Purpose

Nathaniel's primary professional portfolio, serving two audiences simultaneously:

1. **Hiring managers** evaluating him for AI integration / product engineering roles
2. **Small-business owners** looking for a concrete system to commission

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
app/page.tsx (Server Component - composition only)
├── portfolio-data.json  ── all content
├── types.ts             ── all types (@portfolio/types)
└── src/components/portfolio/
    ├── NavbarManager      Hero              Section
    ├── FeaturedProjectCard  CapabilitiesGrid  ExperienceList
    └── EarlierProjectList   AboutSection      StatusBadge
```

Data flows one way: `portfolio-data.json` → typed as `PortfolioData` → `page.tsx` → presentation components. No component holds content of its own.

---

## 📄 Page Layout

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

Nav links live in `NAV_LINKS` in `NavbarManager.tsx`. If you add a section with an `id`, add it there too, and confirm the anchor resolves.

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
- ❌ Add `'use client'` to `page.tsx`
- ❌ Use `any`, or hardcode content in components
- ❌ Add a link without verifying it returns 200

### DO
- ✅ Verify claims against source repositories
- ✅ Keep all copy in `portfolio-data.json`
- ✅ Update `types.ts` when the data shape changes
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

Then confirm against the prerendered output in `.next/server/app/index.html`:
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
