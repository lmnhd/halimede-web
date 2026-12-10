# Halimede Web

> **Superseded in part (2026-12-10):** the site was redesigned as the home of an app company. Where this file disagrees with `PDR.md` §§1-5 on routes, look, colours or motion, follow `PDR.md`.

The `halimede.tech` site. One Next.js project, one Vercel deployment, two routes:

| Route | Purpose | Audience |
|-------|---------|----------|
| `/` | **Halimede** company home - services, proof, process, contact | Small-business buyers |
| `/orange` | **Nathaniel Orange** developer portfolio - case studies, capabilities, experience | Hiring managers |

Both routes share one layout, one design-token system, and one component library. The three AI/operations case studies and two Upwork data-operations work samples are read from `app/portfolio-data.json` by **both** pages, so the company site and the portfolio can never disagree about the work.

The visual direction is deliberately restrained - no animated backgrounds, gradients, or glow. Credibility comes from evidence and hierarchy. See `PDR.md`.

## Structure

```
app/
  layout.tsx            # Shared layout, Inter, default metadata
  globals.css           # Design tokens, focus, reduced-motion, print
  page.tsx              # Halimede home
  halimede-data.json    # Company content
  halimede-types.ts     # Company types
  orange/
    page.tsx            # Developer portfolio
  portfolio-data.json   # Portfolio content (also feeds the home page work list)
  types.ts              # Portfolio types (@portfolio/types)

src/components/
  site/                 # Shared across routes (SiteNav)
  portfolio/            # Section, cards, lists
  ui/                   # button
```

## Architecture

- **Framework**: Next.js 15 (App Router). Both pages are Server Components.
- **Language**: TypeScript, strict, no `any`
- **Styling**: Tailwind CSS over CSS-variable tokens in `app/globals.css`
- **Output**: fully static - no database, no API routes, no AI SDKs, no client JavaScript for content

## Editing Content

Company copy lives in `app/halimede-data.json`; portfolio copy in `app/portfolio-data.json`. Do not hardcode copy into components. If you add a field, update the matching types file in the same change.

Project claims must be traceable to the source repository being described. `featuredProjects` contains the AI/operations case studies; `dataOperationsProjects` contains the separately presented Upwork work samples. `personalInfo.upwork` is the canonical Upwork profile link. `status` accepts only `Production`, `Active development`, `Proof of concept`, or `Prototype` - do not present a proof of concept as a shipped client system.

## Project Images

Featured projects support an optional `image` (with `imageAlt`); an empty value renders a clean typographic card. Screenshots display at `max-w-md` (448px) as supporting thumbnails, so save sources at ~900px wide and keep them under ~100KB. Real screenshots only - remove API keys, customer data, and private phone numbers before committing.

## Deployment

Single Vercel project with `halimede.tech` as the production domain. `/orange` is a route, not a separate deployment, so both ship together on every push.

## Getting Started

```bash
npm install
npm run dev
```

## Validation

```bash
npx tsc --noEmit
npx next build
```
