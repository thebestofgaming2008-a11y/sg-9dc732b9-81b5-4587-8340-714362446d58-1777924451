import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { type Product, PRODUCTS } from "@/data/products";
import { useCatalogProducts } from "@/hooks/useCatalog";
import { toast } from "@/hooks/use-toast";

export interface CartItem {
  productId: string;
  qty: number;
}

interface ShopState {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (id: string, qty?: number) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  cartCount: number;
  cartSubtotal: number;
  cartLines: { product: Product; qty: number }[];
}

const ShopContext = createContext<ShopState | null>(null);

const KEY_CART = "he_cart_v1";
const KEY_WISH = "he_wishlist_v1";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const { data: liveProducts = [] } = useCatalogProducts();
  const productSource = liveProducts.length ? liveProducts : PRODUCTS;

  const [cart, setCart] = useState<CartItem[]>(() => load<CartItem[]>(KEY_CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() => load<string[]>(KEY_WISH, []));

  useEffect(() => {
    localStorage.setItem(KEY_CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(KEY_WISH, JSON.stringify(wishlist));
  }, [wishlist]);

  const productMap = useMemo(() => new Map(productSource.map((product) => [product.id, product])), [productSource]);

  const addToCart = useCallback(
    (id: string, qty = 1) => {
      setCart((previous) => {
        const found = previous.find((item) => item.productId === id);
        if (found) return previous.map((item) => (item.productId === id ? { ...item, qty: item.qty + qty } : item));
        return [...previous, { productId: id, qty }];
      });

      const product = productMap.get(id);
      toast({ title: "Added to cart", description: product?.title ?? "Item added" });
    },
    [productMap],
  );

  const removeFromCart = useCallback((id: string) => {
    setCart((previous) => previous.filter((item) => item.productId !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    setCart((previous) =>
      qty <= 0 ? previous.filter((item) => item.productId !== id) : previous.map((item) => (item.productId === id ? { ...item, qty } : item)),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((previous) => {
      if (previous.includes(id)) {
        toast({ title: "Removed from wishlist" });
        return previous.filter((value) => value !== id);
      }

      toast({ title: "Saved to wishlist" });
      return [...previous, id];
    });
  }, []);

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const cartLines = useMemo(
    () =>
      cart
        .map((item) => {
          const product = productMap.get(item.productId);
          return product ? { product, qty: item.qty } : null;
        })
        .filter((line): line is { product: Product; qty: number } => line !== null),
    [cart, productMap],
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const cartSubtotal = useMemo(() => cartLines.reduce((sum, line) => sum + line.product.price * line.qty, 0), [cartLines]);

  const value: ShopState = {
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    toggleWishlist,
    isWishlisted,
    cartCount,
    cartSubtotal,
    cartLines,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used within ShopProvider");
  return context;
}