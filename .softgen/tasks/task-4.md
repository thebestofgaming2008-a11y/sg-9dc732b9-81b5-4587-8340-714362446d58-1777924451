---
title: Admin operations workspace
status: in_progress
priority: high
type: feature
tags:
  - admin
  - dashboard
  - products
  - orders
created_by: agent
created_at: 2026-05-01T21:16:21Z
position: 4
---

## Notes
The current admin screen in `src/pages/Admin.tsx` uses placeholder metrics and slices the local demo catalog instead of live commerce data. The user specified that `thebestofgaming2008@gmail.com` is the admin email and that product images already exist as links in an existing saved folder on Supabase Storage. This task turns the admin area into a professional operational workspace while locking access down to legitimate admins only.

## Checklist
- [ ] Admin access restricted to the account tied to `thebestofgaming2008@gmail.com` plus any future explicitly assigned staff roles, with no self-service promotion path
- [ ] Dashboard with live revenue, order, customer, and product metrics plus recent orders and low-stock or pending-payment highlights sourced from existing commerce data
- [ ] Product management view with searchable catalog rows, active or inactive state, price and stock essentials, and support for the existing saved-folder image links already uploaded to Supabase Storage
- [ ] Order management view with customer summary, payment status, fulfillment status, tracking details, and internal notes visible only to admins
- [ ] Professional loading, empty, and error states with clearer information architecture than the current placeholder tab layout

## Acceptance
Non-admin users cannot access admin data or admin actions.
Admin users see live products and orders instead of demo metrics and demo catalog rows.
Existing saved-folder product images remain usable and manageable in the admin workflow.