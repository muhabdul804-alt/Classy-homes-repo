import { usePageMeta } from '@/lib/seo';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  usePageMeta({ title: 'Page not found', description: 'The requested Classy Homes page could not be found.', path: '/404', noindex: true });
  return (
    <main className="min-h-screen bg-ivory flex items-center justify-center">
      <div className="text-center px-6">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-4 text-4xl font-semibold text-ink">This page does not exist.</h1>
        <Link to="/gde" className="btn-primary mt-8">Go to the guided entry</Link>
      </div>
    </main>
  );
}
