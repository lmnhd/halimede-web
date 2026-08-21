# Voice & Tone Guidelines - Nathaniel Orange Portfolio

**Updated**: 2026-08-10. Supersedes the earlier "confident technical expert" persona guidance, which encouraged promotional language this portfolio no longer uses.

The portfolio speaks to two readers at once: a hiring manager assessing fit, and a small-business owner deciding whether to commission a system. Both are persuaded by the same thing - **specific, verifiable description of what was built**.

---

## Core Rule: Evidence First

Every material claim must be traceable to something in the source repository being described.

Before writing any project sentence, confirm it in the source. If you cannot verify it, omit it. Do not fill gaps with plausible-sounding detail.

```markdown
✅ "Fastify voice relay bridging Twilio Media Streams to the OpenAI Realtime API
   over WebSocket, with interruption handling and a mark queue to keep playback in sync."
   -> every element present in backend/realtime_voice/server.js

❌ "Enterprise-grade voice infrastructure that revolutionizes customer engagement."
   -> unverifiable, and says nothing about what exists
```

---

## Status Honesty (Non-Negotiable)

`status` is a closed union: `Production`, `Active development`, `Proof of concept`, `Prototype`.

- A demo built to pitch a business is a **proof of concept**, even if it is deployed and fully functional.
- A POC is never described as a paid client system or a production deployment.
- Use `statusNote` to say plainly what the thing is - e.g. "Built as a working demonstration to pitch the business. Runs on scraped and mock inventory data."
- Never claim a project is "used by" or "serving" a client without direct evidence.

### Never claim without evidence

Vapi · Retell · live call transfer · production deployment · paid client results · customer counts · revenue · conversion lift · time saved · testimonials.

None of these are currently supported by the source repositories. Do not add them.

---

## Separate Built From Hoped-For

Describe **demonstrated functionality**. Do not restate intended benefits as achieved results.

```markdown
✅ "Appointment booking into DynamoDB with collision checks against existing
   bookings on the requested date."

❌ "Eliminates double-bookings and saves hours of admin time every week."
   -> projected value stated as accomplished fact
```

There is no "Impact" field in the content model. This is deliberate.

---

## Banned Language

| Avoid | Why |
|-------|-----|
| "Cutting-edge", "revolutionary", "game-changing" | Futurist cliché; signals marketing, not engineering |
| "Shatter echo chambers", "AI thought process" | Overwrought; describe the mechanism instead |
| "Enterprise-level/enterprise-grade" | Unsupported scale claim |
| "Seamlessly", "effortlessly", "powerful" | Filler adjectives that carry no information |
| "Passionate about", "I'm not just looking for a role" | Cover-letter register; the work should argue for itself |
| "Guru", "ninja", "rockstar" | Unprofessional |
| Exclamation points | Not used in this portfolio |

Also avoid: "utilize" (use "use"), "leverage" as a verb (use "use" or "apply"), "in order to" (use "to").

---

## Register

Plain, direct, technically precise. Short declarative sentences. Concrete nouns.

Write as though explaining the system to a competent peer who has not seen it - enough detail to be checkable, no salesmanship.

```markdown
✅ "A solo operator cannot answer the phone while working on a device. Calls go
   to voicemail, leads go cold, and there is no record of who tried to reach
   the business."

❌ "In today's fast-paced world, businesses simply cannot afford to miss a
   single opportunity to connect with their valued customers."
```

Sentence case for section headings. Title case only for proper nouns and project names.

---

## Section Guidance

| Section | What it must do |
|---------|-----------------|
| **Hero** | State the market position in one line a nontechnical owner understands. No slogans. |
| **Featured project** | `challenge` = the operational problem. `role` = what Nathaniel personally did. `built` = implemented functionality. `evidence` = what a reader could verify in the repo. |
| **Capabilities** | Lead with the service; technologies are supporting proof, never the headline. |
| **Experience** | Action verb + what + scope. No inflated overlapping venture titles. |
| **Earlier work** | One or two sentences. Label experiments accurately. |
| **About** | Concise professional narrative. Do not mention schooling, in-progress degrees, or age. Education lists completed credentials only. |
| **Contact** | Direct and low-friction; address both employers and business owners. |

---

## Punctuation & Encoding

- Use encoding-safe punctuation. Prefer a hyphen surrounded by spaces ( - ) over an em dash in JSON content; avoid smart quotes, ellipsis characters, and non-breaking spaces, which have previously produced mojibake.
- Escape inner quotes properly in JSON (`\"The Vault\"`).
- Middle dot separators (`·`) are used in rendered components, not stored in JSON content.

---

## Formatting Conventions

- **Contact**: nathaniel@leisurelifeinteractive.net · +1 (904) 252-0927 · Jacksonville, FL
- **Dates**: `2024 - Present`, `May 2016 - Jan 2022`
- **External links**: always `target="_blank"` with `rel="noopener noreferrer"`
- **Links must resolve.** Verify a URL returns 200 before adding it. If a demo is not hosted, use `liveUrlNote` instead of shipping a dead link.

---

## Never Include

Personal political opinions · salary expectations · negative comments about past employers · unverified claims or metrics · confidential client information · real customer names, phone numbers, or data from client systems.

**Age signals.** Do not add graduation years, "20+ years of experience" style totals, in-progress degrees, or anything else that invites age inference. Experience entries carry dates because they describe the work; nothing else should.
