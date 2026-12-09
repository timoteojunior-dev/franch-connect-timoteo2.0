# Project memory

## Product intent & audience

- Vite + React project; user focus is on keeping the app runnable and unchanged rather than adding features.
- User communicates in Portuguese (pt-PT) and expects responses in Portuguese.

## Brand personality & voice

- User values a strict verification workflow: analyze structure first, fix only what blocks startup, and report concisely (success/errors/changes made).

## Visual design & UX direction

- Explicit constraint from user: do not alter existing functionality or design; design is treated as fixed.

## Decisions, constraints & rationale

- Startup-verification workflow: analyze project structure → install dependencies → build → confirm preview runs, before making any other changes.
- Changes must be minimal: only what's needed to make the preview work; report exactly what was touched.
- Dependencies were missing and had to be installed; no code changes were needed to compile successfully.

## Open questions & assumptions

- Actual product/domain purpose of the app is not yet known.
- Assume future requests may involve running/verifying the app; preserve the "don't change design or functionality unless asked" constraint.