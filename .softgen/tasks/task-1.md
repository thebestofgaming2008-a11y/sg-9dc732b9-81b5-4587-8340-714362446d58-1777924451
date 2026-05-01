---
title: Live catalog foundation
status: in_progress
priority: urgent
type: feature
tags:
  - supabase
  - catalog
  - storefront
  - design-system
created_by: agent
created_at: 2026-05-01T21:16:21Z
position: 1
---

## Notes
The current storefront still reads demo catalog content from `src/data/products.ts`, while the user confirmed that the real catalog already lives in the Supabase `products` table and product images already exist in a saved folder on Supabase Storage. This task replaces demo product content across customer-facing commerce surfaces and establishes the shared visual system used by the refreshed header, account, and admin areas.
Assumption: keep the existing saved folder and current product image URL pattern unless the storage audit proves that a safer normalized media structure is required.
Constraint: preserve the current browsing flow and make inactive, missing, or incomplete product records fail gracefully instead of rendering broken pages.

## Checklist
- [ ] Shared visual system with ivory-parchment storefront surfaces, deep emerald primary actions, burnished-gold highlights, EB Garamond headings, IBM Plex Sans body text, and consistent 12px/16px corner rules across storefront and dashboard surfaces
- [ ] Live product catalog on home, shop, category, and product-detail surfaces using the existing database fields for names, pricing, sale pricing, badges, stock state, cover images, galleries, and active or featured flags
- [ ] Category and subject browsing derived from stored product and category data so customer navigation no longer depends on the local demo list
- [ ] Product media handling that reads existing Supabase image links from the saved folder and falls back cleanly when a record is missing a cover image or gallery image
- [ ] Loading, empty, unavailable-product, and inactive-product states that keep catalog pages usable even when Supabase records are incomplete or intentionally hidden

## Acceptance
Customer-facing catalog content matches Supabase records instead of demo constants.
Products with saved-folder images render correctly on list and detail surfaces.
Inactive or missing products do not produce broken navigation or broken detail pages.