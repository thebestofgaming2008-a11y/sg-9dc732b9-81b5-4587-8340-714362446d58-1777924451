---
title: Customer account workspace
status: in_progress
priority: high
type: feature
tags:
  - account
  - profile
  - orders
  - addresses
created_by: agent
created_at: 2026-05-01T21:16:21Z
position: 3
---

## Notes
The current account page in `src/pages/Account.tsx` shows a hard-coded customer name, fake orders, and a demo address. The schema already contains `profiles`, `orders`, `addresses`, and `wishlists`, so this task turns the account area into a real signed-in customer workspace that reads only the owner’s data and presents useful empty/loading states.

## Checklist
- [ ] Signed-in overview with real profile details, recent orders, default address summary, and wishlist summary instead of the current demo customer content
- [ ] Orders area showing order number, placed date, payment state, fulfillment state, total, and track-order handoff for customer-owned orders
- [ ] Address management with default-address labeling, billing and shipping cues, and clear empty-state guidance when the customer has no saved addresses
- [ ] Profile section with editable contact basics, preferred currency and language when available, and clear sign-out behavior
- [ ] Helpful loading, empty, and unauthenticated states that guide the customer without exposing another user’s data or showing raw errors

## Acceptance
Signed-in customers see their own profile, addresses, wishlist summary, and orders instead of demo placeholders.
Unauthenticated visitors are guided into the correct account flow.
Order and address information stays scoped to the current customer only.