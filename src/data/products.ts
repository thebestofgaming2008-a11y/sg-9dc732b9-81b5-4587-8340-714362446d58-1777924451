import type { LucideIcon } from "lucide-react";
import { BookOpen, Crown, Flower2, ScrollText, Shirt, Sparkles } from "lucide-react";

export type CategoryKey = string;

export interface Product {
  id: string;
  title: string;
  author: string;
  price: number;
  compareAt?: number;
  category: string;
  subject?: string;
  description: string;
  rating: number;
  reviews: number;
  badge?: string;
  image?: string | null;
  images?: string[];
  inStock?: boolean;
  stockQuantity?: number;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestseller?: boolean;
  publisher?: string | null;
  language?: string | null;
  pages?: number | null;
  binding?: string | null;
  shortDescription?: string | null;
  slug?: string | null;
  tags?: string[];
}

export interface CategoryMeta {
  key: string;
  label: string;
  blurb: string;
  Icon: LucideIcon;
}

export const CATEGORIES: CategoryMeta[] = [
  { key: "books", label: "Books", blurb: "Authentic titles across aqeedah, seerah, tafsir and more.", Icon: BookOpen },
  { key: "clothes", label: "Clothes", blurb: "Modest garments cut for everyday comfort and dignity.", Icon: Shirt },
  { key: "essentials", label: "Essentials", blurb: "Prayer and study companions for the daily seeker.", Icon: Sparkles },
  { key: "kufi", label: "Kufi", blurb: "Refined caps with breathable fabrics and clean finishing.", Icon: Crown },
  { key: "women", label: "Women", blurb: "Modest abayas, hijabs and accessories for her.", Icon: Flower2 },
  { key: "quran", label: "Qur'an", blurb: "Mushafs, covers and recitation companions.", Icon: ScrollText },
];

export const PRODUCTS: Product[] = [
  { id: "book-tawhid", title: "The Book of Monotheism", author: "Sh. Muhammad ibn Abdul Wahhab", price: 499, compareAt: 599, category: "books", subject: "Aqeedah", description: "A foundational work on Islamic monotheism, presented with chapter notes and cross-references.", rating: 4.9, reviews: 312, badge: "Bestseller" },
  { id: "book-riyad", title: "Riyad as-Salihin", author: "Imam An-Nawawi", price: 899, category: "books", subject: "Hadith", description: "A celebrated compilation of authentic hadith arranged thematically for daily reading.", rating: 4.9, reviews: 540 },
  { id: "book-fortress", title: "Fortress of the Muslim", author: "Sa'id ibn Ali al-Qahtani", price: 249, category: "books", subject: "Du'a", description: "Pocket-sized collection of authentic supplications for everyday occasions.", rating: 4.8, reviews: 1024, badge: "Bestseller" },
  { id: "book-stories", title: "Stories of the Prophets", author: "Ibn Kathir", price: 749, category: "books", subject: "Seerah", description: "Narratives of the Prophets drawn from Qur'an and authentic tradition.", rating: 4.8, reviews: 287 },
  { id: "book-sealed", title: "The Sealed Nectar", author: "Safi-ur-Rahman al-Mubarakpuri", price: 699, category: "books", subject: "Seerah", description: "Award-winning biography of the Prophet ﷺ, beautifully presented.", rating: 4.9, reviews: 410 },
  { id: "book-tafsir", title: "Tafsir Ibn Kathir (Abridged)", author: "Ibn Kathir", price: 1899, category: "books", subject: "Tafsir", description: "An accessible abridgement of the classical commentary on the Qur'an.", rating: 4.9, reviews: 188, badge: "New" },
  { id: "thobe-black", title: "Classic Black Thobe", author: "Hurayrah Essentials", price: 1499, category: "clothes", description: "Premium cotton thobe with refined cuffs and tailored cut.", rating: 4.8, reviews: 142, badge: "Bestseller" },
  { id: "thobe-white", title: "White Cotton Thobe", author: "Hurayrah Essentials", price: 1399, category: "clothes", description: "Breathable, crisp white cotton thobe — a wardrobe staple.", rating: 4.8, reviews: 98 },
  { id: "mat-travel", title: "Travel Prayer Mat", author: "Hurayrah Essentials", price: 599, category: "essentials", description: "Foldable, lightweight prayer mat for home and travel.", rating: 4.8, reviews: 175, badge: "New" },
  { id: "miswak-5", title: "Miswak Bundle (5)", author: "Hurayrah Essentials", price: 149, category: "essentials", description: "Fresh-cut natural miswak sticks, sealed for freshness.", rating: 4.8, reviews: 502 },
  { id: "kufi-black", title: "Black Embroidered Kufi", author: "Hurayrah Essentials", price: 399, category: "kufi", description: "Subtle tonal embroidery on premium black cotton.", rating: 4.9, reviews: 81, badge: "Bestseller" },
  { id: "abaya-black", title: "Classic Black Abaya", author: "Hurayrah Essentials", price: 1899, category: "women", description: "Flowy, full-length abaya in soft premium fabric.", rating: 4.9, reviews: 122, badge: "Bestseller" },
];

export const SUBJECTS = ["Aqeedah", "Seerah", "Tafsir", "Hadith", "Fiqh", "Arabic", "Tazkiyah", "Children"] as const;

export function normalizeCategoryKey(value?: string | null) {
  return (value ?? "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function humanizeCategory(key: string) {
  return key
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function findCategoryMeta(key?: string | null) {
  const normalized = normalizeCategoryKey(key);
  return CATEGORIES.find((category) => normalizeCategoryKey(category.key) === normalized);
}

export function getCategoryBlurb(key: string, label?: string) {
  return findCategoryMeta(key)?.blurb ?? `Curated ${label?.toLowerCase() ?? humanizeCategory(key).toLowerCase()} from Hurayrah Essentials.`;
}

export function formatPrice(amount: number, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const getProduct = (id: string) => PRODUCTS.find((product) => product.id === id);
export const productsByCategory = (key: CategoryKey) => PRODUCTS.filter((product) => normalizeCategoryKey(product.category) === normalizeCategoryKey(key));