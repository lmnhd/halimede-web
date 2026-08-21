# GitHub Copilot Instructions - Simple Portfolio

## Inherited Workspace Standards

The following rules are inherited from the Master Workspace and MUST be followed:

### TypeScript Standards
- **NEVER use `any` types** - all types must be explicitly defined
- **No type scattering** - avoid duplicate type definitions across files
- **Strongly typed objects/classes only** - prefer interfaces and Zod schemas
- Keep files under 500 lines - split into multiple modules if needed

### PowerShell Syntax (Windows 11)
- Use `;` for command chaining (NEVER `&&`)
- PowerShell is the default shell - use native cmdlets
- Run commands from correct directory context

### Git Workflow
- **Always create checkpoints before significant changes**: `git add . ; git commit -m "checkpoint: before [change]"`
- Use descriptive commit messages that explain the "why"
- Confirm multi-step plans with user before executing
- NEVER auto-commit without explicit user permission

### Agent Behavior Rules (CRITICAL)
- **🚫 NEVER run `npm run dev`, `npm start`, or any dev server commands** - User controls server lifecycle
- **🚫 NEVER run `npm install` without explicit permission** - User may have specific dependency management needs
- **✅ ALWAYS create git checkpoint before file edits** - Use PowerShell syntax: `git add . ; git commit -m "checkpoint: before [description]"`
- **✅ ALWAYS confirm multi-step operations** - Explain plan, wait for approval
- **✅ ASK before structural changes** - Don't assume, confirm with user first
- **✅ READ instructions files first** - Check `.github/copilot-instructions.md`, `CLAUDE.md`, `PDR.md` before starting work

### Development Philosophy
- Prefer AI/LLM solutions over programmatic approaches when applicable
- Keep LLM prompts separate from core business logic
- Never write mock/fallback implementations unless explicitly requested
- Use "Not Implemented" placeholders for incomplete features

## Next.js Conventions
- **Separate business logic from route handlers** - use `api/<endpoint>/core-logic.ts` pattern
- Be mindful of client/server component boundaries
- **🚫 NEVER start/stop the dev server** - User manages this completely (DO NOT run `npm run dev`, `npm start`, or any server commands)
- Create test pages in `/tests/` or `app/tests/` directories
- Use Server Components by default; only add 'use client' when necessary for interactivity

## Project-Specific Rules

**Framework**: Next.js 15 (App Router)
**Purpose**: Portfolio website for Nathaniel Orange (extracted from Lyrical project)

### Project Context
This is a standalone portfolio website for Nathaniel Orange, extracted from the Lyrical project.
It is a **static** or **client-side** Next.js application.

### 🚫 Constraints
- **NO AI/LLM Libraries**: Do not import OpenAI, Anthropic, or LangChain.
- **NO Database**: Do not use Prisma, PostgreSQL, or Mongo. Use `portfolio-data.json`.
- **NO Backend Logic**: Keep API routes minimal or non-existent.

### 🛠 Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS with CSS-variable tokens
- **Icons**: React Icons (FaXxx components)
- **Animation**: None. `framer-motion` and `simplex-noise` were removed with the animated hero - do not reinstall.
- **UI Components**: Custom components in `src/components/`

### 📂 File Structure
- `app/`: Main application pages
  - `page.tsx` - Portfolio homepage
  - `portfolio-data.json` - All portfolio content (contact, experience, projects)
  - `types.ts` - TypeScript interfaces for portfolio data
- `src/components/`: Reusable UI components
  - `portfolio/` - Portfolio-specific components
  - `ui/` - Generic UI components (shadcn-style)
- `public/portfolio_img/`: Static portfolio images

### Key Patterns
- **Data-driven**: All content sourced from `portfolio-data.json`
- **Type-safe**: Use `PortfolioData` interface for all data access
- **Static images**: Store in `/public/portfolio_img/` and reference with `/portfolio_img/filename.png`

### Interview Context
This project demonstrates:
- Clean Next.js 15 App Router architecture
- Type-safe data-driven UI
- Modern React patterns with server components
- Responsive design with Tailwind CSS 4
- Professional portfolio presentation

---

## 🤖 Portfolio Agent Guidelines

### CRITICAL: Read Before Making Changes
1. **ALWAYS read** `.github/AGENT_README.md` for comprehensive maintenance guide
2. **ALWAYS read** `.github/skills/brand-identity/SKILL.md` for design system
3. **Create checkpoint** before edits: `git add . ; git commit -m "checkpoint: before [change]"`

### Portfolio Maintenance Tasks

#### Adding/Updating Content
- **ALL content** lives in `portfolio-data.json` - never hardcode text in components
- Update `types.ts` if adding new data fields
- Follow voice/tone guidelines in `brand-identity/resources/voice-tone.md`

#### Adding New Projects
1. Screenshots are **optional** - an empty `image` renders a clean typographic card. If adding one, put it in `/public/portfolio_img/` at a consistent landscape crop and strip secrets/customer data first.
2. Add a `FeaturedProject` object to the `featuredProjects` array in `portfolio-data.json` (see `.github/AGENT_README.md` for the full shape).
3. **Verify every claim against the actual source repository before writing it.** Set `status` to one of `Production`, `Active development`, `Proof of concept`, `Prototype` - never present a POC as a paid production system.

#### Styling Changes
- **NEVER hardcode colors** - use CSS variables (`bg-primary`, `text-[var(--muted-foreground)]`)
- Reference `brand-identity/resources/design-tokens.json` for all styling decisions
- Follow component patterns in `brand-identity/resources/tech-stack.md`
- **No animated backgrounds, glow, pulsing, glassmorphism, shadows, or gradient treatments.** See `PDR.md` §4.

### Section Order (app/page.tsx - implemented)
| Position | Section | ID |
|----------|---------|-----|
| 1 | Hero | `#top` |
| 2 | Selected Work | `#work` |
| 3 | Capabilities | `#capabilities` |
| 4 | Experience | `#experience` |
| 5 | Earlier Work | `#earlier-work` |
| 6 | About + Education | `#about` |
| 7 | Contact | `#contact` |

Projects already sit directly below the hero. Do not add gradient backgrounds or badges to "increase prominence" - position and depth already provide it.

---

## References
- **Agent Guide**: `.github/AGENT_README.md`
- **Brand Identity Skill**: `.github/skills/brand-identity/SKILL.md`
- **Design Tokens**: `.github/skills/brand-identity/resources/design-tokens.json`
- **Tech Stack**: `.github/skills/brand-identity/resources/tech-stack.md`
- **Voice/Tone**: `.github/skills/brand-identity/resources/voice-tone.md`
- Master Workspace Rules: `C:\Users\cclem\Dropbox\Source\.github\copilot-instructions.md`
- Project Design Record: `PDR.md`
- Setup Guide: `README.md`
