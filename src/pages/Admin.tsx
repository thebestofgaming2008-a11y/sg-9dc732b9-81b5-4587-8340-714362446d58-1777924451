import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Settings,
  IndianRupee,
  Plus,
  Trash2,
  Edit3,
  X,
  Image as ImageIcon,
  Upload,
} from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useAuth } from "@/contexts/AuthContext";
import {
  listAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImage,
  listAllOrders,
  listAllCustomers,
  updateOrderStatus,
  type ProductInput,
  type AdminOrder,
  type AdminCustomer,
} from "@/services/adminService";
import type { Product } from "@/services/productService";
import { CATEGORIES, formatPrice } from "@/data/products";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const NAV = [
  { key: "dash", label: "Dashboard", Icon: LayoutDashboard },
  { key: "orders", label: "Orders", Icon: ShoppingBag },
  { key: "products", label: "Products", Icon: Package },
  { key: "customers", label: "Customers", Icon: Users },
  { key: "settings", label: "Settings", Icon: Settings },
] as const;

type TabKey = (typeof NAV)[number]["key"];

const STATUS_OPTIONS = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
] as const;

const Admin = () => {
  const { user } = useAuth();
  const [tab, setTab] = useState<TabKey>("dash");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([listAllProducts(), listAllOrders(50), listAllCustomers(100)]).then(
      ([p, o, c]) => {
        if (cancelled) return;
        setProducts(p);
        setOrders(o);
        setCustomers(c);
        setLoading(false);
      },
    );
    return () => {
      cancelled = true;
    };
  }, []);

  const refreshProducts = async () => setProducts(await listAllProducts());
  const refreshOrders = async () => setOrders(await listAllOrders(50));

  const stats = useMemo(() => {
    const revenue = orders
      .filter((o) => o.payment_status === "paid")
      .reduce((s, o) => s + (o.total_inr ?? o.total ?? 0), 0);
    return [
      { label: "Revenue (paid)", value: formatPrice(revenue), Icon: IndianRupee },
      { label: "Orders", value: orders.length.toString(), Icon: ShoppingBag },
      { label: "Customers", value: customers.length.toString(), Icon: Users },
      { label: "Products", value: products.length.toString(), Icon: Package },
    ];
  }, [orders, customers, products]);

  return (
    <SiteLayout>
      <div className="mx-auto max-w-[1440px] px-4 md:px-8 py-8 md:py-12">
        <div className="flex items-end justify-between mb-6 md:mb-8 gap-3 flex-wrap">
          <div>
            <h1 className="text-foreground italic font-bold tracking-tight text-2xl md:text-4xl">
              Admin
            </h1>
            <p className="text-foreground/60 text-sm mt-1">
              Hurayrah Essentials control room
            </p>
          </div>
          {user?.email && (
            <span className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand/10 text-brand px-3 py-1 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-brand" />
              {user.email}
            </span>
          )}
        </div>

        <div className="grid md:grid-cols-[220px_1fr] gap-6">
          <aside className="rounded-2xl border border-border bg-background p-2 h-fit md:sticky md:top-4">
            {NAV.map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-md text-sm font-medium flex items-center gap-2 transition-colors",
                  tab === key
                    ? "bg-brand text-brand-foreground"
                    : "text-foreground/75 hover:bg-foreground/5",
                )}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </aside>

          <div className="space-y-6 min-w-0">
            {loading && <div className="text-foreground/55 text-sm">Loading…</div>}

            {!loading && tab === "dash" && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl border border-border bg-background p-4 md:p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-foreground/55">{s.label}</span>
                        <s.Icon className="h-4 w-4 text-brand" />
                      </div>
                      <p className="mt-2 text-xl md:text-2xl font-semibold text-foreground">
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>
                <Section title="Recent orders">
                  <OrdersTable
                    rows={orders.slice(0, 8)}
                    onStatusChange={async (id, s) => {
                      if (await updateOrderStatus(id, s)) {
                        toast({ title: "Order status updated" });
                        await refreshOrders();
                      }
                    }}
                  />
                </Section>
              </>
            )}

            {!loading && tab === "orders" && (
              <Section title="All orders">
                <OrdersTable
                  rows={orders}
                  onStatusChange={async (id, s) => {
                    if (await updateOrderStatus(id, s)) {
                      toast({ title: "Order status updated" });
                      await refreshOrders();
                    }
                  }}
                />
              </Section>
            )}

            {!loading && tab === "products" && (
              <Section
                title="Products"
                action={
                  <button
                    onClick={() => setCreating(true)}
                    className="rounded-md bg-brand text-brand-foreground text-sm font-semibold px-4 py-2 hover:opacity-95 inline-flex items-center gap-1.5"
                  >
                    <Plus className="h-4 w-4" />
                    Add product
                  </button>
                }
              >
                <ProductsTable
                  products={products}
                  onEdit={setEditing}
                  onDelete={async (p) => {
                    if (!confirm(`Delete "${p.name}"?`)) return;
                    if (await deleteProduct(p.id)) {
                      toast({ title: "Product deleted" });
                      await refreshProducts();
                    } else {
                      toast({ title: "Could not delete", variant: "destructive" });
                    }
                  }}
                />
              </Section>
            )}

            {!loading && tab === "customers" && (
              <Section title="Customers">
                <CustomersTable rows={customers} />
              </Section>
            )}

            {!loading && tab === "settings" && (
              <Section title="Settings">
                <p className="text-sm text-foreground/65 leading-relaxed">
                  Store settings (payment providers, shipping zones, taxes,
                  currencies) live here. Sensitive secrets — Razorpay keys,
                  Stripe keys, SMTP — are managed inside Supabase{" "}
                  <strong>function secrets</strong> only, never in client code.
                </p>
              </Section>
            )}
          </div>
        </div>
      </div>

      {(creating || editing) && (
        <ProductDrawer
          product={editing ?? undefined}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSaved={async () => {
            setCreating(false);
            setEditing(null);
            await refreshProducts();
          }}
        />
      )}
    </SiteLayout>
  );
};

