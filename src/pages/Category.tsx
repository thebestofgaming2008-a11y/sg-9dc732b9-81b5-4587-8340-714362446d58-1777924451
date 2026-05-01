import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/shop/ProductCard";
import { getCategoryBlurb, humanizeCategory, normalizeCategoryKey } from "@/data/products";
import { useCatalogCategories, useCatalogProducts } from "@/hooks/useCatalog";

const Category = () => {
  const { key } = useParams<{ key: string }>();
  const normalizedKey = normalizeCategoryKey(key ?? "");
  const { data: products = [], isLoading, error } = useCatalogProducts();
  const { data: categories = [] } = useCatalogCategories(products);

  if (!normalizedKey) return <Navigate to="/shop" replace />;

  const meta = categories.find((category) => category.key === normalizedKey);
  const categoryProducts = products.filter((product) => normalizeCategoryKey(product.category) === normalizedKey);

  if (!isLoading && !meta && categoryProducts.length === 0) {
    return <Navigate to="/shop" replace />;
  }

  return (
    <SiteLayout>
      <section className="border-b border-border bg-hero">
        <div className="mx-auto max-w-[1440px] px-4 py-12 text-center md:px-8 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand md:text-sm">Collection</p>
          <h1 className="mt-2 text-3xl font-bold italic tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {meta?.label ?? humanizeCategory(normalizedKey)}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-foreground/65 md:text-lg">
            {meta?.blurb ?? getCategoryBlurb(normalizedKey, humanizeCategory(normalizedKey))}
          </p>
          <p className="mt-2 text-xs text-foreground/50">
            {isLoading ? "Loading catalogue..." : `${categoryProducts.length} product${categoryProducts.length === 1 ? "" : "s"}`}
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-[1440px] px-4 py-10 md:px-8 md:py-16">
          {error ? (
            <p className="rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-foreground/70">
              The category catalogue could not load from Supabase.
            </p>
          ) : isLoading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="h-[320px] animate-pulse rounded-[20px] border border-border bg-card" />
              ))}
            </div>
          ) : categoryProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-foreground/70">
              No active products are currently published in this collection.
            </p>
          )}

          <div className="mt-10 flex justify-center">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
            >
              Browse all products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Category;