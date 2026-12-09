# Project memory

## Product intent & audience

- Vite + React app using Supabase (env vars for Supabase are configured and required at runtime); actual product/domain purpose still not fully known.
- User communicates in Portuguese (pt-PT) and expects responses in Portuguese.

## Brand personality & voice

- Expects a strict workflow: full project analysis and impact assessment before changes; only touch code related to the request.
- Values concise, structured summaries after each task: files changed, changes made, possible risks, confirmation the project still works.

## Visual design & UX direction

- Design is fixed: never alter existing visual style, architecture, folder organization, or project logic unless explicitly asked.

## Decisions, constraints & rationale

- Post-task routine is mandatory: build → auto-fix build errors → fix TypeScript errors → fix ESLint errors → start preview → test functionality → commit to GitHub (only when everything verified working).
- Never publish changes without confirming the project is functional first.
- Formatting-only auto-fixes (Prettier) are acceptable and not treated as code changes; fast-refresh warnings from UI libraries are known and non-blocking.
- Git commit was not possible: the project folder is not a Git repository and no GitHub connection is configured (offered to help set it up).

## Open questions & assumptions

- Product/domain purpose still unknown; assume requests will involve running/verifying the app.
- Assume Supabase env config must be preserved as-is.
- Whether the user wants Git/GitHub initialized locally remains open.