function Section({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-background p-5 md:p-6">
      <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
        <h2 className="font-semibold text-foreground text-base md:text-lg">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function OrdersTable({
  rows,
  onStatusChange,
}: {
  rows: AdminOrder[];
  onStatusChange: (id: string, s: string) => Promise<void>;
}) {
  if (rows.length === 0)
    return <p className="text-sm text-foreground/60">No orders yet.</p>;
  return (
    <div className="overflow-x-auto -mx-2">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-foreground/55 border-b border-border">
            <th className="font-medium py-2 px-2">Order</th>
            <th className="font-medium py-2 px-2">Customer</th>
            <th className="font-medium py-2 px-2">Date</th>
            <th className="font-medium py-2 px-2">Total</th>
            <th className="font-medium py-2 px-2">Payment</th>
            <th className="font-medium py-2 px-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-border last:border-0">
              <td className="py-3 px-2 font-mono text-xs">
                {r.order_number ?? r.id.slice(0, 8)}
              </td>
              <td className="py-3 px-2">
                {r.customer_name ?? r.customer_email ?? "—"}
              </td>
              <td className="py-3 px-2 text-foreground/70">
                {r.created_at ? new Date(r.created_at).toLocaleDateString() : "—"}
              </td>
              <td className="py-3 px-2 font-medium">
                {formatPrice(r.total_inr ?? r.total)}
              </td>
              <td className="py-3 px-2 capitalize text-foreground/70">
                {r.payment_status ?? "—"}
              </td>
              <td className="py-3 px-2">
                <select
                  value={r.status ?? "pending"}
                  onChange={(e) => onStatusChange(r.id, e.target.value)}
                  className="text-xs rounded-full bg-brand/10 text-brand px-2 py-1 border border-transparent hover:border-brand focus:outline-none capitalize"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductsTable({
  products,
  onEdit,
  onDelete,
}: {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (p: Product) => void;
}) {
  if (products.length === 0)
    return (
      <p className="text-sm text-foreground/60">
        No products yet — add your first one.
      </p>
    );
  return (
    <div className="overflow-x-auto -mx-2">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-foreground/55 border-b border-border">
            <th className="font-medium py-2 px-2">Product</th>
            <th className="font-medium py-2 px-2">Category</th>
            <th className="font-medium py-2 px-2">Price</th>
            <th className="font-medium py-2 px-2">Stock</th>
            <th className="font-medium py-2 px-2">Status</th>
            <th className="font-medium py-2 px-2"></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-b border-border last:border-0">
              <td className="py-3 px-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-md bg-placeholder shrink-0 overflow-hidden">
                    {p.cover_image_url && (
                      <img
                        src={p.cover_image_url}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <span className="font-medium line-clamp-1">{p.name}</span>
                </div>
              </td>
              <td className="py-3 px-2 capitalize text-foreground/70">
                {p.category ?? "—"}
              </td>
              <td className="py-3 px-2">{formatPrice(p.price_inr)}</td>
              <td className="py-3 px-2 text-foreground/70">
                {p.stock_quantity ?? "—"}
              </td>
              <td className="py-3 px-2">
                <span
                  className={cn(
                    "inline-block rounded-full px-2 py-0.5 text-xs font-medium",
                    p.is_active
                      ? "bg-brand/10 text-brand"
                      : "bg-foreground/10 text-foreground/60",
                  )}
                >
                  {p.is_active ? "Active" : "Hidden"}
                </span>
              </td>
              <td className="py-3 px-2 text-right">
                <div className="inline-flex gap-1">
                  <button
                    onClick={() => onEdit(p)}
                    aria-label="Edit"
                    className="h-8 w-8 grid place-items-center rounded-md hover:bg-foreground/5"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(p)}
                    aria-label="Delete"
                    className="h-8 w-8 grid place-items-center rounded-md hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CustomersTable({ rows }: { rows: AdminCustomer[] }) {
  if (rows.length === 0)
    return <p className="text-sm text-foreground/60">No customers yet.</p>;
  return (
    <div className="overflow-x-auto -mx-2">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-foreground/55 border-b border-border">
            <th className="font-medium py-2 px-2">Name</th>
            <th className="font-medium py-2 px-2">Email</th>
            <th className="font-medium py-2 px-2">Phone</th>
            <th className="font-medium py-2 px-2">Orders</th>
            <th className="font-medium py-2 px-2">Spent</th>
            <th className="font-medium py-2 px-2">Joined</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-border last:border-0">
              <td className="py-3 px-2 font-medium">{r.full_name ?? "—"}</td>
              <td className="py-3 px-2 text-foreground/70">{r.email ?? "—"}</td>
              <td className="py-3 px-2 text-foreground/70">{r.phone ?? "—"}</td>
              <td className="py-3 px-2">{r.total_orders ?? 0}</td>
              <td className="py-3 px-2">{formatPrice(r.total_spent ?? 0)}</td>
              <td className="py-3 px-2 text-foreground/70">
                {r.created_at ? new Date(r.created_at).toLocaleDateString() : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductDrawer({
  product,
  onClose,
  onSaved,
}: {
  product?: Product;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<ProductInput>({
    name: product?.name ?? "",
    slug: product?.slug ?? null,
    short_description: product?.short_description ?? "",
    description: product?.description ?? "",
    author: product?.author ?? "",
    publisher: product?.publisher ?? "",
    price_inr: product?.price_inr ?? 0,
    sale_price_inr: product?.sale_price_inr ?? null,
    category: product?.category ?? "books",
    cover_image_url: product?.cover_image_url ?? null,
    images: product?.images ?? [],
    badge: product?.badge ?? null,
    stock_quantity: product?.stock_quantity ?? 0,
    is_active: product?.is_active ?? true,
    is_featured: product?.is_featured ?? false,
    is_bestseller: product?.is_bestseller ?? false,
    is_new_arrival: product?.is_new_arrival ?? false,
    is_on_sale: product?.is_on_sale ?? false,
    tags: product?.tags ?? [],
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File) => {
    setUploading(true);
    const url = await uploadProductImage(file);
    setUploading(false);
    if (url) {
      setForm((f) => ({ ...f, cover_image_url: url }));
      toast({ title: "Image uploaded" });
    } else {
      toast({
        title: "Upload failed",
        description: "Check the storage bucket exists and has admin write access.",
        variant: "destructive",
      });
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, price: form.price_inr };
    const result = product
      ? await updateProduct(product.id, payload)
      : await createProduct(payload);
    setSaving(false);
    if (result) {
      toast({ title: product ? "Product updated" : "Product created" });
      onSaved();
    } else {
      toast({ title: "Could not save product", variant: "destructive" });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="absolute right-0 top-0 h-full w-full max-w-[560px] bg-background overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-foreground text-lg italic">
            {product ? "Edit product" : "New product"}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="h-9 w-9 grid place-items-center rounded-md hover:bg-foreground/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <span className="block text-xs font-medium text-foreground/70 mb-1.5">
              Cover image
            </span>
            <div className="flex gap-3 items-start">
              <div className="h-24 w-24 rounded-lg bg-placeholder overflow-hidden border border-border shrink-0">
                {form.cover_image_url ? (
                  <img
                    src={form.cover_image_url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full grid place-items-center text-foreground/30">
                    <ImageIcon className="h-6 w-6" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <label className="inline-flex items-center gap-2 text-sm rounded-md border border-border px-3 py-2 cursor-pointer hover:border-brand transition-colors">
                  <Upload className="h-4 w-4" />
                  {uploading ? "Uploading…" : "Upload image"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUpload(f);
                    }}
                  />
                </label>
                <input
                  type="url"
                  value={form.cover_image_url ?? ""}
                  onChange={(e) =>
                    setForm({ ...form, cover_image_url: e.target.value || null })
                  }
                  placeholder="…or paste image URL"
                  className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
                />
              </div>
            </div>
          </div>

          <Field
            label="Name"
            value={form.name}
            onChange={(v) => setForm({ ...form, name: v })}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Field
              label="Slug"
              value={form.slug ?? ""}
              onChange={(v) => setForm({ ...form, slug: v || null })}
              placeholder="auto"
            />
            <SelectField
              label="Category"
              value={form.category ?? "books"}
              onChange={(v) => setForm({ ...form, category: v })}
              options={CATEGORIES.map((c) => ({ value: c.key, label: c.label }))}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field
              label="Author"
              value={form.author ?? ""}
              onChange={(v) => setForm({ ...form, author: v || null })}
            />
            <Field
              label="Publisher"
              value={form.publisher ?? ""}
              onChange={(v) => setForm({ ...form, publisher: v || null })}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <NumberField
              label="Price (INR)"
              value={form.price_inr}
              onChange={(v) => setForm({ ...form, price_inr: v })}
              required
            />
            <NumberField
              label="Sale price (INR)"
              value={form.sale_price_inr ?? 0}
              onChange={(v) =>
                setForm({
                  ...form,
                  sale_price_inr: v > 0 ? v : null,
                  is_on_sale: v > 0,
                })
              }
            />
            <NumberField
              label="Stock"
              value={form.stock_quantity ?? 0}
              onChange={(v) => setForm({ ...form, stock_quantity: v })}
            />
            <Field
              label="Badge"
              value={form.badge ?? ""}
              onChange={(v) => setForm({ ...form, badge: v || null })}
              placeholder="e.g. Bestseller"
            />
          </div>

          <TextAreaField
            label="Short description"
            value={form.short_description ?? ""}
            onChange={(v) => setForm({ ...form, short_description: v || null })}
            rows={2}
          />
          <TextAreaField
            label="Full description"
            value={form.description ?? ""}
            onChange={(v) => setForm({ ...form, description: v || null })}
            rows={5}
          />

          <div className="grid grid-cols-2 gap-2 text-sm pt-2 border-t border-border">
            <Toggle
              label="Active (visible)"
              value={form.is_active ?? true}
              onChange={(v) => setForm({ ...form, is_active: v })}
            />
            <Toggle
              label="Featured"
              value={form.is_featured ?? false}
              onChange={(v) => setForm({ ...form, is_featured: v })}
            />
            <Toggle
              label="Bestseller"
              value={form.is_bestseller ?? false}
              onChange={(v) => setForm({ ...form, is_bestseller: v })}
            />
            <Toggle
              label="New arrival"
              value={form.is_new_arrival ?? false}
              onChange={(v) => setForm({ ...form, is_new_arrival: v })}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4 sticky bottom-0 bg-background pb-1 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-border px-4 py-2 text-sm hover:bg-foreground/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-brand text-brand-foreground text-sm font-semibold px-5 py-2 hover:opacity-95 disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save product"}
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  ...props
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  return (
    <label className="block text-sm">
      <span className="block text-foreground/70 mb-1.5 text-xs font-medium">
        {label}
      </span>
      <input
        {...props}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:border-brand transition-colors"
      />
    </label>
  );
}

function NumberField({
  label,
  value,
  onChange,
  required,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  required?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="block text-foreground/70 mb-1.5 text-xs font-medium">
        {label}
      </span>
      <input
        type="number"
        min={0}
        step="any"
        required={required}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:border-brand transition-colors"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block text-sm">
      <span className="block text-foreground/70 mb-1.5 text-xs font-medium">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:border-brand transition-colors resize-none"
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block text-sm">
      <span className="block text-foreground/70 mb-1.5 text-xs font-medium">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:border-brand"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
        className="accent-brand h-4 w-4"
      />
      <span className="text-foreground/75">{label}</span>
    </label>
  );
}

export default Admin;