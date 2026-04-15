# AGENTS.md

## Repo Mission
- This repository is the planning foundation for `Street to Empire`.
- Current focus: `Chapter 1: Zed Hustle: Chibolya Rise`.
- Treat the project as brand-new and starting from zero.

## Current Phase
- Planning mode only until the user explicitly approves a build phase.
- Allowed work in this phase:
  - create and refine planning docs
  - align system boundaries
  - define content frameworks
  - capture assumptions and open questions
- Not allowed in this phase:
  - gameplay code
  - UI code
  - PWA implementation
  - Unity implementation
  - final art
  - Unity assets

## File Guardrails
- Prefer touching only `docs/*.md` and this file during planning.
- If a request would create runtime code or assets, pause and ask for approval to change phase.
- Do not invent an existing codebase, backend, art pipeline, or live-ops stack.

## Creative Guardrails
- Keep the game Zambia-rooted, realistic, relatable, and exciting.
- Use simple English with light local flavor.
- Avoid heavy slang that blocks understanding for broader audiences.
- Do not turn the experience into text-only play; prefer icon-led interaction and visual cues.
- Keep the tone grounded: pressure, hustle, pride, setbacks, recovery, and growth.
- Do not glamorize harm, exploitation, or caricatures of low-income communities.

## Product Guardrails
- Design mobile-first for low-to-mid Android devices.
- Optimize for low-data use, short sessions, and readable one-thumb play.
- Treat the lightweight PWA as the first shipping layer.
- Treat Unity as a premium expansion layer, not the source of truth.
- Keep all planning expandable across districts, characters, storylines, progression, and sponsor placements.

## Reasoning Rules
- Start from first principles, not from assumed templates.
- Mark assumptions clearly when facts are not locked.
- Prefer systems that can scale without rewriting core IDs or content types.
- Keep simulation and progression logic conceptually separate from presentation.
- Prefer reusable structures over one-off chapter gimmicks.
- Choose the simpler structure when two options serve the same player outcome.

## Writing Rules
- Every planning file should have:
  - a clear purpose
  - section headings
  - decisions that are actionable later
- Keep language crisp, practical, and implementation-aware.
- When discussing future build work, describe hooks and boundaries rather than writing code.

## Expansion Rules
- New districts should reuse shared templates before adding special cases.
- New characters should plug into story chains, event categories, and progression ladders.
- Sponsor placements must feel native to the world and never break trust.
- PWA and Unity planning must share stable naming and data concepts.

## Approval Protocol
- If the user asks for a preview before edits, show:
  - proposed folder structure
  - exact diff
  - no file changes until approval
