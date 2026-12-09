# Project memory

## Product intent & audience

- Vite + React app using Supabase (env vars configured and required at runtime); actual product/domain purpose still not fully known.
- User communicates in Portuguese (pt-PT) and expects responses in Portuguese.
- Project was imported by the user from their own GitHub repository.

## Brand personality & voice

- Expects a strict workflow: full project analysis and impact assessment before changes; only touch code related to the request.
- Values concise, structured summaries after each task: files changed, changes made, possible risks, confirmation the project still works.
- Asks precise, verification-oriented questions about platform capabilities (e.g., GitHub integration); expects clear, sourced answers.

## Visual design & UX direction

- Design is fixed: never alter existing visual style, architecture, folder organization, or project logic unless explicitly asked.

## Decisions, constraints & rationale

- Post-task routine is mandatory: build → auto-fix build errors → fix TypeScript errors → fix ESLint errors → start preview → test functionality → commit to GitHub (only when everything verified working).
- Never publish changes without confirming the project is functional first.
- Formatting-only auto-fixes (Prettier) are acceptable and not treated as code changes; fast-refresh warnings from UI libraries are known and non-blocking.
- GitHub sync via Bolt is expected: Bolt auto-commits working changes and polls the repo every 30s. The local work folder is not a Git repo — commits are managed by the Bolt platform, not in-session. If sync fails, the user should reauthorize via Configure the GitHub App in the Bolt UI; no plan upgrade needed.
- Earlier commit failure was due to the GitHub link not being active in Bolt, not a plan limitation; user was given steps to reconnect.

## Open questions & assumptions

- Product/domain purpose still unknown; assume requests will involve running/verifying the app.
- Assume Supabase env config must be preserved as-is.
- Assume the user has (or will) reactivate the Bolt↔GitHub connection; confirm sync works before relying on auto-commits.