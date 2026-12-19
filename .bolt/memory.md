# Project memory

## Product intent & audience

- Website for "Hygiène de Lourcq" (HDL) — portfolio/image-gallery style site with hero/logo imagery and a quote request form.
- Published at `https://hygienedelourcq.bolt.host` — canonical domain (user explicitly corrected it).

## Brand personality & voice

- Not yet established; no explicit brand guidance available.

## Visual design & UX direction

- Features observed: image gallery, hero/logo images, quote form (fields: name, phone, email, city, problem type, message), and a footer section « Le site sur votre mobile » with a QR code linking to the site URL.
- No explicit design system, palette, or typography decisions recorded yet.

## Decisions, constraints & rationale

- Stack: Vite + React with TanStack Start / TanStack Router (`@tanstack/start-plugin-core`, `dist/client` publish directory); pnpm; deployed on Netlify via `netlify.toml` (`vite build`).
- Past deployment failure: `src` folder was missing (source only existed inside `versionfinalHDL.zip`); fixed by extracting the zip to project root.
- Quote form now submits via Web3Forms: the user supplied a Web3Forms access key, which is stored in the client code (key is intentionally public-facing; it only authorizes submissions). Email address: securely held in Web3Forms dashboard, not in memory.
- Netlify Forms integration was removed from the form (attributes and hidden field) — it only works on Netlify-hosted sites with the service enabled, which caused silently lost submissions.
- Web3Forms anti-bot protection blocks server-side/terminal test requests (403) but allows browser submissions; end-to-end testing must be done by the user in a real browser.
- QR code regenerated to point to the canonical URL; site link references updated. An earlier edit was lost (not persisted) and had to be redone — verify edits persist across turns.
- A temporary tool previously added was removed per user intent.

## Open questions & assumptions

- Assumption: all current site source lives at the repo root after the zip extraction; verify no stale duplicates remain.
- Unverified: form submission works end-to-end in a browser (server test blocked by Web3Forms anti-bot). User must test after republishing.
- Recipient email for Web3Forms submissions is configured in the user's Web3Forms dashboard; confirm it is correct if emails don't arrive.
- No confirmed audience, language, or accessibility requirements yet.