# DEVIL E SPORTS

Phase 1 foundation and visual design prototype for an esports tournament platform.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` creates a production build; `npm start` serves it.

## Current scope

This phase provides a responsive public landing page, brand styling, tournament showcase cards, and a mobile layout. Tournament content and metrics are illustrative design content only. No registrations, payments, admin or player accounts, match results, or operational records are created. The footer marks the site as a demo.

## Structure

- `app/layout.tsx` — document metadata and root layout
- `app/page.tsx` — landing page sections and illustrative event cards
- `app/globals.css` — typography, color tokens, components, responsive styling
- `next.config.ts` — Next.js configuration

Remote Unsplash images and Google Fonts are used for the visual prototype and require network access to load. No secrets or credentials are configured.

