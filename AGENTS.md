<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

- Use semantic global theme tokens and the shared theme toggle for all visual styling, so light and dark modes remain consistent across every route.
- Use a shared FuturePage for planned areas with separate authenticated leaf routes; this keeps unavailable features honest and navigation consistent.
- Derive visible content totals from curriculum exports rather than marketing constants so counts remain accurate as lessons change.

## Advanced development rules (user brief, Oct 2026)

- Preserve finished features; improve incrementally in verifiable stages instead of rewriting working components — protects completed work.
- Organize all content by CEFR levels (A1–C2); every lesson carries objectives, explanations, examples, practice, correction, feedback and assessment — pedagogical completeness.
- Never certify an official proficiency level from a simple quiz; the diagnostic test only recommends where to start.
- Wrong answers get pedagogical feedback and a chance to retry; rewards must reward learning, not just speed.
- Roles (student, teacher, admin) each get their own areas with proper permissions and personal-data protection; roles live in protected tables, never user-editable metadata.
- Client- and server-side validation; never expose secrets or present invented results as real data; respect copyright of exam materials.
- Before declaring any module done: verify main flows, correct/incorrect/empty states, persistence, mobile and desktop navigation; fix and retest.
- A feature is "complete" only when implemented, integrated and tested; name external dependencies explicitly instead of shipping visual prototypes.
- After each stage, report: features built, content created, tests run and results, errors fixed, remaining limitations, recommended next step.
- Keyboard navigation, adequate contrast, fast loading on slow connections, and clear controls for audio, animation and visual preferences.
- Store privileged roles in `public.user_roles`; promote or revoke roles only through security-definer database functions that verify the caller, so client-side edits cannot escalate privileges.
- Keep `/admin` in the authenticated route tree and authorize it through a database-verified Super Administrator role; RLS and privileged RPC checks protect data/actions even when a URL is called directly.
- Separate account setup, application review, role changes, suspensions, and payment authorization into database-enforced RPCs; route guards are UX only and must never be the sole authorization boundary.
- The platform owner's identity must come from verified account data, and a protected owner role must not be assignable or removable through public signup metadata.
- Keep account-specific browser progress namespaced by authenticated user ID and store profile photos in private, owner-scoped storage to prevent cross-account leakage.
