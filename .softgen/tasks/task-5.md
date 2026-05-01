---
title: Supabase security and cleanup audit
status: in_progress
priority: urgent
type: chore
tags:
  - supabase
  - security
  - storage
  - audit
created_by: agent
created_at: 2026-05-01T21:16:21Z
position: 5
---

## Notes
Fresh schema review shows 24 public tables and several overlapping or dangerously broad policies. High-risk examples already visible in the schema: `user_roles` allows users to insert and update their own roles, `orders` and `order_items` have public-readable paths despite containing customer and operational data, `profiles` has a public-readable path despite storing personal info, `support_messages` and `support_replies` are publicly readable, and `site_settings` is also broadly readable. The cleanup goal is to make the project professional without breaking required commerce flows.
Destructive cleanup is gated: any table drop, bulk delete, or irreversible data removal must happen only after inventory, backup, dependency review, and explicit user confirmation.
This task also covers cost, storage, performance, and misuse risks around the existing saved-folder media setup.

## Checklist
- [ ] Keep, merge, archive, or remove inventory for all current public tables, with special review of overlapping content tables, duplicate read policies, unused operational tables, and any data not connected to storefront, account, checkout, or admin flows
- [ ] RLS hardening that removes public access to profiles, orders, order items, support conversations, site settings, and other private operational data while preserving only the minimum public catalog reads
- [ ] Role model cleanup that removes self-assigned admin paths, preserves or seeds `thebestofgaming2008@gmail.com` as the intended admin identity, and defines a safe staff-role grant process
- [ ] Storage governance for the existing saved folder covering public versus signed URLs, orphaned file detection, naming conventions, file-size expectations, duplication control, and cost-aware media handling
- [ ] Performance and reliability pass covering indexes, overfetch prevention, inactive-product filtering, duplicate data sources, broken image risks, and heavy-query hotspots that would affect speed or usage costs
- [ ] Explicit confirmation checkpoint before any destructive SQL, table drops, bucket cleanups, or bulk data removals

## Acceptance
Sensitive customer and operational data is no longer publicly readable.
Admin role assignment is controlled and auditable instead of self-service.
Any destructive cleanup happens only after backup review and explicit confirmation.