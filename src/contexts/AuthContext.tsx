import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase, ADMIN_EMAIL } from "@/integrations/supabase/client";

export interface Profile {
  id: string;
  user_id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  preferred_currency: string | null;
  marketing_consent: boolean | null;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  isAdmin: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName?: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadProfileAndRole = useCallback(async (uid: string, email: string | null | undefined) => {
    try {
      const [profileRes, roleRes] = await Promise.all([
        supabase.from("profiles").select("id,user_id,email,full_name,phone,avatar_url,preferred_currency,marketing_consent").eq("user_id", uid).maybeSingle(),
        supabase.from("user_roles").select("role").eq("user_id", uid),
      ]);
      if (profileRes.error) console.error("profile load error", profileRes.error);
      if (roleRes.error) console.error("role load error", roleRes.error);
      setProfile((profileRes.data as Profile | null) ?? null);
      const roles = Array.isArray(roleRes.data) ? roleRes.data.map((r: { role: string }) => r.role) : [];
      const adminFromDb = roles.includes("admin") || roles.includes("super_admin");
      const adminFromEmail = (email ?? "").trim().toLowerCase() === ADMIN_EMAIL;
      setIsAdmin(adminFromDb || adminFromEmail);
    } catch (e) {
      console.error("loadProfileAndRole exception", e);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    supabase.auth.getSession().then(async ({ data }) => {
      if (cancelled) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        await loadProfileAndRole(data.session.user.id, data.session.user.email);
      }
      if (!cancelled) setLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, sess) => {
      setSession(sess);
      setUser(sess?.user ?? null);
      if (sess?.user) {
        setTimeout(() => {
          void loadProfileAndRole(sess.user.id, sess.user.email);
        }, 0);
      } else {
        setProfile(null);
        setIsAdmin(false);
      }
    });

    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, [loadProfileAndRole]);

  const signIn = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    return { error: error as Error | null };
  }, []);

  const signUp = useCallback(async (email: string, password: string, fullName?: string) => {
    const trimmed = email.trim();
    const { error, data } = await supabase.auth.signUp({
      email: trimmed,
      password,
      options: {
        data: { full_name: fullName ?? null },
        emailRedirectTo: typeof window !== "undefined" ? `${window.location.origin}/account` : undefined,
      },
    });
    if (!error && data.user) {
      const { error: profErr } = await supabase
        .from("profiles")
        .upsert(
          {
            user_id: data.user.id,
            email: trimmed,
            full_name: fullName ?? null,
          },
          { onConflict: "user_id" },
        );
      if (profErr) console.error("profile upsert on signup", profErr);
    }
    return { error: error as Error | null };
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  const refreshProfile = useCallback(async () => {
    if (user) await loadProfileAndRole(user.id, user.email);
  }, [user, loadProfileAndRole]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, session, profile, isAdmin, loading, signIn, signUp, signOut, refreshProfile }),
    [user, session, profile, isAdmin, loading, signIn, signUp, signOut, refreshProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}