# Project Design Record (PDR) - Halimede Web

**Updated**: 2026-12-10
**Status**: Redesigned as the home of an app company (Halimede home, systems page, developer portfolio)

## 1. Goal

Halimede moved from an automation and AI services company to an app company in December 2026. The site is the home of a studio that makes beautiful apps, led by Auralvessa.

| Route | Purpose | Audience |
|-------|---------|----------|
| `/` | Halimede company home, led by Auralvessa | App users, app-store reviewers |
| `/systems` | "Systems & automation": all earlier services, projects and case studies | Small-business buyers |
| `/orange` | Nathaniel Orange developer portfolio | Hiring managers |

### Why one project, not two

- One deployment, one dependency surface to patch, one design-token system that cannot drift.
- The three AI/operations systems and two data-operations work samples are read from `app/portfolio-data.json` by `/systems` and `/orange`, so the company site and the portfolio can never contradict each other about the work.
- A cross-domain hop from the company site to a portfolio on a different host would undercut the credibility the design is built for.

Shared components live in `src/components/site/`; the company page has its own content model rather than inheriting the resume structure, because selling a service and presenting a career are different jobs.

## 2. Positioning

> AI Integration and data automation developer building voice agents, web-data workflows, and operational systems.

The first screen answers: what he builds, what problems it solves, what recent work proves it, and how to make contact.

## 3. Page Structure

### `/` - Halimede home

Opening screen (`#top`) → Auralvessa (`#auralvessa`) → About (`#about`) → Systems & automation card → Contact (`#contact`)

### `/systems` - Systems & automation

Hero → Services (`#services`) → Selected work with full case studies (`#work`) → How it works (`#process`) → Contact (`#contact`)

Old home links (`/#services`, `/#work`, `/#process`) are sent here by `OldLinkRedirect`.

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

- **Halimede's world**: deep navy (`--space: #071b39`) and orange (`--star: #ff6001`), both taken from the logo file. Neptune, its moon Halimede, soft starlight. Libre Caslon Display headings, Hanken Grotesk text.
- **Auralvessa's world**: near-black teal, aqua and lavender (`--aural-*`), Georgia headings, drifting sound waves. Used only inside the Auralvessa section.
- Orange is the accent: main actions and links, nothing decorative except the logo's star.
- All colours are tokens in `app/globals.css`.
- Avoid the generic AI-startup look: no stock photos, purple-gradient cards, or rows of identical icon boxes.

### Motion rules (binding)

- Slow and calm, CSS only, no animation libraries: an orbiting moon, drifting waves, gentle scroll parallax.
- Every animation sits inside `prefers-reduced-motion: no-preference`.
- No sound plays by itself.

## 5. Content Rules

- The company is "Halimede". Our own name carries "LLC" only in the footer legal line. Past employers keep theirs. Never publish a street address.
- Auralvessa copy on this site: never "music" or "musical" (say sound, Scape, tone or harmony); no health or medical claims; no store badges or download links until launch is confirmed; no invented reviews, numbers, awards, prices or dates. The one deliberate exception to the "music" rule is auralvessa.app itself, which says it is *not* music.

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

- `app/page.tsx` - home; `app/systems/page.tsx` - systems; `app/orange/page.tsx` - portfolio. All composition only.
- `src/components/home/*` - the home page, styled with CSS modules
- `app/halimede-data.json` + `app/halimede-types.ts` - company content model
- `app/portfolio-data.json` + `app/types.ts` (aliased `@portfolio/types`) - portfolio content model, **also** the source of the `/systems` case studies
- `src/components/site/*` - shared across routes (SiteNav, SiteFooter, LegalLine, HalimedeMark)
- `src/components/portfolio/*` - Section, cards, lists; reused by both routes
- All files well under the 500-line limit

### Metadata

`app/layout.tsx` holds the Halimede default title and a `%s | Halimede` template. `/orange` overrides with `title.absolute` so the portfolio stands on its own name.

## 8. Resume Download

Removed. The former `DownloadButton` pointed at `/Resume_Nathaniel_Orange.pdf`, which **did not exist** in `public/` - every click 404'd. It is replaced by a LinkedIn link in the hero and footer. If a PDF resume is reintroduced, add the file to `public/` first and verify it resolves before linking it.

## 9. Deployment

Single Vercel project, `halimede.tech` as the production domain. `/orange` is a route, not a separate deployment. If a subdomain is ever wanted instead, assign it to the same project with a rewrite - still one build.
