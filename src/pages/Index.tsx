import { ArrowRight, BookOpen, Globe, PackageCheck, ShieldCheck, Sparkles, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import calligraphyLeft from "@/assets/calligraphy-left.png";
import calligraphyRight from "@/assets/calligraphy-right.png";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/shop/ProductCard";
import { SUBJECTS, normalizeCategoryKey } from "@/data/products";
import { useCatalogCategories, useCatalogProducts } from "@/hooks/useCatalog";

const TRUST_MARKERS = [
  { label: "Authentic titles and essentials", Icon: ShieldCheck },
  { label: "Worldwide tracked dispatch", Icon: Globe },
  { label: "Careful packing from India", Icon: PackageCheck },
];

const HOME_PILLARS = [
  {
    title: "Curated bookshelves",
    description: "Classical texts, practical primers, and study companions chosen for long-term shelf value.",
    Icon: BookOpen,
  },
  {
    title: "Modest daily essentials",
    description: "Prayer, fragrance, kufi, and garment essentials grounded in utility rather than trend.",
    Icon: Sparkles,
  },
  {
    title: "Reliable buying experience",
    description: "Clear pricing, dependable support, and a catalog designed to help customers find the right title quickly.",
    Icon: Star,
  },
];

const TESTIMONIALS = [
  { quote: "The catalog feels intentional now — I can find books by subject without digging through clutter.", name: "Amina, Hyderabad" },
  { quote: "The product pages feel trustworthy, especially with the clean pricing and real images.", name: "Yusuf, Bengaluru" },
  { quote: "It already feels closer to a serious bookseller than a demo storefront.", name: "Khadija, Dubai" },
];

const Index = () => {
  const { data: products = [], isLoading } = useCatalogProducts();
  const { data: categories = [] } = useCatalogCategories(products);
  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    if (!categories.length) return;
    if (!activeCategory || !categories.some((category) => category.key === activeCategory)) {
      setActiveCategory(categories[0].key);
    }
  }, [activeCategory, categories]);

  const featuredProducts = useMemo(() => {
    const featured = products.filter((product) => product.isFeatured);
    return (featured.length ? featured : products).slice(0, 4);
  }, [products]);

  const categoryTabs = useMemo(() => categories.filter((category) => category.count > 0).slice(0, 4), [categories]);

  const activeProducts = useMemo(() => {
    if (!activeCategory) return featuredProducts;
    return products
      .filter((product) => normalizeCategoryKey(product.category) === activeCategory)
      .slice(0, 4);
  }, [activeCategory, featuredProducts, products]);

  return (
    <SiteLayout>
      <section className="relative overflow-hidden border-b border-border bg-hero">
        <img src={calligraphyLeft} alt="" aria-hidden className="pointer-events-none absolute left-[-6%] top-[-10%] hidden w-[22rem] opacity-70 lg:block" />
        <img src={calligraphyRight} alt="" aria-hidden className="pointer-events-none absolute right-[-5%] top-[-10%] hidden w-[22rem] opacity-70 lg:block" />

        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-background/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Hurayrah Essentials
            </p>
            <h1 className="mt-6 max-w-3xl text-5xl leading-none tracking-tight text-foreground md:text-7xl">
              A live catalog for readers, gifts, and modest daily essentials.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              The storefront now begins from your real Supabase inventory — with warmer browsing, clearer product presentation, and room for a proper customer and admin workspace next.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground shadow-card transition-transform hover:-translate-y-0.5"
              >
                Browse the live catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/admin"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background/80 px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
              >
                Review admin workspace
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {TRUST_MARKERS.map(({ label, Icon }) => (
                <div key={label} className="inline-flex items-center gap-2 rounded-full bg-background/80 px-3.5 py-2 text-sm text-foreground shadow-sm">
                  <Icon className="h-4 w-4 text-brand" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-[24px] border border-border bg-card p-5 md:p-6">
            <div className="rounded-2xl border border-border bg-background p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Live inventory snapshot</p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <Metric label="Active products" value={String(products.length)} />
                <Metric label="Visible categories" value={String(categories.filter((category) => category.count > 0).length)} />
              </div>
              <div className="mt-5 rounded-2xl bg-muted p-4">
                <p className="text-sm font-semibold text-foreground">Subjects customers can start from</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SUBJECTS.slice(0, 6).map((subject) => (
                    <span key={subject} className="rounded-full bg-background px-3 py-1.5 text-xs font-medium text-foreground">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                This foundation uses the existing <span className="font-semibold text-foreground">products</span> table and product image URLs, so new admin uploads can surface without shipping new demo content.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Featured from Supabase</p>
              <h2 className="mt-2 text-3xl tracking-tight text-foreground md:text-5xl">Freshly surfaced products</h2>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-brand">
              View all products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {(isLoading ? Array.from({ length: 4 }) : featuredProducts).map((product, index) =>
              typeof product === "number" ? (
                <div key={index} className="animate-pulse space-y-4">
                  <div className="aspect-[3/4] rounded-xl bg-muted" />
                  <div className="h-4 rounded bg-muted" />
                  <div className="h-3 w-2/3 rounded bg-muted" />
                </div>
              ) : (
                <ProductCard key={product.id} product={product} />
              ),
            )}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-panel">
        <div className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Browse by category</p>
              <h2 className="mt-2 text-3xl tracking-tight text-foreground md:text-5xl">A calmer path through the catalog</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground md:text-base">
                Categories are merged from the live database and storefront defaults so the UI remains readable even while the backend is being refined.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {categoryTabs.map((category) => (
              <button
                key={category.key}
                type="button"
                onClick={() => setActiveCategory(category.key)}
                className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeCategory === category.key
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-background text-foreground hover:border-brand hover:text-brand"
                }`}
              >
                {category.label}
                <span className="ml-2 rounded-full bg-background/20 px-2 py-0.5 text-xs tabular-nums">
                  {category.count}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
            <div className="surface-card rounded-2xl border border-border p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Current category</p>
              <h3 className="mt-2 text-2xl tracking-tight text-foreground">
                {categoryTabs.find((category) => category.key === activeCategory)?.label ?? "Featured"}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {categoryTabs.find((category) => category.key === activeCategory)?.blurb ?? "Live selections from the current catalog."}
              </p>
              <Link
                to={activeCategory ? `/category/${activeCategory}` : "/shop"}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand"
              >
                Explore this shelf
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {activeProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
          <div className="grid gap-6 md:grid-cols-3">
            {HOME_PILLARS.map(({ title, description, Icon }) => (
              <div key={title} className="surface-card rounded-2xl border border-border p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-soft text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-2xl tracking-tight text-foreground">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-hero/60">
        <div className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">What changes next</p>
            <h2 className="mt-2 text-3xl tracking-tight text-foreground md:text-5xl">Customer account and admin are next in line.</h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6">
            {TESTIMONIALS.map((item) => (
              <figure key={item.name} className="surface-card rounded-2xl border border-border p-6">
                <blockquote className="text-base leading-7 text-foreground">“{item.quote}”</blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-muted-foreground">{item.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card px-4 py-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{value}</p>
    </div>
  );
}

export default Index;