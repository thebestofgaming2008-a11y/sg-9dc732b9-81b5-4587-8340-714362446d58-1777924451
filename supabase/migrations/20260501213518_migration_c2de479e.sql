begin;

create or replace function public.uid()
returns uuid
language sql
stable
as $$
  select auth.uid();
$$;

insert into public.user_roles (user_id, role, granted_by)
select u.id, 'super_admin'::public.user_role, u.id
from auth.users as u
where lower(u.email) = 'thebestofgaming2008@gmail.com'
on conflict (user_id, role) do nothing;

drop policy if exists "Users can insert own role" on public.user_roles;
drop policy if exists "Users can update own role" on public.user_roles;

drop policy if exists "orders_read" on public.orders;
drop policy if exists "orders_update" on public.orders;

drop policy if exists "order_items_read" on public.order_items;

drop policy if exists "Public profiles are viewable by everyone" on public.profiles;

drop policy if exists "settings_read" on public.site_settings;

drop policy if exists "support_read" on public.support_messages;

drop policy if exists "replies_select" on public.support_replies;
drop policy if exists "replies_insert" on public.support_replies;
drop policy if exists "replies_owner_read" on public.support_replies;
drop policy if exists "replies_owner_or_admin_insert" on public.support_replies;
create policy "replies_owner_read" on public.support_replies
  for select
  using (
    exists (
      select 1
      from public.support_messages
      where support_messages.id = support_replies.message_id
        and support_messages.user_id = auth.uid()
    )
  );
create policy "replies_owner_or_admin_insert" on public.support_replies
  for insert
  with check (
    is_admin(auth.uid())
    or (
      auth.uid() = user_id
      and coalesce(is_from_admin, false) = false
      and exists (
        select 1
        from public.support_messages
        where support_messages.id = support_replies.message_id
          and support_messages.user_id = auth.uid()
      )
    )
  );

drop policy if exists "order_history_read" on public.order_status_history;
drop policy if exists "order_history_select" on public.order_status_history;
drop policy if exists "order_history_insert" on public.order_status_history;

drop policy if exists "Anyone can read active products" on public.products;
drop policy if exists "products_read" on public.products;
drop policy if exists "products_public_read_active" on public.products;
create policy "products_public_read_active" on public.products
  for select
  using (coalesce(is_active, false) = true);

drop policy if exists "Anyone can read categories" on public.categories;
drop policy if exists "categories_read" on public.categories;
drop policy if exists "categories_public_read_active" on public.categories;
create policy "categories_public_read_active" on public.categories
  for select
  using (coalesce(is_active, false) = true);

drop policy if exists "Anyone can read visible sections" on public.site_sections;
drop policy if exists "site_sections_public_read_visible" on public.site_sections;
create policy "site_sections_public_read_visible" on public.site_sections
  for select
  using (coalesce(is_visible, false) = true);

drop policy if exists "Anyone can read reviews" on public.reviews;

drop policy if exists "cart_session_all" on public.cart_items;

commit;