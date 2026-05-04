import { supabase } from "@/integrations/supabase/client";

export interface Profile {
  id: string;
  user_id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  date_of_birth: string | null;
  marketing_consent: boolean | null;
  preferred_currency: string | null;
  total_orders: number | null;
  total_spent: number | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface Address {
  id: string;
  user_id: string;
  type: string | null;
  is_default: boolean | null;
  full_name: string | null;
  phone: string | null;
  address_line_1: string | null;
  address_line_2: string | null;
  city: string | null;
  state: string | null;
  postal_code: string | null;
  country: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string | null;
  product_image_url: string | null;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface Order {
  id: string;
  order_number: string | null;
  user_id: string | null;
  status: string | null;
  payment_status: string | null;
  subtotal: number;
  tax: number | null;
  shipping_cost: number | null;
  discount: number | null;
  total: number;
  total_inr: number | null;
  currency: string | null;
  created_at: string | null;
  items?: OrderItem[];
}

export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) {
    console.error("getProfile", error);
    return null;
  }
  return (data as Profile | null) ?? null;
}

export async function upsertProfile(
  userId: string,
  email: string | null,
  patch: Partial<Profile>,
): Promise<Profile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .upsert(
      { user_id: userId, email, ...patch, updated_at: new Date().toISOString() },
      { onConflict: "user_id" },
    )
    .select()
    .maybeSingle();
  if (error) {
    console.error("upsertProfile", error);
    return null;
  }
  return (data as Profile | null) ?? null;
}

export async function listAddresses(userId: string): Promise<Address[]> {
  const { data, error } = await supabase
    .from("addresses")
    .select("*")
    .eq("user_id", userId)
    .order("is_default", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) {
    console.error("listAddresses", error);
    return [];
  }
  return (data ?? []) as Address[];
}

export async function createAddress(
  userId: string,
  payload: Partial<Address>,
): Promise<Address | null> {
  const { data, error } = await supabase
    .from("addresses")
    .insert({ user_id: userId, ...payload })
    .select()
    .maybeSingle();
  if (error) {
    console.error("createAddress", error);
    return null;
  }
  return (data as Address | null) ?? null;
}

export async function updateAddress(
  id: string,
  patch: Partial<Address>,
): Promise<Address | null> {
  const { data, error } = await supabase
    .from("addresses")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .maybeSingle();
  if (error) {
    console.error("updateAddress", error);
    return null;
  }
  return (data as Address | null) ?? null;
}

export async function deleteAddress(id: string): Promise<boolean> {
  const { error } = await supabase.from("addresses").delete().eq("id", id);
  if (error) {
    console.error("deleteAddress", error);
    return false;
  }
  return true;
}

export async function setDefaultAddress(userId: string, id: string): Promise<boolean> {
  await supabase
    .from("addresses")
    .update({ is_default: false })
    .eq("user_id", userId)
    .eq("is_default", true);
  const { error } = await supabase
    .from("addresses")
    .update({ is_default: true })
    .eq("id", id);
  if (error) {
    console.error("setDefaultAddress", error);
    return false;
  }
  return true;
}

export async function listUserOrders(userId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("listUserOrders", error);
    return [];
  }
  return ((data ?? []) as unknown[]).map((row) => {
    const r = row as Record<string, unknown> & { order_items?: OrderItem[] };
    return { ...(r as object), items: Array.isArray(r.order_items) ? r.order_items : [] } as Order;
  });
}