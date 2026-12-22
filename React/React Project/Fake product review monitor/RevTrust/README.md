# RevTrust — Review Intelligence Frontend

RevTrust is a React + Vite frontend prototype for organizing product review datasets, monitoring product watchlists and reviewing suspicious review signals.

## Run locally

1. Install Node.js (LTS).
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Demo sign-in

- Customer: `customer@revtrust.demo`
- Admin: `admin@revtrust.demo`
- Moderator: `moderator@revtrust.demo`
- Password for all demo accounts: `demo123`

You can also register a local customer account.

## Main routes

- `/customer/monitoring` — default customer landing page (no charts or overview dashboard)
- `/customer/product-analyzer` — add Amazon / Flipkart product URLs
- `/customer/csv-upload` — import review CSV data
- `/customer/review-intelligence` — review risk signals
- `/customer/ai-assistant` — guided review-intelligence workspace
- `/customer/marketplace-comparison` — marketplace comparison workspace
- `/customer/review-insights` — customer theme and sentiment workspace
- `/customer/pattern-explorer` — repeated text and rating pattern workspace
- `/customer/notifications` — alert workspace
- `/customer/analysis-history` — previous analysis workspace
- `/admin` — admin workspace, with monitoring, investigation queue, detection insights, user management, audit logs and system analytics routes
- `/moderator` — moderator workspace, with assigned investigations and investigation details routes

## Current implementation notes

- Frontend only: React, React Router, Tailwind CSS and browser `localStorage`.
- CSV import works locally; imported rows are stored in this browser.
- Product URLs are saved as records. The app does **not** scrape or fetch live Amazon / Flipkart reviews. Use permitted CSV exports or other authorized data sources.
- Review risk and sentiment indicators are demo rule-based examples, not a trained AI model and not proof of fake reviews.
- Login, registration and role navigation are prototype-only. Do not use real passwords or sensitive information.
- Services and context folders are separated so a future Node.js / Express / MongoDB API can replace browser storage.

## Project structure

- `src/components` — reusable interface components
- `src/pages` — customer, admin, moderator and authentication pages
- `src/layouts` — shared role and authentication layouts
- `src/context` — shared React state contexts
- `src/services` — browser storage and data service layer
- `src/utils` — validators, review analysis and formatters
- `src/data` — demo records and navigation definitions
- `src/routes` — route definitions and route guards

## RevTrust Slate + Indigo Theme

The customer welcome screen uses the approved Slate + Indigo visual direction:
- 60% base: Soft Slate `#F5F6FA`
- 30% supporting surfaces/sidebar: Deep Slate `#252D48`
- 10% accent: Indigo `#46558B`
- Gradient accent: `#46558B` to `#7185C1`

The welcome screen is the customer entry page. It uses a left sidebar, a welcome hero, feature explanations, supported marketplace information, and a clear product-analysis action. The top header has been removed from the application shell.

Install dependencies with `npm install`, then start with `npm run dev`.
