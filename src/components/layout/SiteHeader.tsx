import { ChevronDown, Heart, LayoutDashboard, LogOut, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "@/assets/logo-header.png";
import { useShop } from "@/store/shop";
import { useAuth } from "@/contexts/AuthContext";
import { BOOK_SUBJECTS } from "@/data/products";
import { cn } from "@/lib/utils";

const ICON_BUTTON =
  "relative inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-all duration-150 hover:bg-foreground/[0.06] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-1 focus-visible:ring-offset-hero";

const BADGE =
  "absolute -top-1 -right-1 h-[18px] min-w-[18px] px-1 grid place-items-center rounded-full bg-brand text-brand-foreground text-[10px] font-semibold leading-none tabular-nums shadow-sm";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [booksOpen, setBooksOpen] = useState(false);
  const [mobileBooksOpen, setMobileBooksOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { cartCount, wishlist } = useShop();
  const { user, isAdmin, signOut } = useAuth();
  const booksRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setBooksOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (booksRef.current && !booksRef.current.contains(e.target as Node)) setBooksOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "relative inline-block py-2.5 transition-colors text-sm md:text-[15px] whitespace-nowrap",
      isActive
        ? "text-hero-foreground font-semibold after:absolute after:left-0 after:right-0 after:-bottom-px after:h-[2px] after:bg-brand after:rounded-full"
        : "text-foreground/75 hover:text-brand",
    );

  const handleSignOut = async () => {
    await signOut();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <>
      <div className="bg-brand text-brand-foreground relative z-30">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-4 py-2 text-[11px] sm:text-xs md:text-sm">
          <span className="hidden sm:block w-[80px]" aria-hidden />
          <p className="flex-1 text-center truncate">
            International orders may incur customs / import duties
          </p>
          <button
            type="button"
            className="flex items-center gap-1 rounded-sm px-2 py-0.5 hover:bg-white/10 transition-colors shrink-0"
            aria-label="Currency: Indian Rupees"
          >
            <ChevronDown className="h-3 w-3" aria-hidden />
            <span className="font-medium">INR</span>
            <span aria-hidden>₹</span>
          </button>
        </div>
      </div>

      <header className="relative z-20 bg-hero border-b border-foreground/[0.12]">
        <div className="mx-auto max-w-[1440px] grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:gap-4 px-3 sm:px-4 py-2.5 sm:py-3 md:px-8 md:py-4">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className={ICON_BUTTON}
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            to="/"
            className="flex justify-center min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 rounded-md"
            aria-label="Hurayrah Essentials home"
          >
            <img
              src={logo}
              alt="Hurayrah Essentials"
              className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-0.5 sm:gap-1">
            {isAdmin && (
              <Link
                to="/admin"
                aria-label="Admin dashboard"
                className={cn(ICON_BUTTON, "text-brand")}
                title="Admin dashboard"
              >
                <LayoutDashboard className="h-5 w-5" />
              </Link>
            )}
            <Link to="/wishlist" aria-label={`Wishlist (${wishlist.length} items)`} className={ICON_BUTTON}>
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && <span className={BADGE}>{wishlist.length}</span>}
            </Link>
            <Link
              to={user ? "/account" : "/login"}
              aria-label={user ? "Your account" : "Sign in"}
              className={ICON_BUTTON}
            >
              <User className="h-5 w-5" />
            </Link>
            <Link to="/cart" aria-label={`Cart (${cartCount} items)`} className={ICON_BUTTON}>
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && <span className={BADGE}>{cartCount}</span>}
            </Link>
          </div>
        </div>

        <form
          onSubmit={submitSearch}
          className="mx-auto max-w-[1440px] px-3 sm:px-4 md:px-8 pb-2.5 sm:pb-3 md:pb-4"
        >
          <label className="mx-auto flex items-center gap-2 rounded-xl bg-header-surface border border-foreground/10 px-3 py-2 sm:py-2.5 md:py-3 max-w-[640px] focus-within:border-brand focus-within:shadow-sm transition-all">
            <Search className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground shrink-0" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, ISBN, publisher…"
              className="bg-transparent flex-1 min-w-0 text-sm md:text-base outline-none placeholder:text-muted-foreground"
              aria-label="Search products"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </form>

        <nav className="mx-auto max-w-[1440px] px-3 sm:px-4 md:px-8">
          <ul className="flex md:justify-center items-center gap-5 sm:gap-7 md:gap-10 overflow-x-auto no-scrollbar -mx-1 px-1">
            <li className="shrink-0">
              <NavLink to="/shop" className={navLinkClass} end>
                Shop all
              </NavLink>
            </li>

            <li className="shrink-0 relative" ref={booksRef}>
              <button
                type="button"
                onClick={() => setBooksOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1 py-2.5 text-sm md:text-[15px] transition-colors whitespace-nowrap",
                  booksOpen ? "text-brand" : "text-foreground/75 hover:text-brand",
                )}
                aria-haspopup="menu"
                aria-expanded={booksOpen}
              >
                Books
                <ChevronDown
                  className={cn("h-3.5 w-3.5 transition-transform", booksOpen && "rotate-180")}
                />
              </button>
              {booksOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-30">
                  <div className="min-w-[240px] rounded-xl border border-border bg-background shadow-xl py-2">
                    <Link
                      to="/category/books"
                      onClick={() => setBooksOpen(false)}
                      className="block px-4 py-2 text-sm font-semibold text-foreground hover:bg-hero/60 hover:text-brand transition-colors"
                    >
                      All books
                    </Link>
                    <div className="my-1 mx-3 border-t border-border" />
                    <p className="px-4 pt-1 pb-1 text-[10px] uppercase tracking-wider text-foreground/50">
                      Subjects
                    </p>
                    {BOOK_SUBJECTS.map((s) => (
                      <Link
                        key={s.key}
                        to={`/category/${s.key}`}
                        onClick={() => setBooksOpen(false)}
                        className="block px-4 py-1.5 text-sm text-foreground/80 hover:bg-hero/60 hover:text-brand transition-colors"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>

            <li className="shrink-0">
              <NavLink to="/category/clothing" className={navLinkClass}>
                Clothing
              </NavLink>
            </li>
            <li className="shrink-0">
              <NavLink to="/category/children" className={navLinkClass}>
                Children
              </NavLink>
            </li>
            <li className="shrink-0">
              <NavLink to="/track" className={navLinkClass}>
                Track order
              </NavLink>
            </li>
            <li className="shrink-0">
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            className="absolute left-0 top-0 h-full w-[85%] max-w-[340px] bg-background shadow-xl p-5 flex flex-col gap-1 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold italic text-lg">Menu</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="h-9 w-9 grid place-items-center rounded-md hover:bg-foreground/5 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {user && (
              <div className="mb-2 rounded-lg bg-hero/60 px-3 py-2.5">
                <p className="text-[11px] uppercase tracking-wider text-foreground/50">Signed in as</p>
                <p className="text-sm font-medium text-foreground truncate">{user.email}</p>
              </div>
            )}

            <nav className="flex flex-col">
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="py-3 border-b border-border text-base font-semibold text-brand hover:underline inline-flex items-center gap-2"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Admin dashboard
                </Link>
              )}

              <Link
                to="/shop"
                onClick={() => setMenuOpen(false)}
                className="py-3 border-b border-border text-base text-foreground hover:text-brand transition-colors"
              >
                Shop all
              </Link>

              <button
                type="button"
                onClick={() => setMobileBooksOpen((v) => !v)}
                className="flex items-center justify-between py-3 border-b border-border text-base text-foreground hover:text-brand transition-colors"
                aria-expanded={mobileBooksOpen}
              >
                Books
                <ChevronDown
                  className={cn("h-4 w-4 transition-transform", mobileBooksOpen && "rotate-180")}
                />
              </button>
              {mobileBooksOpen && (
                <div className="flex flex-col bg-hero/40 border-b border-border">
                  <Link
                    to="/category/books"
                    onClick={() => setMenuOpen(false)}
                    className="py-2.5 pl-4 text-sm font-semibold text-foreground hover:text-brand"
                  >
                    All books
                  </Link>
                  {BOOK_SUBJECTS.map((s) => (
                    <Link
                      key={s.key}
                      to={`/category/${s.key}`}
                      onClick={() => setMenuOpen(false)}
                      className="py-2 pl-6 text-sm text-foreground/75 hover:text-brand"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}

              <Link
                to="/category/clothing"
                onClick={() => setMenuOpen(false)}
                className="py-3 border-b border-border text-base text-foreground hover:text-brand"
              >
                Clothing
              </Link>
              <Link
                to="/category/children"
                onClick={() => setMenuOpen(false)}
                className="py-3 border-b border-border text-base text-foreground hover:text-brand"
              >
                Children
              </Link>
              <Link
                to="/track"
                onClick={() => setMenuOpen(false)}
                className="py-3 border-b border-border text-base text-foreground hover:text-brand"
              >
                Track order
              </Link>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="py-3 border-b border-border text-base text-foreground hover:text-brand"
              >
                Contact
              </Link>

              <div className="mt-3 pt-3 border-t border-border">
                {user ? (
                  <>
                    <Link
                      to="/account"
                      onClick={() => setMenuOpen(false)}
                      className="py-3 block text-base text-foreground hover:text-brand"
                    >
                      Account
                    </Link>
                    <Link
                      to="/wishlist"
                      onClick={() => setMenuOpen(false)}
                      className="py-3 block text-base text-foreground hover:text-brand"
                    >
                      Wishlist
                    </Link>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="py-3 inline-flex items-center gap-2 text-base text-foreground/70 hover:text-brand transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMenuOpen(false)}
                      className="py-3 block text-base font-semibold text-brand hover:underline"
                    >
                      Sign in / Create account
                    </Link>
                    <Link
                      to="/wishlist"
                      onClick={() => setMenuOpen(false)}
                      className="py-3 block text-base text-foreground hover:text-brand"
                    >
                      Wishlist
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}