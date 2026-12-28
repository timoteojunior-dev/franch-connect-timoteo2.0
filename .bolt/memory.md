# Project memory

## Product intent & audience

- **French Connect**: not a French course but a digital ecosystem built in Mozambique connecting students, teachers, universities, embassies, institutions and organizations to the francophone world via education, technology, cooperation and opportunities.
- Login page must communicate "international platform of opportunities and connections" within ~10 seconds; French-learning is just one entry point.
- User communicates in Portuguese (pt-PT) and expects responses in Portuguese.
- Project imported by the user from their own GitHub repository.
- Vite + React app using Supabase (env vars required at runtime; config must be preserved as-is).

## Brand personality & voice

- Bilingual messaging convention: **French** for slogans, identity and main titles; **Portuguese** for explanations and descriptions.
- Tone: human, inspiring, institutional — welcoming, trustworthy, innovative, community-oriented, with pride of origin ("Né au Mozambique · Ouvert au monde").
- Expects strict workflow: full analysis and impact assessment before changes; only touch code related to the request. In diagnosis phases, no design changes until root cause is identified.
- For incidents: expects a full diagnostic (compile, runtime, Vite server, recent changes, broken imports, load-time exceptions, console errors), then a report with error origin, file, why it happened, and applied solution. Task only considered done when the preview loads normally.
- Values concise, structured post-task summaries: files changed, changes made, risks, confirmation the project still works.
- **Self-review as quality gate**: before closing design tasks, a critical Lead-Product-Designer review against explicit criteria (instant ecosystem perception, visual hierarchy flow, network as identity vs decoration, card clarity without overload, institutional credibility) — with improvements if any criterion fails. Constraints preserved: no changes to architecture, login form, or design system.

## Visual design & UX direction

- **Login left panel** (`src/routes/auth.tsx`), reference image as inspiration only — result must be clearly original to French Connect:
  - Deep blue background; modern minimalist editorial composition; central abstract network illustration (nodes, soft connecting lines, luminous dots) linking Maputo to Paris, Bruxelles, Genève, Montréal, Dakar, Abidjan — no political maps, flags, Eiffel Tower or tourist clichés.
  - Ecosystem card ("ECOSYSTÈME": Francês, Universidades, Professores, Instituições, Oportunidades, Recursos) as a living panel with icons plus institutional synthesis line ("Educação · cooperação · oportunidades"); discreet origin signature at bottom.
  - Brand colors: deep blue primary, white/off-white, small gold accents, red only for attention points. Two type families only.
- Refined via self-review: network as narrative identity — subtle pulsing on nodes/lines, "MAPUTO" as readable visual origin point, improved vertical adaptation; no increase in information density.
- Design quality bar inspired by Stripe, Notion, Linear, Coursera, Campus France (without copying).
- General rule: never alter existing visual style, architecture, folder organization, or project logic unless explicitly asked.
- Accessibility: strong contrast, visible focus, mobile/tablet/desktop support.

## Decisions, constraints & rationale

- Login redesign scope strictly limited to the left panel: login form, auth, backend, routing, right-side components and design system untouched.
- Post-task routine is mandatory: build → auto-fix build errors → fix TypeScript errors → fix ESLint errors → start preview → test functionality → commit to GitHub (only when everything verified working).
- Never publish changes without confirming the project is functional first.
- Formatting-only auto-fixes (Prettier) are acceptable; fast-refresh warnings from UI libraries are known and non-blocking.
- No configured type-check command; TypeScript validation relies on build only.
- **Supabase env access constraint (fixed incident)**: `src/integrations/supabase/client.ts` was reading `import.meta.env` via dynamic bracket access, which Vite does not statically replace — env vars were undefined in the browser, the lazy client proxy threw on `supabase.auth` access (via `src/lib/auth.ts`), and the preview showed "This page didn't load". Fix: static property access (`import.meta.env.VITE_...`) in that client file. Rule of thumb: always use static `import.meta.env.X` access for client env vars in this Vite project.
- GitHub sync via Bolt: Bolt auto-commits working changes and polls the repo every 30s; local folder is not a Git repo — commits managed by Bolt platform. If sync fails, reauthorize via Configure the GitHub App in the Bolt UI; earlier failure was an inactive GitHub link, not a plan limitation.

## Open questions & assumptions

- Whether the network/ecosystem visual language should extend to other pages (e.g., after login) is undecided — only the login left panel has been updated.
- Pending: user's visual confirmation of the self-review refinements (network animation, Maputo origin emphasis, card synthesis line); earlier session had no interactive preview.
- Assume the user has (or will) reactivate the Bolt↔GitHub connection; confirm sync works before relying on auto-commits.