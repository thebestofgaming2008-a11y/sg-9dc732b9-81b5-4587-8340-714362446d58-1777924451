---
title: Header navigation
status: in_progress
priority: high
type: feature
tags:
  - header
  - navigation
  - search
  - mobile
created_by: agent
created_at: 2026-05-01T21:16:21Z
position: 2
---

## Notes
The current header already includes a notice bar, search, category links, a books dropdown, wishlist/account/cart icons, and a mobile drawer in `src/components/layout/SiteHeader.tsx`, but it still needs cleaner hierarchy, stronger mobile behavior, and more polished interaction states. This task is a focused UX pass on the site chrome so the storefront feels immediately more professional without changing the core route structure.

## Checklist
- [ ] Cleaner header hierarchy with a more disciplined top notice bar, better logo and search balance, and clearer emphasis on Shop, Books, Track order, Account, Wishlist, and Cart actions on desktop and mobile
- [ ] Accessible books and category navigation with visible active states, keyboard-friendly dropdown behavior, and better grouping between catalog links and customer utilities
- [ ] Search experience with strong focus visibility, empty-query handling, responsive sizing, and clear submit behavior that does not crowd the action icons on smaller screens
- [ ] Mobile drawer with reliable close behavior on escape, overlay tap, and navigation, plus improved spacing, touch targets, and scroll containment
- [ ] Cart, wishlist, and account indicators that remain readable and aligned at zero and non-zero counts across compact screen widths

## Acceptance
The header feels cleaner and easier to use on both mobile and desktop.
Dropdown, drawer, and search interactions are keyboard-friendly and visually clear.
Customers can move between catalog, account, wishlist, and cart actions without cramped or confusing states.