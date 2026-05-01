import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronRight, SlidersHorizontal, Star, X } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/shop/ProductCard";
import { SUBJECTS, humanizeCategory, normalizeCategoryKey } from "@/data/products";
import { useCatalogCategories, useCatalogProducts } from "@/hooks/useCatalog";
import { cn } from "@/lib/utils";

const SORTS = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "rating", label: "Top rated" },
] as const;

type SortKey = (typeof SORTS)[number]["key"];

const DEFAULT_PRICE_MIN = 100;

const Shop = () => {
  const { data: allProducts = [], isLoading, error } = useCatalogProducts();
  const { data: categories = [] } = useCatalogCategories(allProducts);
  const [params, setParams] = useSearchParams();

  const query = params.get("q") ?? "";
  const normalizedQuery = query.toLowerCase();
  const subject = params.get("subject") ?? "";
  const initialCategory = params.get("category");

  const priceCeiling = useMemo(() => {
    const ceiling = allProducts.reduce((max, product) => Math.max(max, product.compareAt ?? product.price), 0);
    return Math.max(ceiling, 2500);
  }, [allProducts]);

  const [category, setCategoryState] = useState<string | null>(initialCategory);
  const [sort, setSort] = useState<SortKey>("featured");
  const [maxPrice, setMaxPrice] = useState<number>(priceCeiling);
  const [minRating, setMinRating] = useState<number>(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setCategoryState(params.get("category"));
  }, [params]);

  useEffect(() => {
    setMaxPrice((current) => {
      if (current === 2500 || current > priceCeiling) return priceCeiling;
      return current;
    });
  }, [priceCeiling]);

  const setCategory = (next: string | null) => {
    setCategoryState(next);
    const nextParams = new URLSearchParams(params);
    if (next) nextParams.set("category", normalizeCategoryKey(next));
    else nextParams.delete("category");
    setParams(nextParams, { replace: true });
  };

  const clearSubject = () => {
    const nextParams = new URLSearchParams(params);
    nextParams.delete("subject");
    setParams(nextParams, { replace: true });
  };

  const clearAll = () => {
    setCategoryState(null);
    setMaxPrice(priceCeiling);
    setMinRating(0);
    const nextParams = new URLSearchParams();
    if (query) nextParams.set("q", query);
    setParams(nextParams, { replace: true });
  };

  const activeCategory = category ? normalizeCategoryKey(category) : null;

  const products = useMemo(() => {
    let list = [...allProducts];

    if (activeCategory) {
      list = list.filter((product) => normalizeCategoryKey(product.category) === activeCategory);
    }

    if (subject) {
      list = list.filter((product) => product.subject === subject);
    }

    if (normalizedQuery) {
      list = list.filter((product) =>
        `${product.title} ${product.author} ${product.publisher ?? ""}`.toLowerCase().includes(normalizedQuery),
      );
    }

    list = list.filter((product) => product.price <= maxPrice && product.rating >= minRating);

    if (sort === "price-asc") list.sort((left, right) => left.price - right.price);
    if (sort === "price-desc") list.sort((left, right) => right.price - left.price);
    if (sort === "rating") list.sort((left, right) => right.rating - left.rating);

    return list;
  }, [activeCategory, allProducts, maxPrice, minRating, normalizedQuery, sort, subject]);

  const subjectOptions = useMemo(() => {
    const available = new Set(allProducts.map((product) => product.subject).filter(Boolean));
    const ordered = SUBJECTS.filter((item) => available.has(item));
    return ordered.length ? ordered : SUBJECTS;
  }, [allProducts]);

  const activeCategoryMeta = categories.find((item) => item.key === activeCategory);

  const activeFilterCount =
    (activeCategory ? 1 : 0) + (subject ? 1 : 0) + (maxPrice < priceCeiling ? 1 : 0) + (minRating > 0 ? 1 : 0);

  const filters = (
    <div className="space-y-7">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/55">Category</h3>
        </div>
        <div className="flex flex-col gap-1">
          <button
            onClick={() => setCategory(null)}
            className={cn(
              "flex items-center justify-between rounded-md px-2.5 py-2 text-left text-sm transition-colors",
              activeCategory === null ? "bg-brand text-brand-foreground" : "text-foreground/75 hover:bg-hero/60",
            )}
          >
            <span>All products</span>
            <span className="text-xs opacity-70">{allProducts.length}</span>
          </button>
          {categories.map((item) => (
            <button
              key={item.key}
              onClick={() => setCategory(item.key)}
              className={cn(
                "flex items-center justify-between rounded-md px-2.5 py-2 text-left text-sm transition-colors",
                activeCategory === item.key ? "bg-brand text-brand-foreground" : "text-foreground/75 hover:bg-hero/60",
              )}
            >
              <span>{item.label}</span>
              <span className="text-xs opacity-70">{item.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/55">Max price</h3>
        <input
          type="range"
          min={DEFAULT_PRICE_MIN}
          max={priceCeiling}
          step={50}
          value={Math.min(maxPrice, priceCeiling)}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
          className="w-full accent-brand"
        />
        <div className="mt-1.5 flex justify-between text-xs text-foreground/60">
          <span>₹{DEFAULT_PRICE_MIN}</span>
          <span className="font-semibold text-foreground">Up to ₹{Math.min(maxPrice, priceCeiling).toLocaleString()}</span>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/55">Rating</h3>
        <div className="flex flex-col gap-1">
          {[0, 4, 4.5, 4.8].map((rating) => (
            <button
              key={rating}
              onClick={() => setMinRating(rating)}
              className={cn(
                "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                minRating === rating ? "bg-hero text-hero-foreground" : "text-foreground/75 hover:bg-hero/60",
              )}
            >
              <Star className={cn("h-3.5 w-3.5", rating > 0 ? "fill-brand text-brand" : "text-foreground/40")} />
              {rating === 0 ? "All ratings" : `${rating}+ stars`}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/55">Subjects</h3>
        <div className="flex flex-wrap gap-1.5">
          {subjectOptions.map((item) => (
            <Link
              key={item}
              to={`/shop?category=books&subject=${encodeURIComponent(item)}`}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs transition-colors",
                subject === item
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border text-foreground/70 hover:border-brand hover:text-brand",
              )}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={clearAll}
          className="w-full rounded-md border border-border py-2 text-sm text-foreground/70 transition-colors hover:bg-hero/60 hover:text-brand"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <SiteLayout>
      <section className="border-b border-border bg-hero/70">
        <div className="mx-auto max-w-[1440px] px-4 py-8 md:px-8 md:py-14">
          <nav className="mb-3 flex items-center gap-1.5 text-xs text-foreground/55">
            <Link to="/" className="hover:text-brand">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground/80">Shop</span>
            {activeCategoryMeta && (
              <>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground/80">{activeCategoryMeta.label}</span>
              </>
            )}
          </nav>
          <h1 className="text-3xl font-semibold tracking-tight text-hero-foreground md:text-5xl">
            {activeCategoryMeta?.label ?? "The full collection"}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-foreground/65 md:text-base">
            {activeCategoryMeta?.blurb ??
              "Books, modest clothing, and everyday essentials chosen for readers, families, and gifting."}
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-[1440px] px-4 py-5 md:px-8">
          <div className="no-scrollbar -mx-1 flex gap-3 overflow-x-auto px-1">
            <button
              onClick={() => setCategory(null)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
                activeCategory === null
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border text-foreground/75 hover:border-brand hover:text-brand",
              )}
            >
              All
            </button>
            {categories.map((item) => (
              <button
                key={item.key}
                onClick={() => setCategory(item.key)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
                  activeCategory === item.key
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border text-foreground/75 hover:border-brand hover:text-brand",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 py-8 md:px-8 md:py-12">
        <div className="grid gap-8 md:grid-cols-[240px_1fr] lg:gap-12">
          <aside className="hidden md:block">
            <div className="sticky top-4">{filters}</div>
          </aside>

          <div>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <p className="text-sm text-foreground/65">
                <span className="font-semibold text-foreground">{products.length}</span> product{products.length === 1 ? "" : "s"}
                {query && <span className="ml-1">for “{query}”</span>}
                {!activeCategoryMeta && activeCategory && <span className="ml-1">in {humanizeCategory(activeCategory)}</span>}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {subject && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand">
                    {subject}
                    <button onClick={clearSubject} aria-label="Clear subject">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {activeCategory && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-hero px-2.5 py-1 text-xs font-medium text-hero-foreground">
                    {activeCategoryMeta?.label ?? humanizeCategory(activeCategory)}
                    <button onClick={() => setCategory(null)} aria-label="Clear category">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={() => setOpen(true)}
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm transition-colors hover:border-brand md:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="grid h-5 min-w-[20px] place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold text-brand-foreground">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortKey)}
                  className="rounded-md border border-border bg-background px-3 py-2 text-sm focus:border-brand focus:outline-none"
                >
                  {SORTS.map((item) => (
                    <option key={item.key} value={item.key}>
                      Sort: {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error ? (
              <EmptyState
                title="Catalog unavailable"
                body="The storefront could not load products from Supabase. Open the preview console if you want me to trace the query result next."
              />
            ) : isLoading ? (
              <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div key={index} className="h-[320px] animate-pulse rounded-[20px] border border-border bg-card" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <EmptyState
                title="No products match these filters"
                body="Adjust the category, rating, or price range to widen the results."
                actionLabel="Reset filters"
                onAction={clearAll}
              />
            ) : (
              <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm md:hidden" onClick={() => setOpen(false)}>
          <aside
            className="absolute right-0 top-0 h-full w-[88%] max-w-[340px] overflow-y-auto bg-background p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-md hover:bg-foreground/5">
                <X className="h-5 w-5" />
              </button>
            </div>
            {filters}
            <button
              onClick={() => setOpen(false)}
              className="mt-6 w-full rounded-md bg-brand py-2.5 text-sm font-semibold text-brand-foreground"
            >
              Show {products.length} result{products.length === 1 ? "" : "s"}
            </button>
          </aside>
        </div>
      )}
    </SiteLayout>
  );
};

function EmptyState({
  title,
  body,
  actionLabel,
  onAction,
}: {
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-12 text-center">
      <p className="text-base font-semibold text-foreground">{title}</p>
      <p className="mx-auto mt-2 max-w-lg text-sm text-foreground/70">{body}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-5 inline-flex items-center rounded-md bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground transition-opacity hover:opacity-90"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default Shop;