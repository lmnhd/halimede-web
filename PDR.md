# Project Design Record (PDR) - Halimede Web

**Updated**: 2026-09-04
**Status**: Two-route site implemented (Halimede home + developer portfolio)

## 1. Goal

One deployment serving two audiences on separate routes, because they need different arguments:

| Route | Purpose | Audience |
|-------|---------|----------|
| `/` | Halimede AI company home | Small-business buyers |
| `/orange` | Nathaniel Orange developer portfolio | Hiring managers |

Both earn attention through hierarchy, typography, and evidence - not motion or ornament.

### Why one project, not two

- One deployment, one dependency surface to patch, one design-token system that cannot drift.
- The three AI/operations systems and two data-operations work samples are read from `app/portfolio-data.json` by **both** pages, so the company site and the portfolio can never contradict each other about the work.
- A cross-domain hop from the company site to a portfolio on a different host would undercut the credibility the design is built for.

Shared components live in `src/components/site/`; the company page has its own content model rather than inheriting the resume structure, because selling a service and presenting a career are different jobs.

## 2. Positioning

> AI Integration and data automation developer building voice agents, web-data workflows, and operational systems.

The first screen answers: what he builds, what problems it solves, what recent work proves it, and how to make contact.

## 3. Page Structure

### `/` - Halimede AI home

| # | Section | ID | Purpose |
|---|---------|-----|---------|
| 1 | Hero | `#top` | Positioning, value proposition, two actions |
| 2 | Services | `#services` | Five offerings, buyer-facing promise plus technical detail |
| 3 | Selected work | `#work` | Five systems across AI/operations and web data, summarised; links to `/orange` for depth |
| 4 | How it works | `#process` | Three-step engagement model |
| 5 | Contact | `#contact` | Email and phone |

### `/orange` - developer portfolio

| # | Section | ID | Purpose |
|---|---------|-----|---------|
| 1 | Hero | `#top` | Name, positioning, value proposition, two primary actions |
| 2 | Selected Work | `#work` | A curated set of featured case studies - primary evidence, not a complete inventory |
| 3 | Data Operations | `#data-operations` | Two published Upwork work samples with live demos, evidence, and explicit proof boundaries |
| 4 | Capabilities | `#capabilities` | Five service groups; technologies listed as supporting proof |
| 5 | Experience | `#experience` | Career history, automation and delivery emphasis |
| 6 | Earlier Work | `#earlier-work` | Secondary collection of experiments and prototypes |
| 7 | About + Education | `#about` | Concise narrative; degrees first, with pending conferral labeled explicitly |
| 8 | Contact | `#contact` | Low-friction invitation for both audiences |

### Featured project order

Leisure Life Interactive leads because it is the only verified **production** system of the three AI/operations projects - deployed, under active development, and the most complete. USA Pawn and LINDA follow as clearly labeled proofs of concept. The data-operations section follows as a separate body of work: Government Contract Change Monitor, then Product Recall Match Desk. Both link to public demonstrations and immutable releases while remaining labeled portfolio demonstrations rather than client deployments.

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

- Company copy lives in `app/halimede-data.json`; portfolio copy and external profile links live in `app/portfolio-data.json`. Never hardcode content in components.
- Every material claim must be traceable to source-repository evidence.
- `status` is a closed union (`Production` | `Active development` | `Proof of concept` | `Prototype`). A POC is never presented as a paid production deployment.
- No invented metrics, customer counts, revenue figures, or testimonials.
- Published Upwork work samples must preserve the boundaries in their release evidence; publication does not turn a portfolio demonstration into a client engagement or production service.
- Vapi, Retell, and live call transfer are **not** claimed - no evidence exists for them.

## 6. Tech Stack

- Next.js 15 (App Router), `app/page.tsx` remains a **Server Component**
- TypeScript strict, no `any`
- Tailwind CSS with CSS-variable tokens
- React Icons
- No AI SDKs, no database, no backend logic

## 7. Architecture

- `app/page.tsx` - Halimede home; `app/orange/page.tsx` - portfolio. Both composition only.
- `app/halimede-data.json` + `app/halimede-types.ts` - company content model
- `app/portfolio-data.json` + `app/types.ts` (aliased `@portfolio/types`) - portfolio content model, **also** the source of the home page work list
- `src/components/site/*` - shared across routes (SiteNav)
- `src/components/portfolio/*` - Section, cards, lists; reused by both routes
- All files well under the 500-line limit

### Metadata

`app/layout.tsx` holds the Halimede default title and a `%s | Halimede AI` template. `/orange` overrides with `title.absolute` so the portfolio stands on its own name.

## 8. Resume Download

Removed. The former `DownloadButton` pointed at `/Resume_Nathaniel_Orange.pdf`, which **did not exist** in `public/` - every click 404'd. It is replaced by a LinkedIn link in the hero and footer. If a PDF resume is reintroduced, add the file to `public/` first and verify it resolves before linking it.

## 9. Deployment

Single Vercel project, `halimede.tech` as the production domain. `/orange` is a route, not a separate deployment. If a subdomain is ever wanted instead, assign it to the same project with a rewrite - still one build.
