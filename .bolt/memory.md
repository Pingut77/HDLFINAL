# Project memory

## Product intent & audience

- Website for "Hygiène de Lourcq" (HDL) — portfolio/image-gallery style site with hero/logo imagery and a quote request form.
- Published at `https://hygienedelourcq.bolt.host` — canonical domain (user explicitly corrected it).
- User communicates in French; site content is French.

## Brand personality & voice

- Not yet established; no explicit brand guidance available.

## Visual design & UX direction

- Features observed: image gallery, hero/logo images, quote form (fields: name, phone, email, city, problem type, message), and a footer section « Le site sur votre mobile » with a QR code linking to the site URL.
- No explicit design system, palette, or typography decisions recorded yet.

## Decisions, constraints & rationale

- Stack: Vite + React with TanStack Start / TanStack Router (`@tanstack/start-plugin-core`, `dist/client` publish directory); pnpm; deployed on Netlify via `netlify.toml` (`vite build`).
- Past deployment failure: `src` folder was missing (source only existed inside `versionfinalHDL.zip`); fixed by extracting the zip to project root.
- Quote form submits via Web3Forms: an access key is stored in the client code (intentionally public-facing; it only authorizes submissions). Keep only a reference to its presence, never the key value itself, in memory or chat. Recipient email lives in the Web3Forms dashboard, not in the code.
- Netlify Forms integration was removed from the form (attributes and hidden field) — it only works on Netlify-hosted sites with the service enabled, which caused silently lost submissions.
- Web3Forms anti-bot protection blocks server-side/terminal test requests (403) but allows browser submissions; end-to-end testing must be done by the user in a real browser.
- QR code regenerated to point to the canonical URL; site link references updated.
- Recurring issue: project restorations from version history have twice reverted fixes (Web3Forms key disappeared from the code, earlier QR edit lost). After any user restoration, re-verify the form key, QR code, and other recent edits are still in place.
- Corrupted dependencies in `node_modules` broke the dev server (lru-cache failure); fixed by clean reinstall.
- User publishes the site themselves via Bolt's Publish button; assistant does not publish.
- A temporary tool previously added was removed per user intent.

## Open questions & assumptions

- Assumption: all current site source lives at the repo root after the zip extraction; verify no stale duplicates remain.
- Unverified: form submission works end-to-end in a browser (server test blocked by Web3Forms anti-bot). User must fill the form after publishing; check spam folder.
- If emails don't arrive, suspect the Web3Forms dashboard (key active? correct recipient address?) rather than the site code.
- No confirmed audience, language, or accessibility requirements yet.