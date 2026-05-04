import { supabase } from "@/integrations/supabase/client";

export interface Product {
  id: string;
  name: string;
  slug: string | null;
  short_description: string | null;
  description: string | null;
  author: string | null;
  publisher: string | null;
  language: string | null;
  pages: number | null;
  isbn: string | null;
  binding: string | null;
  edition: string | null;
  price: number;
  price_inr: number;
  sale_price: number | null;
  sale_price_inr: number | null;
  sku: string | null;
  stock_quantity: number | null;
  category: string | null;
  category_id: string | null;
  tags: string[] | null;
  cover_image_url: string | null;
  images: string[] | null;
  badge: string | null;
  rating: number | null;
  reviews_count: number | null;
  is_active: boolean | null;
  is_featured: boolean | null;
  is_new_arrival: boolean | null;
  is_bestseller: boolean | null;
  is_on_sale: boolean | null;
  in_stock: boolean | null;
  created_at: string | null;
  updated_at: string | null;
}

const PRODUCT_FIELDS = "id,name,slug,short_description,description,author,publisher,language,pages,isbn,binding,edition,price,price_inr,sale_price,sale_price_inr,sku,stock_quantity,category,category_id,tags,cover_image_url,images,badge,rating,reviews_count,is_active,is_featured,is_new_arrival,is_bestseller,is_on_sale,in_stock,created_at,updated_at";

function normalize(p: unknown): Product {
  const r = p as Record<string, unknown>;
  return {
    ...(r as object),
    images: Array.isArray(r.images) ? (r.images as string[]) : [],
    tags: Array.isArray(r.tags) ? (r.tags as string[]) : [],
  } as Product;
}

export async function listActiveProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_FIELDS)
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("listActiveProducts", error);
    return [];
  }
  return (data ?? []).map(normalize);
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_FIELDS)
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();
  if (error) {
    console.error("getProductById", error);
    return null;
  }
  return data ? normalize(data) : null;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_FIELDS)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  if (error) {
    console.error("getProductBySlug", error);
    return null;
  }
  return data ? normalize(data) : null;
}

export async function listFeatured(limit = 8): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_FIELDS)
    .eq("is_active", true)
    .eq("is_featured", true)
    .limit(limit);
  if (error) {
    console.error("listFeatured", error);
    return [];
  }
  return (data ?? []).map(normalize);
}

export async function listByCategory(categorySlug: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_FIELDS)
    .eq("is_active", true)
    .eq("category", categorySlug)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("listByCategory", error);
    return [];
  }
  return (data ?? []).map(normalize);
}

export async function listByIds(ids: string[]): Promise<Product[]> {
  if (!ids.length) return [];
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_FIELDS)
    .in("id", ids);
  if (error) {
    console.error("listByIds", error);
    return [];
  }
  return (data ?? []).map(normalize);
}