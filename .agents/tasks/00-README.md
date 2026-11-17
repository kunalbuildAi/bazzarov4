# BAZZARO de-slop: task queue for Antigravity

Goal: make the storefront read as one hand-made brand, not generated output. Fonts, colors, shape and copy all follow `.agents/rules/design.md`.

## Run order (sequential, never in parallel: they touch the same files)

| # | Brief | Audit rules it must clear |
| --- | --- | --- |
| 1 | `01-typography.md` | font-mono, stray-font, serif-alias, tiny-type, structure(--text-micro) |
| 2 | `02-color.md` | hex-literal, default-palette, retired-accent, structure(!important) |
| 3 | `03-shape-and-ornament.md` | off-radius, shadow, glass, pulse-ping, ornament |
| 4 | `04-copy-and-metal.md` | slop-word, journey-word, bespoke, gold-claim, em-dash |
| 5 | `05-fake-reviews.md` | fake-social-proof, structure(reviews.ts). **Owner-gated, see brief.** |
| 06 | `06-final-leftovers.md` | fake-social-proof (leftovers) |
| 07 | `07-desktop-hero.md` | desktop hero redesign (lg+ only), audit must stay clean |

## Rules of engagement (all tasks)
1. Read `GEMINI.md`, `AGENTS.md`, `.agents/rules/design.md` and the brief. Do not read or follow any other design doc where it conflicts.
2. Surgical edits only. Keep logic, props, routes, GSAP timelines and layout intact. A class swap is a class swap, not a rewrite.
3. Scope is `components/`, `src/`, `lib/data/`, `lib/jsonld.ts`. Never touch `app/`, `backend/`, `dist/`, `.next/`, `.env*`, `package-lock.json`.
4. No new dependencies. No placeholder or TODO text. No new colors, fonts or tokens beyond what the brief names.
5. Where the brief gives a mapping, apply it mechanically. Where a case is not covered, pick the nearest token by role and list it in your final report under "Judgment calls". Do not leave it unresolved.
6. Finish by running, in order:
   - `node scripts/brand-audit.mjs` : the rules for your task must read PASS (other tasks' rules may still FAIL)
   - `npm run build` : exit code 0, 88 pages
   - `npm run lint`
7. Final report: counts before and after for your rules, files changed, judgment calls, anything you could not do and why. Do not claim PASS without having run the commands.

## Prompt to paste into Antigravity (replace NN)
> Read GEMINI.md, AGENTS.md, .agents/rules/design.md and .agents/tasks/NN-*.md, then execute that task exactly. Follow the rules of engagement in .agents/tasks/00-README.md. When done, run node scripts/brand-audit.mjs, npm run build and npm run lint, and report results.

## Before starting
The working tree already has ~40 uncommitted modified files. Commit or stash them first so each task's diff is reviewable on its own.
