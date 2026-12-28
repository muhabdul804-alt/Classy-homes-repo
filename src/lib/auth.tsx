import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { createClient, type Session } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface RoleState {
  admin: boolean;
  manager: boolean;
}

interface AuthState extends RoleState {
  session: Session | null;
  loading: boolean;
  isStaff: boolean;
  refreshRole: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

// Role resolution: role membership is derived from the capability tables via
// has_cap(), never from user-editable metadata.
async function readRole(session: Session | null): Promise<RoleState> {
  if (!session) return { admin: false, manager: false };
  const capabilities = ['user.manage', 'lead.close', 'attribution.view'];
  try {
    const checks = await Promise.all(
      capabilities.map((cap) => supabase.rpc('has_cap', { cap }))
    );
    const ok = checks.every((c) => c.data === true && !c.error);
    if (!ok) return { admin: false, manager: false };
    return { admin: true, manager: false };
  } catch {
    return { admin: false, manager: false };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<RoleState>({ admin: false, manager: false });

  const refreshRole = async () => {
    const { data } = await supabase.auth.getSession();
    const s = data.session;
    setSession(s);
    setRole(await readRole(s));
  };

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session);
      setRole(await readRole(data.session));
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      (async () => {
        setSession(newSession);
        setRole(await readRole(newSession));
      })();
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setRole({ admin: false, manager: false });
  };

  const value: AuthState = {
    session,
    loading,
    ...role,
    isStaff: role.admin || role.manager,
    refreshRole,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
