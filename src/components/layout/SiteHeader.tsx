import { Search, Heart, Menu, ShoppingBag, User, ShieldCheck, Globe, X } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import logo from "@/assets/logo-header.png";
import { useCatalogCategories } from "@/hooks/useCatalog";
import { cn } from "@/lib/utils";
import { authService } from "@/services/authService";
import { useShop } from "@/store/shop";

const PRIMARY_LINKS = [
  { to: "/shop", label: "Shop all" },
  { to: "/track", label: "Track order" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { cartCount, wishlist } = useShop();

  const categoriesQuery = useCatalogCategories();
  const authQuery = useQuery({
    queryKey: ["auth", "current-user"],
    queryFn: authService.getCurrentUser,
  });

  useEffect(() => {
    const { data } = authService.onAuthStateChange(() => {
      authQuery.refetch();
    });

    return () => data.subscription.unsubscribe();
  }, [authQuery]);

  const visibleCategories = useMemo(
    () => (categoriesQuery.data ?? []).filter((category) => category.count > 0).slice(0, 5),
    [categoriesQuery.data],
  );

  const isAdmin = authQuery.data?.role === "admin" || authQuery.data?.role === "super_admin";
  const accountLabel = authQuery.data?.email ? "My account" : "Sign in";

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextQuery = query.trim();
    navigate(nextQuery ? `/shop?q=${encodeURIComponent(nextQuery)}` : "/shop");
    setMenuOpen(false);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "rounded-full px-3 py-2 text-sm font-medium transition-colors",
      isActive ? "bg-brand text-brand-foreground" : "text-foreground/72 hover:bg-muted hover:text-foreground",
    );

  return (
    <>
      <div className="border-b border-border bg-brand text-brand-foreground">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs md:px-8">
          <div className="inline-flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Trusted Islamic bookseller with real-time catalog updates</span>
          </div>
          <div className="flex items-center gap-4 text-brand-foreground/90">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              India and international delivery
            </span>
            <span>{visibleCategories.length || "0"} live shelves</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border/70 bg-header-surface/95 backdrop-blur">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 py-4">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-brand hover:text-brand md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Hurayrah Essentials home">
              <img src={logo} alt="Hurayrah Essentials" className="h-11 w-auto object-contain md:h-14" />
              <div className="hidden min-w-0 lg:block">
                <p className="font-serif text-2xl font-semibold tracking-tight text-foreground">Hurayrah Essentials</p>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Books · Modest essentials · Gifting</p>
              </div>
            </Link>

            <div className="flex items-center justify-end gap-1.5 md:gap-2">
              <Link
                to="/wishlist"
                aria-label="Wishlist"
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -right-1 -top-1 inline-flex min-w-[18px] items-center justify-center rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold text-accent-foreground">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                aria-label="Cart"
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 inline-flex min-w-[18px] items-center justify-center rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-semibold text-brand-foreground">
                  {cartCount}
                </span>
              </Link>

              <Link
                to="/account"
                className="hidden items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand md:inline-flex"
              >
                <User className="h-4 w-4" />
                {accountLabel}
              </Link>

              {isAdmin && (
                <Link
                  to="/admin"
                  className="hidden items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground md:inline-flex"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Admin
                </Link>
              )}
            </div>
          </div>

          <div className="grid gap-4 border-t border-border/70 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <form onSubmit={submitSearch} className="min-w-0">
              <label className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 shadow-sm transition-colors focus-within:border-brand">
                <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search books, authors, or essentials"
                  className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                  aria-label="Search products"
                />
              </label>
            </form>

            <nav className="hidden overflow-x-auto md:block">
              <ul className="flex items-center gap-1.5">
                {PRIMARY_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to} className={navLinkClass} end={item.to === "/shop"}>
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="hidden border-t border-border/70 py-3 md:block">
            <div className="flex flex-wrap items-center gap-2">
              {visibleCategories.map((category) => (
                <Link
                  key={category.key}
                  to={`/category/${category.key}`}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-foreground transition-colors hover:border-brand hover:text-brand"
                >
                  {category.label}
                  <span className="ml-2 text-xs tabular-nums text-muted-foreground">{category.count}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-foreground/45 backdrop-blur-sm md:hidden" onClick={() => setMenuOpen(false)}>
          <aside
            className="surface-card absolute left-0 top-0 flex h-full w-[88%] max-w-[360px] flex-col gap-6 border-r border-border bg-background p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-serif text-2xl font-semibold text-foreground">Hurayrah</p>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Essentials</p>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={submitSearch}>
              <label className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search the catalog"
                  className="w-full bg-transparent text-sm outline-none"
                  aria-label="Search products"
                />
              </label>
            </form>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Browse</p>
              <div className="grid gap-2">
                {PRIMARY_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/account"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium text-foreground"
                >
                  {accountLabel}
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-brand-foreground"
                  >
                    Admin workspace
                  </Link>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Live shelves</p>
              <div className="flex flex-wrap gap-2">
                {visibleCategories.map((category) => (
                  <Link
                    key={category.key}
                    to={`/category/${category.key}`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-foreground"
                  >
                    {category.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}