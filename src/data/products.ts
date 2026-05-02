import type { LucideIcon } from "lucide-react";
import { BookOpen, Shirt, Sparkles } from "lucide-react";
import type { Product as ServiceProduct } from "@/services/productService";

// Re-export the live product shape with optional legacy aliases so any
// not-yet-migrated screens keep compiling. Treat new code as ServiceProduct.
export type Product = ServiceProduct & {
  /** @deprecated use name */
  title?: string;
  /** @deprecated use sale_price/price_inr via productCompareAt */
  compareAt?: number | null;
  /** @deprecated use reviews_count */
  reviews?: number | null;
  /** @deprecated subjects now live in tags[] */
  subject?: string | null;
};

export type CategoryKey = "books" | "clothes" | "essentials";

export const CATEGORIES: { key: CategoryKey; label: string; blurb: string; Icon: LucideIcon }[] = [
  {
    key: "books",
    label: "Books",
    blurb: "Authentic titles across Aqeedah, Seerah, Tafsir & more.",
    Icon: BookOpen,
  },
  {
    key: "clothes",
    label: "Clothes",
    blurb: "Modest, comfortable everyday essentials.",
    Icon: Shirt,
  },
  {
    key: "essentials",
    label: "Essentials",
    blurb: "Daily companions for the seeker of knowledge.",
    Icon: Sparkles,
  },
];

export const SUBJECTS = [
  "Aqeedah",
  "Seerah",
  "Tafsir",
  "Hadith",
  "Fiqh",
  "Arabic",
  "Tazkiyah",
  "Children",
] as const;

export const formatPrice = (
  n: number | null | undefined,
  currency: "INR" | "USD" = "INR",
): string => {
  if (n == null) return "—";
  if (currency === "USD") {
    return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `₹${n.toLocaleString("en-IN")}`;
};

export const productImage = (p: ServiceProduct): string | null => {
  if (p.cover_image_url) return p.cover_image_url;
  if (Array.isArray(p.images) && p.images.length > 0) return p.images[0];
  return null;
};

export const productPrice = (p: ServiceProduct): number => {
  if (p.is_on_sale && p.sale_price_inr != null) return p.sale_price_inr;
  if (p.price_inr != null) return p.price_inr;
  return p.price ?? 0;
};

export const productCompareAt = (p: ServiceProduct): number | null => {
  if (p.is_on_sale && p.sale_price_inr != null && p.price_inr != null) return p.price_inr;
  return null;
};

// Legacy stubs kept so older imports compile while the migration finishes.
// New screens should fetch from `@/services/productService` instead.
export const PRODUCTS: Product[] = [];
export const getProduct = (_id: string): Product | undefined => undefined;
export const productsByCategory = (_key: CategoryKey): Product[] => [];