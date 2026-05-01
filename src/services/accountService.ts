import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
type OrderRow = Database["public"]["Tables"]["orders"]["Row"];
type AddressRow = Database["public"]["Tables"]["addresses"]["Row"];

export interface AccountProfile {
  fullName: string | null;
  email: string | null;
  phone: string | null;
  preferredCurrency: string | null;
  preferredLanguage: string | null;
  marketingConsent: boolean;
}

export interface AccountOrder {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  total: number;
  currency: string;
  createdAt: string | null;
  trackingNumber: string | null;
  trackingCarrier: string | null;
  city: string | null;
  country: string | null;
}

export interface AccountAddress {
  id: string;
  label: string | null;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2: string | null;
  landmark: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface AccountDashboard {
  profile: AccountProfile | null;
  orders: AccountOrder[];
  addresses: AccountAddress[];
  wishlistCount: number;
}

function mapProfile(row: ProfileRow | null): AccountProfile | null {
  if (!row) return null;

  return {
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    preferredCurrency: row.preferred_currency,
    preferredLanguage: row.preferred_language,
    marketingConsent: row.marketing_consent ?? false,
  };
}

function mapOrders(rows: OrderRow[]): AccountOrder[] {
  return rows.map((row) => ({
    id: row.id,
    orderNumber: row.order_number,
    status: row.status ?? "pending",
    paymentStatus: row.payment_status ?? "pending",
    total: Number(row.total ?? 0),
    currency: row.currency ?? "INR",
    createdAt: row.created_at,
    trackingNumber: row.tracking_number,
    trackingCarrier: row.tracking_carrier,
    city: row.shipping_city,
    country: row.shipping_country,
  }));
}

function mapAddresses(rows: AddressRow[]): AccountAddress[] {
  return rows.map((row) => ({
    id: row.id,
    label: row.label,
    fullName: row.full_name,
    phone: row.phone,
    addressLine1: row.address_line_1,
    addressLine2: row.address_line_2,
    landmark: row.landmark,
    city: row.city,
    state: row.state,
    postalCode: row.postal_code,
    country: row.country,
    isDefault: row.is_default ?? false,
  }));
}

export async function getAccountDashboard(userId: string): Promise<AccountDashboard> {
  const [profileResult, ordersResult, addressesResult, wishlistResult] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, email, phone, preferred_currency, preferred_language, marketing_consent")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("orders")
      .select(
        "id, order_number, status, payment_status, total, currency, created_at, tracking_number, tracking_carrier, shipping_city, shipping_country",
      )
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(8),
    supabase
      .from("addresses")
      .select("id, label, full_name, phone, address_line_1, address_line_2, landmark, city, state, postal_code, country, is_default")
      .eq("user_id", userId)
      .order("is_default", { ascending: false })
      .order("updated_at", { ascending: false }),
    supabase.from("wishlists").select("id", { count: "exact", head: true }).eq("user_id", userId),
  ]);

  console.log("getAccountDashboard", {
    userId,
    profile: profileResult.data,
    orders: ordersResult.data,
    addresses: addressesResult.data,
    wishlistCount: wishlistResult.count,
    errors: {
      profile: profileResult.error,
      orders: ordersResult.error,
      addresses: addressesResult.error,
      wishlist: wishlistResult.error,
    },
  });

  if (profileResult.error) throw profileResult.error;
  if (ordersResult.error) throw ordersResult.error;
  if (addressesResult.error) throw addressesResult.error;
  if (wishlistResult.error) throw wishlistResult.error;

  return {
    profile: mapProfile(profileResult.data as ProfileRow | null),
    orders: mapOrders((ordersResult.data ?? []) as OrderRow[]),
    addresses: mapAddresses((addressesResult.data ?? []) as AddressRow[]),
    wishlistCount: wishlistResult.count ?? 0,
  };
}