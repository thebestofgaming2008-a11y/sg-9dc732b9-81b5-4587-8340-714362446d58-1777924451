import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { ADMIN_ROLES } from "@/services/authService";

type UserRole = Database["public"]["Enums"]["user_role"];
type OrderRow = Database["public"]["Tables"]["orders"]["Row"];
type ProductRow = Database["public"]["Tables"]["products"]["Row"];
type SupportRow = Database["public"]["Tables"]["support_messages"]["Row"];

export interface AdminDashboard {
  role: UserRole;
  counts: {
    activeProducts: number;
    totalOrders: number;
    customerProfiles: number;
    openSupport: number;
  };
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    customer: string;
    status: string;
    paymentStatus: string;
    total: number;
    currency: string;
    createdAt: string | null;
  }>;
  recentProducts: Array<{
    id: string;
    name: string;
    category: string | null;
    priceInr: number;
    stockQuantity: number;
    isActive: boolean;
    updatedAt: string | null;
  }>;
  supportQueue: Array<{
    id: string;
    name: string;
    email: string;
    subject: string | null;
    status: string;
    createdAt: string | null;
  }>;
}

async function getAdminRole(userId: string): Promise<UserRole | null> {
  const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId);

  console.log("getAdminRole", { userId, data, error });

  if (error) throw error;

  const roles = (data ?? []).map((entry) => entry.role);
  if (roles.includes("super_admin")) return "super_admin";
  if (roles.includes("admin")) return "admin";
  return null;
}

export async function getAdminDashboard(userId: string): Promise<AdminDashboard | null> {
  const role = await getAdminRole(userId);

  if (!role || !ADMIN_ROLES.includes(role)) {
    return null;
  }

  const [activeProductsResult, totalOrdersResult, customerProfilesResult, openSupportResult, recentOrdersResult, recentProductsResult, supportQueueResult] =
    await Promise.all([
      supabase.from("products").select("id", { count: "exact", head: true }).eq("is_active", true),
      supabase.from("orders").select("id", { count: "exact", head: true }),
      supabase.from("profiles").select("id", { count: "exact", head: true }),
      supabase.from("support_messages").select("id", { count: "exact", head: true }).in("status", ["new", "open", "replied"]),
      supabase
        .from("orders")
        .select("id, order_number, shipping_name, status, payment_status, total, currency, created_at")
        .order("created_at", { ascending: false })
        .limit(6),
      supabase
        .from("products")
        .select("id, name, category, price_inr, stock_quantity, is_active, updated_at")
        .order("updated_at", { ascending: false })
        .limit(6),
      supabase
        .from("support_messages")
        .select("id, name, email, subject, status, created_at")
        .order("created_at", { ascending: false })
        .limit(6),
    ]);

  console.log("getAdminDashboard", {
    role,
    counts: {
      activeProducts: activeProductsResult.count,
      totalOrders: totalOrdersResult.count,
      customerProfiles: customerProfilesResult.count,
      openSupport: openSupportResult.count,
    },
    recentOrders: recentOrdersResult.data,
    recentProducts: recentProductsResult.data,
    supportQueue: supportQueueResult.data,
    errors: {
      activeProducts: activeProductsResult.error,
      totalOrders: totalOrdersResult.error,
      customerProfiles: customerProfilesResult.error,
      openSupport: openSupportResult.error,
      recentOrders: recentOrdersResult.error,
      recentProducts: recentProductsResult.error,
      supportQueue: supportQueueResult.error,
    },
  });

  if (activeProductsResult.error) throw activeProductsResult.error;
  if (totalOrdersResult.error) throw totalOrdersResult.error;
  if (customerProfilesResult.error) throw customerProfilesResult.error;
  if (openSupportResult.error) throw openSupportResult.error;
  if (recentOrdersResult.error) throw recentOrdersResult.error;
  if (recentProductsResult.error) throw recentProductsResult.error;
  if (supportQueueResult.error) throw supportQueueResult.error;

  return {
    role,
    counts: {
      activeProducts: activeProductsResult.count ?? 0,
      totalOrders: totalOrdersResult.count ?? 0,
      customerProfiles: customerProfilesResult.count ?? 0,
      openSupport: openSupportResult.count ?? 0,
    },
    recentOrders: ((recentOrdersResult.data ?? []) as OrderRow[]).map((row) => ({
      id: row.id,
      orderNumber: row.order_number,
      customer: row.shipping_name,
      status: row.status ?? "pending",
      paymentStatus: row.payment_status ?? "pending",
      total: Number(row.total ?? 0),
      currency: row.currency ?? "INR",
      createdAt: row.created_at,
    })),
    recentProducts: ((recentProductsResult.data ?? []) as ProductRow[]).map((row) => ({
      id: row.id,
      name: row.name,
      category: row.category,
      priceInr: Number(row.price_inr ?? 0),
      stockQuantity: row.stock_quantity ?? 0,
      isActive: row.is_active ?? false,
      updatedAt: row.updated_at,
    })),
    supportQueue: ((supportQueueResult.data ?? []) as SupportRow[]).map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      subject: row.subject,
      status: row.status ?? "new",
      createdAt: row.created_at,
    })),
  };
}