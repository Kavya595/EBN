import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="pt-[104px] min-h-[70vh] flex items-center justify-center bg-cream">
      <div className="text-center py-24">
        <h1 className="font-display text-navy text-4xl mb-4">404 — Page not found</h1>
        <p className="text-slate mb-6">The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
