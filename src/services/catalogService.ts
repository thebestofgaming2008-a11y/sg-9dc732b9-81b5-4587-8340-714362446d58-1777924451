import { SUBJECTS, type Product } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type ProductRow = Database["public"]["Tables"]["products"]["Row"];
type CategoryRow = Database["public"]["Tables"]["categories"]["Row"];

const PRODUCT_FIELDS = `
  id,
  slug,
  name,
  short_description,
  description,
  author,
  publisher,
  language,
  pages,
  binding,
  price,
  price_inr,
  sale_price,
  sale_price_inr,
  stock_quantity,
  category,
  tags,
  cover_image_url,
  images,
  badge,
  rating,
  reviews_count,
  reviews,
  is_active,
  is_featured,
  is_new_arrival,
  is_bestseller,
  created_at,
  in_stock
`;

const CATEGORY_FIELDS = `
  id,
  name,
  slug,
  description,
  sort_order,
  products_count,
  is_active
`;

const toNumber = (value: number | string | null | undefined) => {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
};

function inferBadge(row: ProductRow) {
  if (row.badge?.trim()) return row.badge.trim();
  if (row.is_bestseller) return "Bestseller";
  if (row.is_new_arrival) return "New";
  if ((row.tags ?? []).some((tag) => /limited/i.test(tag))) return "Limited";
  return undefined;
}

function inferSubject(row: ProductRow) {
  const haystack = [row.category ?? "", ...(row.tags ?? []), row.name ?? "", row.short_description ?? ""].join(" ").toLowerCase();
  return SUBJECTS.find((subject) => haystack.includes(subject.toLowerCase()));
}

function mapProduct(row: ProductRow): Product {
  const basePrice = toNumber(row.price_inr) > 0 ? toNumber(row.price_inr) : toNumber(row.price);
  const salePrice = toNumber(row.sale_price_inr) > 0 ? toNumber(row.sale_price_inr) : toNumber(row.sale_price);
  const currentPrice = salePrice > 0 ? salePrice : basePrice;
  const compareAt = salePrice > 0 && basePrice > salePrice ? basePrice : undefined;
  const image = row.cover_image_url ?? row.images?.[0] ?? null;

  return {
    id: row.id,
    slug: row.slug,
    title: row.name,
    author: row.author ?? row.publisher ?? "Hurayrah Essentials",
    price: currentPrice,
    compareAt,
    category: row.category ?? "books",
    subject: inferSubject(row),
    description: row.description ?? row.short_description ?? "From the Hurayrah Essentials catalogue.",
    rating: toNumber(row.rating),
    reviews: Math.max(toNumber(row.reviews_count), toNumber(row.reviews)),
    badge: inferBadge(row),
    image,
    images: row.images?.length ? row.images : image ? [image] : [],
    inStock: row.in_stock ?? toNumber(row.stock_quantity) > 0,
    stockQuantity: toNumber(row.stock_quantity),
    isFeatured: row.is_featured ?? false,
    isNewArrival: row.is_new_arrival ?? false,
    isBestseller: row.is_bestseller ?? false,
    publisher: row.publisher,
    language: row.language,
    pages: row.pages,
    binding: row.binding,
    shortDescription: row.short_description,
    tags: row.tags ?? [],
  };
}

export async function getCatalogProducts() {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_FIELDS)
    .eq("is_active", true)
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false });

  console.log("getCatalogProducts", { data, error });

  if (error) throw error;
  return (data ?? []).map(mapProduct);
}

export async function getCatalogCategories() {
  const { data, error } = await supabase
    .from("categories")
    .select(CATEGORY_FIELDS)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  console.log("getCatalogCategories", { data, error });

  if (error) throw error;
  return (data ?? []) as CategoryRow[];
}