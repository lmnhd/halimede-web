# Simple Portfolio

Static portfolio site for Nathaniel Orange, positioned as an **AI Integration Developer building voice agents, operational tools, and vertical business systems**.

The page is written for two readers at once: hiring managers assessing fit for an AI integration role, and small-business owners looking for a system they could commission. It is deliberately restrained - no animated background, no gradients, no glow. Credibility comes from evidence and hierarchy.

## Page Structure

1. **Hero** - positioning, value proposition, primary actions
2. **Selected Work** - three featured case studies (Leisure Life Interactive, USA Pawn, LINDA)
3. **Capabilities** - four service groups with supporting technologies
4. **Experience** - career history
5. **Earlier Work** - experiments and prototypes, visually secondary
6. **About + Education**
7. **Contact**

## Architecture

- **Framework**: Next.js 15 (App Router). `app/page.tsx` is a Server Component.
- **Language**: TypeScript, strict mode, no `any`
- **Styling**: Tailwind CSS with CSS-variable design tokens in `app/globals.css`
- **Content**: all copy lives in `app/portfolio-data.json`
- **Types**: `app/types.ts`, imported via the `@portfolio/types` alias
- **Components**: `src/components/portfolio/`
- **Output**: fully static - no database, no API routes, no AI SDKs

## Editing Content

Change `app/portfolio-data.json`. Do not hardcode copy into components. If you add a field, update `app/types.ts` in the same change.

Project claims must be traceable to the source repository being described. `status` accepts only `Production`, `Active development`, `Proof of concept`, or `Prototype` - do not present a proof of concept as a shipped client system.

## Project Images

Featured projects support an optional `image` (with `imageAlt`). When the field is empty the card renders as a typographic case study with no placeholder. Add real screenshots to `public/portfolio_img/` and reference them as `/portfolio_img/Name.png` - use a consistent landscape crop, and remove API keys, customer data, and private phone numbers before committing.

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
