import { Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { type Product, formatPrice } from "@/data/products";
import { useShop } from "@/store/shop";
import { cn } from "@/lib/utils";

interface Props {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: Props) {
  const { toggleWishlist, isWishlisted, addToCart } = useShop();
  const wished = isWishlisted(product.id);
  const imageSource = product.image || product.images?.[0] || "/placeholder.svg";

  return (
    <article className={cn("group flex flex-col", className)}>
      <div className="surface-card relative aspect-[3/4] overflow-hidden rounded-xl border border-border bg-card">
        <Link to={`/product/${product.id}`} className="absolute inset-0 z-10" aria-label={product.title} />
        <img
          src={imageSource}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-foreground/50 via-foreground/10 to-transparent" />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-foreground">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-background/90 text-foreground transition-all",
            wished ? "opacity-100" : "opacity-0 group-hover:opacity-100",
          )}
        >
          <Heart className={cn("h-4 w-4", wished && "fill-current text-brand")} />
        </button>
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            addToCart(product.id);
          }}
          disabled={product.inStock === false}
          className="absolute inset-x-3 bottom-3 z-20 inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground shadow-card opacity-0 translate-y-2 transition-all group-hover:translate-y-0 group-hover:opacity-100 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100"
        >
          <ShoppingBag className="h-4 w-4" />
          {product.inStock === false ? "Out of stock" : "Add to cart"}
        </button>
      </div>

      <div className="mt-4 space-y-1">
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="line-clamp-1 text-base font-semibold tracking-tight text-foreground transition-colors hover:text-brand">
            {product.title}
          </h3>
        </Link>
        <p className="line-clamp-1 text-sm text-muted-foreground">{product.author}</p>
        <div className="flex items-baseline gap-2">
          <p className="text-base font-semibold tabular-nums text-foreground">{formatPrice(product.price)}</p>
          {product.compareAt && (
            <p className="text-sm tabular-nums text-muted-foreground line-through">{formatPrice(product.compareAt)}</p>
          )}
        </div>
      </div>
    </article>
  );
}