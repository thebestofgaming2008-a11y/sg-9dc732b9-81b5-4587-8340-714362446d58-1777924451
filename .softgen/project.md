## Vision
Hurayrah Essentials is a premium Islamic bookseller and modest-lifestyle shop for customers in India and international buyers.
This build replaces demo commerce content with Supabase-backed catalog, account, and admin operations while tightening security and cleanup around the existing database and storage setup.

## Design
--primary: 158 55% 20% (deep emerald) for primary actions, active states, and trusted admin highlights; never as a full-page dashboard background
--background: 42 38% 96% (ivory parchment) for storefront, account, and content surfaces
--foreground: 160 18% 12% (ink green-black) for all primary text, icons, and table labels
--accent: 42 70% 38% (burnished gold) for badges, dividers, ratings, and restrained emphasis; not for long body text
--muted: 45 22% 88% (tea parchment) for secondary panels, filters, table headers, and empty states
Headings: EB Garamond 600/700. Body: IBM Plex Sans 400/500/600 with tabular numbers for prices, order IDs, and admin metrics.
Style direction: Qur'an-edge gilding meets contemporary bookseller utility — warm parchment storefront, disciplined emerald chrome, sharp admin tables, medium density, restrained motion, 12px/16px radius system.

## Features
- Live catalog, categories, orders, profiles, addresses, and admin media flow sourced from the existing Supabase `products` table and the existing Storage saved folder
- Refined header/navigation/search, professional customer account experience, and a real admin workspace instead of placeholder data
- Security-first Supabase refinement: role hardening, storage governance, keep/merge/remove audit, backup-first cleanup, and protection against data leaks, excess cost, and performance regressions