# InvestoXpert Homepage

Responsive Next.js 16 implementation of the InvestoXpert homepage from the `Investoxpert-Final--Copy-` Figma design (`node-id=0-1`).

## Tech Stack & Versions

- **Node.js**: `v22.14.0` (verified on Windows; `.nvmrc` / Node 22+ recommended)
- **Next.js**: `16.5.3` (App Router, Turbopack)
- **React**: `19.3.1`
- **Styling**: Tailwind CSS `4.3.3` (`@tailwindcss/turbopack` + `@theme` design tokens)
- **Language**: JavaScript only (`.js`), ESLint (`eslint-config-next`)
- **Optimization**: `next/image` and `next/font/google` (`Poppins`, `Inter`, `Manrope`)

## Setup & Scripts

```bash
npm install
npm run dev      # Start local dev server at http://localhost:3000
npm run lint     # Run ESLint checks
npm run build    # Build production bundle (requires network access for Google Fonts on cold build)
npm run start    # Serve production build
```

## Folder Structure

```text
app/
  globals.css          # Tailwind v4 @import and @theme design tokens
  layout.js            # Google Fonts (Poppins, Inter, Manrope) and SEO metadata
  page.js              # Dynamic SSR homepage using `await connection()`
components/
  layout/
    Header.js          # Top bar with brand logo and CTA (Server Component)
    MobileMenu.js      # Keyboard-accessible mobile drawer ("use client")
    Footer.js          # 4-column dark footer (Server Component)
  sections/            # Page sections matching Figma top-to-bottom
  ui/                  # Small shared UI primitives (SectionHeading, ArrowRight)
data/
  homepage.js          # Async server content loader & structured section data
public/
  assets/              # Exported Figma PNGs and SVGs (no remote temporary URLs)
```

## Architecture & Rendering Choices

- **Per-Request SSR (`await connection()`)**: `app/page.js` calls `await connection()` from `next/server` and loads structured content via `await getHomepageData()`. In `next.config.mjs`, `cacheComponents` is set to `false` so Next.js 16 renders `/` dynamically per request (`Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`) instead of static prerendering.
- **Server Components by Default**: Layout and static sections (`Header`, `TrustedDevelopers`, `ExploreMarkets`, `AwardsSection`, `ConsultationBanner`, `WhyInvestoxpert`, `OurPresence`, `InvestmentJourney`, `WhatWeStandFor`, `ConnectionBanner`, `FaqSection`, `Footer`) render purely on the server with zero client JS.
- **Targeted Client Islands (`"use client"`)**: Only interactive widgets ship client code—`MobileMenu`, `HeroSearchBar` (Buy/Rent/AI tabs, property type selector, search jump), `FeaturedProjectsSection` (city selector & category filter pills), `MarketIntelligenceSection` (insight carousel arrows), `VideoTestimonialsSection` (story switcher & dots), `EventsSection` (event carousel next control), and `FaqAccordion` (expandable Q&A rows).

## Design Approach, Assumptions & Known Gaps

- **Responsive Breakpoints (`360px`, `768px`, `1024px`, `1440px`)**: Figma provides only the `1440px` desktop frame (`1:12437`). Padding (`160px` on desktop) and multi-column grids (`4` and `5` columns) were adapted sensibly across `360px` (1 column + mobile drawer), `768px` (2–3 columns), and `1024px` (2–3 columns with `48px` horizontal padding) with zero horizontal overflow.
- **Copy Corrections**: Minor spelling typos present in the Figma layer text (`"Resendential"` → `"Residential"`, `"Procession"` → `"Possession"`, `"Click heer To View All"` → `"Click Here To View All"`, `"YOUR JOURNEY START HERE"` → `"YOUR JOURNEY STARTS HERE"`) were corrected in `data/homepage.js`.
- **Composite Banner & Vector Fragments**:
  - The Consultation Banner (`1:15576`) in Figma exported as a flattened PNG with baked-in text; to preserve accessibility and responsive scaling across mobile/tablet widths, the exported asset is blurred as an atmospheric backdrop beneath crisp semantic HTML copy and an interactive CTA button.
  - The Oberoi Realty wordmark in `TrustedDevelopers` (`1:12684`) is composed of 16 separate vector paths in Figma and is rendered cleanly as styled text alongside the exported partner SVGs.
- **Figma MCP Rate-Limit Note**: The Starter-plan Figma MCP call limit was reached on the final `Footer` node (`1:17512`); the Footer layout, copy, and colors were built directly from the captured full-page Figma screenshot (`homepage_full.png`) and the complete Figma XML metadata already retrieved for `1:17512`.
- **Interactive Placeholders**: Search submission, "View All" links, "Book Appointment", and "Watch All Stories" either filter/cycle client state on the homepage or anchor smoothly to `#projects` / `#contact` since backend property search and booking routes are out of scope for this homepage deliverable.
