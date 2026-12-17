# Project memory

## Product intent & audience

- Website for "Hygiène de Lourcq" (HDL) — portfolio/image-gallery style site with hero/logo imagery and a quote request form.
- Site is published at `https://hygienedelourcq.bolt.host` — this is the canonical/new domain name (user explicitly corrected it; an older URL was wrong).

## Brand personality & voice

- Not yet established; no explicit brand guidance available.

## Visual design & UX direction

- Features observed: image gallery, hero/logo images, quote form, and a footer section « Le site sur votre mobile » containing a QR code linking to the site URL.
- No explicit design system, palette, or typography decisions recorded yet.

## Decisions, constraints & rationale

- Stack: Vite + React with TanStack Start / TanStack Router (`@tanstack/start-plugin-core`, `dist/client` publish directory); pnpm; deployed on Netlify via `netlify.toml` (`vite build`).
- Past deployment failure: `src` folder was missing (source only existed inside `versionfinalHDL.zip`); fixed by extracting the zip to project root; build and type check pass.
- QR code in the mobile section was regenerated to point to `https://hygienedelourcq.bolt.host`; the site link/address references were updated accordingly. An earlier attempt at this change was lost (not persisted) and had to be redone — verify edits persist across turns.
- The temporary tool previously added was removed per user intent.

## Open questions & assumptions

- Assumption: all current site source lives at the repo root after the zip extraction; verify no stale duplicates remain.
- Unknown whether the quote form submits to a backend/service or is client-only.
- No confirmed audience, language, or accessibility requirements yet.