import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  CATEGORIES,
  getCategoryBlurb,
  humanizeCategory,
  normalizeCategoryKey,
  type Product,
} from "@/data/products";
import { getCatalogCategories, getCatalogProducts } from "@/services/catalogService";

export interface CatalogCategorySummary {
  key: string;
  label: string;
  blurb: string;
  count: number;
}

export function useCatalogProducts() {
  return useQuery({
    queryKey: ["catalog", "products"],
    queryFn: getCatalogProducts,
    staleTime: 60_000,
  });
}

export function useCatalogCategories(products: Product[] = []) {
  const categoryQuery = useQuery({
    queryKey: ["catalog", "categories"],
    queryFn: getCatalogCategories,
    staleTime: 300_000,
  });

  const mergedCategories = useMemo(() => {
    const counts = products.reduce<Record<string, number>>((accumulator, product) => {
      const key = normalizeCategoryKey(product.category);
      if (!key) return accumulator;
      accumulator[key] = (accumulator[key] ?? 0) + 1;
      return accumulator;
    }, {});

    const merged = new Map<string, CatalogCategorySummary>();

    CATEGORIES.forEach((category) => {
      const key = normalizeCategoryKey(category.key);
      merged.set(key, {
        key,
        label: category.label,
        blurb: category.blurb,
        count: counts[key] ?? 0,
      });
    });

    (categoryQuery.data ?? []).forEach((row) => {
      const key = normalizeCategoryKey(row.slug ?? row.name);
      if (!key) return;

      merged.set(key, {
        key,
        label: row.name,
        blurb: row.description ?? getCategoryBlurb(key, row.name),
        count: counts[key] ?? row.products_count ?? 0,
      });
    });

    Object.entries(counts).forEach(([key, count]) => {
      if (!merged.has(key)) {
        merged.set(key, {
          key,
          label: humanizeCategory(key),
          blurb: getCategoryBlurb(key),
          count,
        });
        return;
      }

      merged.set(key, {
        ...merged.get(key)!,
        count,
      });
    });

    return Array.from(merged.values())
      .filter((category) => category.count > 0 || CATEGORIES.some((item) => normalizeCategoryKey(item.key) === category.key))
      .sort((left, right) => right.count - left.count || left.label.localeCompare(right.label));
  }, [categoryQuery.data, products]);

  return {
    ...categoryQuery,
    data: mergedCategories,
  };
}