import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Heart, LogOut, MapPin, Package, User } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { cn } from "@/lib/utils";
import { authService } from "@/services/authService";
import { getAccountDashboard } from "@/services/accountService";
import { formatPrice } from "@/data/products";

const TABS = [
  { key: "overview", label: "Overview", Icon: User },
  { key: "orders", label: "Orders", Icon: Package },
  { key: "wishlist", label: "Wishlist", Icon: Heart },
  { key: "addresses", label: "Addresses", Icon: MapPin },
] as const;

type TabKey = (typeof TABS)[number]["key"];

const Account = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabKey>("overview");

  const userQuery = useQuery({
    queryKey: ["auth", "current-user"],
    queryFn: authService.getCurrentUser,
  });

  const dashboardQuery = useQuery({
    queryKey: ["account", "dashboard", userQuery.data?.id],
    queryFn: () => getAccountDashboard(userQuery.data!.id),
    enabled: Boolean(userQuery.data?.id),
  });

  useEffect(() => {
    const { data } = authService.onAuthStateChange(() => {
      userQuery.refetch();
      dashboardQuery.refetch();
    });

    return () => data.subscription.unsubscribe();
  }, [dashboardQuery, userQuery]);

  const handleSignOut = async () => {
    await authService.signOut();
    await userQuery.refetch();
    navigate("/login");
  };

  const displayName =
    dashboardQuery.data?.profile?.fullName ||
    userQuery.data?.user_metadata?.full_name ||
    userQuery.data?.email?.split("@")[0] ||
    "Customer";

  return (
    <SiteLayout>
      <div className="mx-auto max-w-[1240px] px-4 py-8 md:px-8 md:py-12">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Customer account</p>
            <h1 className="mt-2 text-3xl tracking-tight text-foreground md:text-5xl">My account</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Orders, addresses, and profile details from your live Hurayrah Essentials account.
            </p>
          </div>

          {userQuery.data && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 self-start rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          )}
        </div>

        {userQuery.isLoading ? (
          <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
            <div className="h-64 animate-pulse rounded-2xl bg-muted" />
            <div className="h-80 animate-pulse rounded-2xl bg-muted" />
          </div>
        ) : !userQuery.data ? (
          <AccessCard
            title="Sign in to view your account"
            description="Your customer workspace is now wired to Supabase profiles, orders, addresses, and wishlists."
            actionLabel="Go to sign in"
            actionHref="/login"
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
            <aside className="surface-card h-fit rounded-2xl border border-border p-3">
              <div className="rounded-2xl bg-muted p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Signed in as</p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{displayName}</h2>
                <p className="mt-1 break-all text-sm text-muted-foreground">{userQuery.data.email}</p>
              </div>

              <nav className="mt-3 grid gap-1">
                {TABS.map(({ key, label, Icon }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={cn(
                      "flex items-center gap-2 rounded-xl px-3 py-3 text-left text-sm font-medium transition-colors",
                      tab === key ? "bg-brand text-brand-foreground" : "text-foreground/75 hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                ))}
              </nav>
            </aside>

            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <MetricCard label="Orders placed" value={String(dashboardQuery.data?.orders.length ?? 0)} />
                <MetricCard label="Saved addresses" value={String(dashboardQuery.data?.addresses.length ?? 0)} />
                <MetricCard label="Wishlist items" value={String(dashboardQuery.data?.wishlistCount ?? 0)} />
              </div>

              {dashboardQuery.isLoading ? (
                <div className="h-96 animate-pulse rounded-2xl bg-muted" />
              ) : (
                <>
                  {tab === "overview" && (
                    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                      <SectionCard title="Profile">
                        <div className="grid gap-3 text-sm text-foreground">
                          <Row label="Full name" value={dashboardQuery.data?.profile?.fullName || "Add your name"} />
                          <Row label="Email" value={dashboardQuery.data?.profile?.email || userQuery.data.email} />
                          <Row label="Phone" value={dashboardQuery.data?.profile?.phone || "Add your phone"} />
                          <Row label="Currency" value={dashboardQuery.data?.profile?.preferredCurrency || "INR"} />
                          <Row label="Language" value={dashboardQuery.data?.profile?.preferredLanguage || "en"} />
                        </div>
                      </SectionCard>

                      <SectionCard title="Saved addresses">
                        {(dashboardQuery.data?.addresses.length ?? 0) > 0 ? (
                          <div className="space-y-3">
                            {dashboardQuery.data?.addresses.slice(0, 2).map((address) => (
                              <AddressCard key={address.id} address={address} />
                            ))}
                          </div>
                        ) : (
                          <EmptyState text="No saved addresses yet." />
                        )}
                      </SectionCard>

                      <SectionCard title="Recent orders" className="xl:col-span-2">
                        <OrdersTable rows={dashboardQuery.data?.orders ?? []} />
                      </SectionCard>
                    </div>
                  )}

                  {tab === "orders" && (
                    <SectionCard title="Order history">
                      <OrdersTable rows={dashboardQuery.data?.orders ?? []} />
                    </SectionCard>
                  )}

                  {tab === "wishlist" && (
                    <SectionCard title="Wishlist">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                          You currently have {dashboardQuery.data?.wishlistCount ?? 0} saved item(s).
                        </p>
                        <Link
                          to="/wishlist"
                          className="inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground"
                        >
                          Open wishlist
                        </Link>
                      </div>
                    </SectionCard>
                  )}

                  {tab === "addresses" && (
                    <SectionCard title="Address book">
                      {(dashboardQuery.data?.addresses.length ?? 0) > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2">
                          {dashboardQuery.data?.addresses.map((address) => <AddressCard key={address.id} address={address} />)}
                        </div>
                      ) : (
                        <EmptyState text="No addresses saved yet." />
                      )}
                    </SectionCard>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </SiteLayout>
  );
};

function AccessCard({
  title,
  description,
  actionLabel,
  actionHref,
}: {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}) {
  return (
    <section className="surface-card rounded-2xl border border-border p-8 text-center">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{description}</p>
      <Link
        to={actionHref}
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground"
      >
        {actionLabel}
      </Link>
    </section>
  );
}

function SectionCard({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <section className={cn("surface-card rounded-2xl border border-border p-5 md:p-6", className)}>
      <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface-card rounded-2xl border border-border p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{value}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border py-2 last:border-0 last:pb-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium text-foreground">{value}</span>
    </div>
  );
}

function AddressCard({
  address,
}: {
  address: {
    label: string | null;
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2: string | null;
    landmark: string | null;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    isDefault: boolean;
  };
}) {
  return (
    <div className="rounded-2xl border border-border bg-background p-4 text-sm text-foreground">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold capitalize">{address.label || "address"}</p>
        {address.isDefault && <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-foreground">Default</span>}
      </div>
      <p className="mt-3 font-medium">{address.fullName}</p>
      <p className="mt-1 text-muted-foreground">{address.phone}</p>
      <p className="mt-3 leading-6">
        {address.addressLine1}
        {address.addressLine2 ? `, ${address.addressLine2}` : ""}
        {address.landmark ? `, ${address.landmark}` : ""}
        <br />
        {address.city}, {address.state} {address.postalCode}
        <br />
        {address.country}
      </p>
    </div>
  );
}

function OrdersTable({
  rows,
}: {
  rows: Array<{
    id: string;
    orderNumber: string;
    status: string;
    paymentStatus: string;
    total: number;
    currency: string;
    createdAt: string | null;
    trackingNumber: string | null;
    trackingCarrier: string | null;
    city: string | null;
    country: string | null;
  }>;
}) {
  if (!rows.length) {
    return <EmptyState text="No orders yet." />;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm">
        <thead>
          <tr className="border-b border-border text-left text-muted-foreground">
            <th className="py-3 pr-4 font-medium">Order</th>
            <th className="py-3 pr-4 font-medium">Date</th>
            <th className="py-3 pr-4 font-medium">Total</th>
            <th className="py-3 pr-4 font-medium">Status</th>
            <th className="py-3 font-medium">Tracking</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((order) => (
            <tr key={order.id} className="border-b border-border last:border-0">
              <td className="py-4 pr-4 font-medium text-foreground">{order.orderNumber}</td>
              <td className="py-4 pr-4 text-muted-foreground">
                {order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—"}
              </td>
              <td className="py-4 pr-4 font-medium text-foreground">{formatPrice(order.total, order.currency)}</td>
              <td className="py-4 pr-4">
                <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold capitalize text-brand">
                  {order.status}
                </span>
              </td>
              <td className="py-4 text-muted-foreground">
                {order.trackingNumber ? `${order.trackingCarrier || "Carrier"} · ${order.trackingNumber}` : "Awaiting update"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return <p className="rounded-2xl border border-dashed border-border bg-muted px-4 py-8 text-center text-sm text-muted-foreground">{text}</p>;
}

export default Account;