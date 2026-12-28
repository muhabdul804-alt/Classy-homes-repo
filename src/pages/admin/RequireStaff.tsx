import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';

// Route guard: staff-only (Admin or Manager). Renders children when authorised,
// otherwise redirects to /admin. Loading state prevents flicker redirects.

export default function RequireStaff({ children }: { children: React.ReactNode }) {
  const { session, loading, isStaff } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && (!session || !isStaff)) {
      navigate('/admin', { replace: true });
    }
  }, [loading, session, isStaff, navigate]);

  if (loading) {
    return (
      <main className="min-h-screen bg-ivory flex items-center justify-center">
        <p className="text-ink-mute">Checking your session...</p>
      </main>
    );
  }

  if (!session || !isStaff) return null;

  return <>{children}</>;
}
