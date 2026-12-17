# Project memory

## Product intent & audience

- Website for an image gallery / portfolio-style site ("HDL") with a hero/logo imagery section and a quote request form.

## Brand personality & voice

- Not yet established; no explicit brand guidance available.

## Visual design & UX direction

- Features observed in the codebase: image gallery, hero/logo images, quote form.
- No explicit design system, palette, or typography decisions recorded yet.

## Decisions, constraints & rationale

- Stack: Vite + React with TanStack Start / TanStack Router (uses `@tanstack/start-plugin-core`, `dist/client` publish directory).
- Deployed on Netlify via `netlify.toml` (build command `vite build`, production context); package manager is pnpm.
- Deployment failure root cause: the `src` folder was missing from the repo — the full site source only existed inside `versionfinalHDL.zip` in the project root, so the router entry could not be resolved.
- Fix applied: extracted `versionfinalHDL.zip` into the project root; verified `vite build` and the type check pass. User should retry the Netlify deployment.

## Open questions & assumptions

- Assumption: all current site source now lives at the repo root after the zip extraction; verify no stale or conflicting duplicates remain.
- Unknown whether quote form submits to a backend/service or is client-only.
- No confirmed audience, language, or accessibility requirements yet.