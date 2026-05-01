import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { MessageSquare, Package, ShieldCheck, ShoppingBag, Users } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { authService } from "@/services/authService";
import { getAdminDashboard } from "@/services/adminService";
import { formatPrice } from "@/data/products";

const ADMIN_EMAIL = "thebestofgaming2008@gmail.com";

const Admin = () => {
  const userQuery = useQuery({
    queryKey: ["auth", "current-user"],
    queryFn: authService.getCurrentUser,
  });

  const dashboardQuery = useQuery({
    queryKey: ["admin", "dashboard", userQuery.data?.id],
    queryFn: () => getAdminDashboard(userQuery.data!.id),
    enabled: Boolean(userQuery.data?.id),
  });

  useEffect(() => {
    const { data } = authService.onAuthStateChange(() => {
      userQuery.refetch();
      dashboardQuery.refetch();
    });

    return () => data.subscription.unsubscribe();
  }, [dashboardQuery, userQuery]);

  const stats = dashboardQuery.data
    ? [
        { label: "Active products", value: String(dashboardQuery.data.counts.activeProducts), Icon: Package },
        { label: "Orders", value: String(dashboardQuery.data.counts.totalOrders), Icon: ShoppingBag },
        { label: "Customer profiles", value: String(dashboardQuery.data.counts.customerProfiles), Icon: Users },
        { label: "Open support", value: String(dashboardQuery.data.counts.openSupport), Icon: MessageSquare },
      ]
    : [];

  return (
    <SiteLayout>
      <div className="mx-auto max-w-[1440px] px-4 py-8 md:px-8 md:py-12">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Admin workspace</p>
            <h1 className="mt-2 text-3xl tracking-tight text-foreground md:text-5xl">Control room</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Products, orders, customer profiles, and support queue pulled from the live Supabase project.
            </p>
          </div>

          {dashboardQuery.data && (
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-brand px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-foreground">
              <ShieldCheck className="h-4 w-4" />
              {dashboardQuery.data.role.replace("_", " ")}
            </span>
          )}
        </div>

        {userQuery.isLoading ? (
          <div className="h-96 animate-pulse rounded-2xl bg-muted" />
        ) : !userQuery.data ? (
          <AccessCard
            title="Admin sign-in required"
            description={`Use ${ADMIN_EMAIL} to access the protected workspace once the role is attached to that user in Supabase.`}
            actionHref="/login"
            actionLabel="Go to sign in"
          />
        ) : dashboardQuery.isLoading ? (
          <div className="h-96 animate-pulse rounded-2xl bg-muted" />
        ) : !dashboardQuery.data ? (
          <AccessCard
            title="Admin role not detected"
            description={`This view is restricted to admin and super admin roles. The intended admin account is ${ADMIN_EMAIL}.`}
            actionHref="/account"
            actionLabel="Back to account"
          />
        ) : (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {stats.map(({ label, value, Icon }) => (
                <section key={label} className="surface-card rounded-2xl border border-border p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-medium text-muted-foreground">{label}</p>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-soft text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="mt-4 text-4xl font-semibold tracking-tight text-foreground">{value}</p>
                </section>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
              <SectionCard title="Recent orders">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-sm">
                    <thead>
                      <tr className="border-b border-border text-left text-muted-foreground">
                        <th className="py-3 pr-4 font-medium">Order</th>
                        <th className="py-3 pr-4 font-medium">Customer</th>
                        <th className="py-3 pr-4 font-medium">Status</th>
                        <th className="py-3 pr-4 font-medium">Payment</th>
                        <th className="py-3 font-medium">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboardQuery.data.recentOrders.map((order) => (
                        <tr key={order.id} className="border-b border-border last:border-0">
                          <td className="py-4 pr-4 font-medium text-foreground">{order.orderNumber}</td>
                          <td className="py-4 pr-4 text-muted-foreground">{order.customer}</td>
                          <td className="py-4 pr-4">
                            <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold capitalize text-brand">
                              {order.status}
                            </span>
                          </td>
                          <td className="py-4 pr-4 capitalize text-muted-foreground">{order.paymentStatus}</td>
                          <td className="py-4 font-medium text-foreground">{formatPrice(order.total, order.currency)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </SectionCard>

              <SectionCard title="Support queue">
                <div className="space-y-3">
                  {dashboardQuery.data.supportQueue.length ? (
                    dashboardQuery.data.supportQueue.map((ticket) => (
                      <div key={ticket.id} className="rounded-2xl border border-border bg-background p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-medium text-foreground">{ticket.subject || "Support enquiry"}</p>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {ticket.name} · {ticket.email}
                            </p>
                          </div>
                          <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-foreground">
                            {ticket.status}
                          </span>
                        </div>
                        <p className="mt-3 text-xs text-muted-foreground">
                          {ticket.createdAt
                            ? new Date(ticket.createdAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "—"}
                        </p>
                      </div>
                    ))
                  ) : (
                    <EmptyState text="Support inbox is clear." />
                  )}
                </div>
              </SectionCard>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
              <SectionCard title="Product watchlist">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-sm">
                    <thead>
                      <tr className="border-b border-border text-left text-muted-foreground">
                        <th className="py-3 pr-4 font-medium">Product</th>
                        <th className="py-3 pr-4 font-medium">Category</th>
                        <th className="py-3 pr-4 font-medium">Price</th>
                        <th className="py-3 font-medium">Stock</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboardQuery.data.recentProducts.map((product) => (
                        <tr key={product.id} className="border-b border-border last:border-0">
                          <td className="py-4 pr-4">
                            <div>
                              <p className="font-medium text-foreground">{product.name}</p>
                              <p className="text-xs text-muted-foreground">{product.isActive ? "Visible" : "Hidden"}</p>
                            </div>
                          </td>
                          <td className="py-4 pr-4 text-muted-foreground">{product.category || "Unsorted"}</td>
                          <td className="py-4 pr-4 font-medium text-foreground">{formatPrice(product.priceInr, "INR")}</td>
                          <td className="py-4 text-muted-foreground">{product.stockQuantity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </SectionCard>

              <SectionCard title="Operational note">
                <div className="rounded-2xl border border-brand/15 bg-brand/5 p-5">
                  <p className="text-sm leading-6 text-foreground">
                    The live admin now reads from products, orders, profiles, and support messages. Security hardening is being applied separately to
                    remove unsafe public read policies while keeping storefront product and category browsing public.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      to="/shop"
                      className="inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground"
                    >
                      Review storefront
                    </Link>
                    <Link
                      to="/account"
                      className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground"
                    >
                      Open customer account
                    </Link>
                  </div>
                </div>
              </SectionCard>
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
  actionHref,
  actionLabel,
}: {
  title: string;
  description: string;
  actionHref: string;
  actionLabel: string;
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

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="surface-card rounded-2xl border border-border p-5 md:p-6">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function EmptyState({ text }: { text: string }) {
  return <p className="rounded-2xl border border-dashed border-border bg-muted px-4 py-8 text-center text-sm text-muted-foreground">{text}</p>;
}

export default Admin;