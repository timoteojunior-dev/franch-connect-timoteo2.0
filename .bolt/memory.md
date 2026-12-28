# Project memory

## Product intent & audience

- **French Connect**: not a French course but a digital ecosystem built in Mozambique connecting students, teachers, universities, embassies, institutions and organizations to the francophone world via education, technology, cooperation and opportunities.
- Login page must communicate "international platform of opportunities and connections" within ~10 seconds; French-learning is just one entry point.
- User communicates in Portuguese (pt-PT) and expects responses in Portuguese.
- Project imported by the user from their own GitHub repository.
- Vite + React app using Supabase (env vars configured and required at runtime).

## Brand personality & voice

- Bilingual messaging convention: **French** for slogans, identity and main titles; **Portuguese** for explanations and descriptions.
- Tone: human, inspiring, institutional — welcoming, trustworthy, innovative, community-oriented, with pride of origin ("Né au Mozambique · Ouvert au monde").
- Expects strict workflow: full analysis and impact assessment before changes; only touch code related to the request.
- Values concise, structured post-task summaries: files changed, changes made, risks, confirmation the project still works.
- Asks precise, verification-oriented questions; expects clear, sourced answers.

## Visual design & UX direction

- **Login left panel redesigned** (in `src/routes/auth.tsx`) per a reference image used as inspiration only — result must be clearly original to French Connect:
  - Deep blue background; modern minimalist editorial composition; central abstract network illustration (nodes, soft connecting lines, small luminous dots) linking Maputo to Paris, Bruxelles, Genève, Montréal, Dakar, Abidjan — no political maps, no flags, no Eiffel Tower or tourist clichés.
  - Ecosystem card ("ECOSYSTÈME": Francês, Universidades, Professores, Instituições, Oportunidades, Recursos) as a living panel, not a list; discreet origin signature at bottom.
  - Brand colors preserved: deep blue primary, white/off-white, small gold accents, red only for attention points.
  - Two type families only; discrete animations (node pulsing, slow line motion, subtle card float).
- Design quality bar inspired by Stripe, Notion, Linear, Coursera, Campus France (without copying).
- General rule: never alter existing visual style, architecture, folder organization, or project logic unless explicitly asked.
- Accessibility required: strong contrast, visible focus, mobile/tablet/desktop support.

## Decisions, constraints & rationale

- Login redesign scope was strictly limited to the left panel: login form, auth, backend, routing, right-side components and design system untouched.
- Post-task routine is mandatory: build → auto-fix build errors → fix TypeScript errors → fix ESLint errors → start preview → test functionality → commit to GitHub (only when everything verified working).
- Never publish changes without confirming the project is functional first.
- Formatting-only auto-fixes (Prettier) are acceptable and not treated as code changes; fast-refresh warnings from UI libraries are known and non-blocking.
- The project has no configured type-check command; TypeScript validation relies on build only.
- GitHub sync via Bolt is expected: Bolt auto-commits working changes and polls the repo every 30s. The local work folder is not a Git repo — commits are managed by the Bolt platform. If sync fails, reauthorize via Configure the GitHub App in the Bolt UI; earlier commit failure was due to inactive GitHub link, not a plan limitation.

## Open questions & assumptions

- Assume Supabase env config must be preserved as-is.
- Assume the user has (or will) reactivate the Bolt↔GitHub connection; confirm sync works before relying on auto-commits.
- Whether the network/ecosystem visual language should extend to other pages (e.g., after login) is undecided — only the login left panel has been updated so far.