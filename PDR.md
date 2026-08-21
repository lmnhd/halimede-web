# Project Design Record (PDR) - Simple Portfolio

**Updated**: 2026-08-10
**Status**: Restrained business-focused redesign implemented

## 1. Goal

A static portfolio that serves two audiences at once:

1. Hiring managers evaluating Nathaniel for AI integration / product engineering roles.
2. Small-business owners looking for someone to build a concrete system.

It earns attention through hierarchy, typography, and evidence - not motion or ornament.

## 2. Positioning

> AI Integration Developer building voice agents, operational tools, and vertical business systems.

The first screen answers: what he builds, what problems it solves, what recent work proves it, and how to make contact.

## 3. Page Structure

| # | Section | ID | Purpose |
|---|---------|-----|---------|
| 1 | Hero | `#top` | Name, positioning, value proposition, two primary actions |
| 2 | Selected Work | `#work` | Three featured case studies - the primary evidence |
| 3 | Capabilities | `#capabilities` | Four service groups; technologies listed as supporting proof |
| 4 | Experience | `#experience` | Career history, automation and delivery emphasis |
| 5 | Earlier Work | `#earlier-work` | Secondary collection of experiments and prototypes |
| 6 | About + Education | `#about` | Concise narrative; completed credentials only |
| 7 | Contact | `#contact` | Low-friction invitation for both audiences |

### Featured project order

Leisure Life Interactive leads because it is the only verified **production** system of the three - deployed, under active development, and the most complete. USA Pawn and LINDA follow as clearly labeled proofs of concept. Ordering rationale: lead with the strongest verifiable evidence rather than with the most on-trend technology.

## 4. Visual Principles

- Light neutral foundation, near-black type, **one** restrained accent (`--primary: #1a4fd6`).
- Modest radii (`--radius: 0.25rem`). No pill-shaped surfaces, no oversized corners.
- Editorial grid: strong left alignment, short line lengths, generous whitespace, metadata rails.
- Alternating `--surface` tint separates sections instead of heavy borders or gradients.
- One accent treatment only. Gradients are not applied to badges, buttons, borders, or headings.

### Motion rules (binding)

- **No animated background.** `WavyBackground` and the canvas hero were removed and must not return.
- No pulsing indicators, glow effects, or decorative moving gradients.
- Only functional transitions: focus, hover color, and small elevation changes.
- `prefers-reduced-motion` is honored globally in `app/globals.css`.

## 5. Content Rules

- All copy lives in `app/portfolio-data.json`. Never hardcode content in components.
- Every material claim must be traceable to source-repository evidence.
- `status` is a closed union (`Production` | `Active development` | `Proof of concept` | `Prototype`). A POC is never presented as a paid production deployment.
- No invented metrics, customer counts, revenue figures, or testimonials.
- Vapi, Retell, and live call transfer are **not** claimed - no evidence exists for them.

## 6. Tech Stack

- Next.js 15 (App Router), `app/page.tsx` remains a **Server Component**
- TypeScript strict, no `any`
- Tailwind CSS with CSS-variable tokens
- React Icons
- No AI SDKs, no database, no backend logic

## 7. Architecture

- `app/page.tsx` - composition only; sections delegated to components
- `app/portfolio-data.json` - single content source
- `app/types.ts` - single type definition site, aliased as `@portfolio/types`
- `src/components/portfolio/*` - typed presentation components, all well under the 500-line limit

## 8. Resume Download

Removed. The former `DownloadButton` pointed at `/Resume_Nathaniel_Orange.pdf`, which **did not exist** in `public/` - every click 404'd. It is replaced by a LinkedIn link in the hero and footer. If a PDF resume is reintroduced, add the file to `public/` first and verify it resolves before linking it.
