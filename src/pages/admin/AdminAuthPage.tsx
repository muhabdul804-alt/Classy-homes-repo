import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, useAuth } from '@/lib/auth';
import { usePageMeta } from '@/lib/seo';

// Admin/Manager authentication — allowlist-gated (authorized_accounts), no
// self-registration. Sign-in only; account creation happens out of band.

export default function AdminAuthPage() {
  const { refreshRole } = useAuth();
  const navigate = useNavigate();
  usePageMeta({
    title: 'Staff sign in',
    description: 'Classy Homes staff sign-in. Access is restricted to authorised accounts.',
    path: '/admin',
    noindex: true,
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const { error: err } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (err) {
        setError('Sign-in failed. Check your email and password.');
        return;
      }
      const role = await refreshRole();
      if (!role.admin && !role.manager) {
        await supabase.auth.signOut();
        setError('This account is not authorised for the Classy Homes workspace.');
        return;
      }
      navigate(role.admin ? '/admin/control-center' : '/admin/manager', { replace: true });
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-ivory flex items-center justify-center">
      <div className="w-full max-w-sm bg-white border border-line rounded-sm p-8">
        <p className="eyebrow">Classy Homes — Authorised Users</p>
        <h1 className="mt-3 text-3xl font-semibold text-ink">Sign in</h1>
        <p className="mt-2 text-[13px] text-ink-mute">
          Access is restricted to authorised accounts. There is no self-registration.
        </p>
        <form onSubmit={signIn} className="mt-6 grid gap-4">
          <label>
            <span className="field-label">Email</span>
            <input className="field-input" type="email" autoComplete="username" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            <span className="field-label">Password</span>
            <input className="field-input" type="password" autoComplete="current-password" value={password}
              onChange={(e) => setPassword(e.target.value)} required />
          </label>
          {error && <p className="field-error">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={busy}>
            {busy ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>
    </main>
  );
}
