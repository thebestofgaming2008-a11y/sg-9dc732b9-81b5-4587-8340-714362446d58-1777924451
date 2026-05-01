import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import type { Session, User } from "@supabase/supabase-js";

type UserRole = Database["public"]["Enums"]["user_role"];
type AuthMetadata = User["user_metadata"];

export const ADMIN_ROLES: UserRole[] = ["admin", "super_admin"];

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole | null;
  user_metadata?: AuthMetadata;
  created_at?: string;
}

export interface AuthError {
  message: string;
  code?: string;
}

function formatUrl(url: string) {
  const withProtocol = url.startsWith("http") ? url : `https://${url}`;
  return withProtocol.endsWith("/") ? withProtocol : `${withProtocol}/`;
}

function getURL() {
  if (typeof window !== "undefined") {
    return formatUrl(window.location.origin);
  }

  return formatUrl(import.meta.env.VITE_SITE_URL || "http://localhost:8080");
}

async function getRoleForUser(userId: string): Promise<UserRole | null> {
  const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId);

  console.log("getRoleForUser", { userId, data, error });

  if (error) return null;

  const roles = (data ?? []).map((entry) => entry.role);
  if (roles.includes("super_admin")) return "super_admin";
  if (roles.includes("admin")) return "admin";
  if (roles.includes("customer")) return "customer";
  return null;
}

function mapAuthUser(user: User, role: UserRole | null): AuthUser {
  return {
    id: user.id,
    email: user.email || "",
    role,
    user_metadata: user.user_metadata,
    created_at: user.created_at,
  };
}

export const authService = {
  async getCurrentUser(): Promise<AuthUser | null> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    const role = await getRoleForUser(user.id);
    return mapAuthUser(user, role);
  },

  async getCurrentSession(): Promise<Session | null> {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    return session;
  },

  async getCurrentRole(): Promise<UserRole | null> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;
    return getRoleForUser(user.id);
  },

  async signUp(email: string, password: string): Promise<{ user: AuthUser | null; error: AuthError | null }> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${getURL()}auth/confirm-email`,
        },
      });

      if (error) {
        return { user: null, error: { message: error.message, code: error.status?.toString() } };
      }

      if (!data.user) {
        return { user: null, error: null };
      }

      const role = await getRoleForUser(data.user.id);
      return { user: mapAuthUser(data.user, role), error: null };
    } catch {
      return {
        user: null,
        error: { message: "An unexpected error occurred during sign up" },
      };
    }
  },

  async signIn(email: string, password: string): Promise<{ user: AuthUser | null; error: AuthError | null }> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { user: null, error: { message: error.message, code: error.status?.toString() } };
      }

      if (!data.user) {
        return { user: null, error: null };
      }

      const role = await getRoleForUser(data.user.id);
      return { user: mapAuthUser(data.user, role), error: null };
    } catch {
      return {
        user: null,
        error: { message: "An unexpected error occurred during sign in" },
      };
    }
  },

  async signOut(): Promise<{ error: AuthError | null }> {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        return { error: { message: error.message } };
      }

      return { error: null };
    } catch {
      return {
        error: { message: "An unexpected error occurred during sign out" },
      };
    }
  },

  async resetPassword(email: string): Promise<{ error: AuthError | null }> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${getURL()}auth/reset-password`,
      });

      if (error) {
        return { error: { message: error.message } };
      }

      return { error: null };
    } catch {
      return {
        error: { message: "An unexpected error occurred during password reset" },
      };
    }
  },

  async confirmEmail(
    token: string,
    type: "signup" | "recovery" | "email_change" = "signup",
  ): Promise<{ user: AuthUser | null; error: AuthError | null }> {
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        token_hash: token,
        type,
      });

      if (error) {
        return { user: null, error: { message: error.message, code: error.status?.toString() } };
      }

      if (!data.user) {
        return { user: null, error: null };
      }

      const role = await getRoleForUser(data.user.id);
      return { user: mapAuthUser(data.user, role), error: null };
    } catch {
      return {
        user: null,
        error: { message: "An unexpected error occurred during email confirmation" },
      };
    }
  },

  onAuthStateChange(callback: (event: string, session: Session | null) => void) {
    return supabase.auth.onAuthStateChange(callback);
  },
};