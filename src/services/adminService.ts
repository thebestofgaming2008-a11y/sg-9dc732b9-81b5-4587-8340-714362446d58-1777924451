import { supabase } from "@/integrations/supabase/client";
import type { Product } from "./productService";

export const PRODUCT_BUCKET = "product-images";

export interface ProductInput {
  name: string;
  slug?: string | null;
  short_description?: string | null;
  description?: string | null;
  author?: string | null;
  publisher?: string | null;
  language?: string | null;
  pages?: number | null;
  isbn?: string | null;
  binding?: string | null;
  edition?: string | null;
  price?: number;
  price_inr: number;
  sale_price?: number | null;
  sale_price_inr?: number | null;
  sku?: string | null;
  stock_quantity?: number | null;
  category?: string | null;
  cover_image_url?: string | null;
  images?: string[];
  badge?: string | null;
  is_active?: boolean;
  is_featured?: boolean;
  is_bestseller?: boolean;
  is_new_arrival?: boolean;
  is_on_sale?: boolean;
  tags?: string[];
}

export async function listAllProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("listAllProducts", error);
    return [];
  }
  return (data ?? []) as Product[];
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

export async function createProduct(input: ProductInput): Promise<Product | null> {
  const payload = {
    ...input,
    slug: input.slug || slugify(input.name) || null,
    price: input.price ?? input.price_inr,
  };
  const { data, error } = await supabase
    .from("products")
    .insert(payload)
    .select()
    .maybeSingle();
  if (error) {
    console.error("createProduct", error);
    return null;
  }
  return data as Product | null;
}

export async function updateProduct(
  id: string,
  patch: Partial<ProductInput>,
): Promise<Product | null> {
  const next: Record<string, unknown> = { ...patch, updated_at: new Date().toISOString() };
  if (patch.price_inr != null && patch.price == null) next.price = patch.price_inr;
  const { data, error } = await supabase
    .from("products")
    .update(next)
    .eq("id", id)
    .select()
    .maybeSingle();
  if (error) {
    console.error("updateProduct", error);
    return null;
  }
  return data as Product | null;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) {
    console.error("deleteProduct", error);
    return false;
  }
  return true;
}

export async function uploadProductImage(file: File): Promise<string | null> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "png";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from(PRODUCT_BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
    contentType: file.type,
  });
  if (error) {
    console.error("uploadProductImage", error);
    return null;
  }
  const { data } = supabase.storage.from(PRODUCT_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export interface AdminOrder {
  id: string;
  order_number: string | null;
  user_id: string | null;
  customer_email: string | null;
  customer_name: string | null;
  status: string | null;
  payment_status: string | null;
  total: number;
  total_inr: number | null;
  created_at: string | null;
}

export async function listAllOrders(limit = 100): Promise<AdminOrder[]> {
  const { data, error } = await supabase
    .from("orders")
    .select(
      "id, order_number, user_id, customer_email, customer_name, status, payment_status, total, total_inr, created_at",
    )
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) {
    console.error("listAllOrders", error);
    return [];
  }
  return (data ?? []) as AdminOrder[];
}

export async function updateOrderStatus(id: string, status: string): Promise<boolean> {
  const { error } = await supabase
    .from("orders")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) {
    console.error("updateOrderStatus", error);
    return false;
  }
  return true;
}

export interface AdminCustomer {
  id: string;
  user_id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  total_orders: number | null;
  total_spent: number | null;
  created_at: string | null;
}

export async function listAllCustomers(limit = 200): Promise<AdminCustomer[]> {
  const { data, error } = await supabase
    .from("profiles")
    .select(
      "id, user_id, email, full_name, phone, total_orders, total_spent, created_at",
    )
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) {
    console.error("listAllCustomers", error);
    return [];
  }
  return (data ?? []) as AdminCustomer[];
}