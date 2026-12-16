# Product Requirements Document — Thrift Heaven (Toko Thrifting)

## 1. Overview

Thrift Heaven is a curated secondhand fashion storefront web application. It currently operates as a **Frontend-Only Showcase** with clear `TODO(BE)` boundaries so backend APIs can be connected later without restructuring UI components.

## 2. Pages & Core User Flows

| Route | Purpose | Key Features |
|---|---|---|
| `/` | Home storefront | Hero search (navigates to `/product?q=`), brand marquee, store purpose, ordering steps, top products preview, customer testimonial slider, newsletter signup |
| `/about` | Brand story | Hero banner, vision/mission/stylists cards, store overview metrics |
| `/product` | Product catalog | Product hero, live search & category filter (`All`, `Shoes`, `Tops`, `Headwear`, `Bottoms`, `Outerwear`), product cards with price/size/condition/rating, empty state |
| `/review` | Customer reviews | Rating summary, review cards grid, interactive review submission form (local state + `TODO(BE)`) |
| `/contact` | Customer support | Store contact details, hours, social links, interactive inquiry form with validation (local state + `TODO(BE)`) |
| `*` | Not found | Clear 404 message with link back to `/` |

## 3. Non-Functional Requirements

- Preserve the existing Thrift Heaven warm brown/orange palette (`--first`, `--link`, `--vintage`) via CSS tokens in `src/index.css`.
- Semantic HTML, keyboard accessibility (`focus-visible`, `aria-label`, `<label>`), and `prefers-reduced-motion` support.
- Clean separation between static/mock data (`src/constants/`), layout (`src/components/layout/`), feature sections (`src/components/*/`), routes (`src/routes/`), and thin page views (`src/pages/`).
