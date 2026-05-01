import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Shield,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ProductCard } from "@/components/shop/ProductCard";
import { formatPrice, normalizeCategoryKey } from "@/data/products";
import { useCatalogProducts } from "@/hooks/useCatalog";
import { cn } from "@/lib/utils";
import { useShop } from "@/store/shop";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: products = [], isLoading, error } = useCatalogProducts();
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [qty, setQty] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const product = useMemo(
    () => products.find((entry) => entry.id === id || entry.slug === id),
    [id, products],
  );

  useEffect(() => {
    setQty(1);
    setActiveImageIndex(0);
  }, [product?.id]);

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (entry) =>
          entry.id !== product.id &&
          normalizeCategoryKey(entry.category) === normalizeCategoryKey(product.category),
      )
      .slice(0, 4);
  }, [product, products]);

  if (!id) return <Navigate to="/shop" replace />;
  if (!isLoading && !product) return <Navigate to="/shop" replace />;

  const wished = product ? isWishlisted(product.id) : false;
  const gallery = product ? (product.images.length ? product.images : product.image ? [product.image] : []) : [];
  const activeImage = gallery[activeImageIndex] ?? gallery[0] ?? null;

  return (
    <SiteLayout>
      <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 md:py-10">
        <nav className="mb-6 flex flex-wrap items-center gap-1 text-xs text-foreground/55 md:text-sm">
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/shop" className="hover:text-brand">
            Shop
          </Link>
          {product && (
            <>
              <ChevronRight className="h-3 w-3" />
              <Link to={`/category/${normalizeCategoryKey(product.category)}`} className="capitalize hover:text-brand">
                {product.category}
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="line-clamp-1 text-foreground/80">{product.title}</span>
            </>
          )}
        </nav>

        {error ? (
          <MessageCard text="The product detail could not load from Supabase. If the preview console shows a query error, paste it here and I’ll trace it." />
        ) : isLoading || !product ? (
          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            <div className="aspect-square animate-pulse rounded-[28px] border border-border bg-card" />
            <div className="space-y-4">
              <div className="h-6 w-24 animate-pulse rounded-full bg-muted" />
              <div className="h-12 w-3/4 animate-pulse rounded-xl bg-muted" />
              <div className="h-5 w-1/3 animate-pulse rounded-xl bg-muted" />
              <div className="h-28 animate-pulse rounded-[24px] bg-muted" />
            </div>
          </div>
        ) : (
          <>
            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
              <div className="space-y-3">
                <div className="overflow-hidden rounded-[28px] border border-border bg-card">
                  {activeImage ? (
                    <img src={activeImage} alt={product.title} className="aspect-square h-full w-full object-cover" />
                  ) : (
                    <div className="flex aspect-square items-end bg-hero p-8">
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-brand">Hurayrah Essentials</p>
                        <p className="mt-2 max-w-xs text-2xl font-semibold tracking-tight text-foreground">{product.title}</p>
                      </div>
                    </div>
                  )}
                </div>

                {gallery.length > 1 && (
                  <div className="grid grid-cols-4 gap-3">
                    {gallery.map((image, index) => (
                      <button
                        key={`${product.id}-${index}`}
                        onClick={() => setActiveImageIndex(index)}
                        className={cn(
                          "overflow-hidden rounded-xl border transition-all",
                          index === activeImageIndex ? "border-brand shadow-[0_0_0_1px_hsl(var(--brand))]" : "border-border",
                        )}
                        aria-label={`View image ${index + 1}`}
                      >
                        <img src={image} alt={`${product.title} view ${index + 1}`} className="aspect-square h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                {product.badge && (
                  <span className="mb-3 inline-block rounded-full bg-brand px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-foreground">
                    {product.badge}
                  </span>
                )}

                <h1 className="text-2xl font-bold italic tracking-tight text-foreground md:text-4xl">{product.title}</h1>
                <p className="mt-1 text-sm text-foreground/60 md:text-base">{product.author}</p>

                <div className="mt-3 flex items-center gap-2 text-sm text-foreground/70">
                  <span className="flex gap-0.5 text-hero-foreground">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className={cn("h-4 w-4", index < Math.round(product.rating) && "fill-current")} />
                    ))}
                  </span>
                  <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
                  <span className="text-foreground/50">· {product.reviews} reviews</span>
                </div>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-2xl font-semibold tabular-nums text-hero-foreground md:text-3xl">
                    {formatPrice(product.price)}
                  </span>
                  {product.compareAt && (
                    <span className="text-base text-foreground/40 line-through">{formatPrice(product.compareAt)}</span>
                  )}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-foreground/75 md:text-base">{product.description}</p>

                <dl className="mt-6 grid gap-3 rounded-[20px] border border-border bg-card p-5 text-sm text-foreground/75 sm:grid-cols-2">
                  <Detail label="Publisher" value={product.publisher ?? "Hurayrah Essentials"} />
                  <Detail label="Language" value={product.language ?? "English"} />
                  <Detail label="Binding" value={product.binding ?? "Standard"} />
                  <Detail label="Pages" value={product.pages ? `${product.pages}` : "Not listed"} />
                  <Detail label="Stock" value={product.inStock ? `${product.stockQuantity || "Available"} in stock` : "Out of stock"} />
                  <Detail label="Category" value={product.category} />
                </dl>

                <div className="mt-6 flex items-center gap-3">
                  <span className="text-sm font-medium text-foreground/70">Quantity</span>
                  <div className="inline-flex items-center rounded-full border border-border">
                    <button
                      onClick={() => setQty((current) => Math.max(1, current - 1))}
                      aria-label="Decrease quantity"
                      className="grid h-9 w-9 place-items-center rounded-l-full hover:bg-foreground/5"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-medium">{qty}</span>
                    <button
                      onClick={() => setQty((current) => current + 1)}
                      aria-label="Increase quantity"
                      className="grid h-9 w-9 place-items-center rounded-r-full hover:bg-foreground/5"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => addToCart(product.id, qty)}
                    disabled={!product.inStock}
                    className="flex flex-1 items-center justify-center gap-2 rounded-md bg-brand px-6 py-3.5 text-base font-semibold text-brand-foreground transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    {product.inStock ? "Add to cart" : "Out of stock"}
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-md border px-5 py-3.5 text-sm font-semibold transition-all",
                      wished
                        ? "border-brand bg-brand/10 text-brand"
                        : "border-border text-foreground/80 hover:border-brand hover:text-brand",
                    )}
                  >
                    <Heart className={cn("h-5 w-5", wished && "fill-current")} />
                    {wished ? "Saved" : "Save"}
                  </button>
                </div>

                <ul className="mt-8 grid gap-3 text-xs text-foreground/70 md:text-sm sm:grid-cols-3">
                  <li className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-brand" />
                    Free shipping over ₹999
                  </li>
                  <li className="flex items-center gap-2">
                    <RotateCcw className="h-4 w-4 text-brand" />
                    7-day returns
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-brand" />
                    Secure checkout
                  </li>
                </ul>
              </div>
            </div>

            {related.length > 0 && (
              <section className="mt-16 md:mt-24">
                <h2 className="mb-6 text-xl tracking-tight text-foreground md:text-3xl">You may also like</h2>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
                  {related.map((entry) => (
                    <ProductCard key={entry.id} product={entry} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </SiteLayout>
  );
};

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.18em] text-foreground/45">{label}</dt>
      <dd className="mt-1 font-medium text-foreground">{value}</dd>
    </div>
  );
}

function MessageCard({ text }: { text: string }) {
  return <p className="rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-foreground/70">{text}</p>;
}

export default ProductDetail;