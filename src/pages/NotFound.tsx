import { Link } from 'react-router-dom';
import { Home, Search, BookOpen } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white flex items-center justify-center">
      <div className="container mx-auto px-4 text-center max-w-2xl">
        <div className="mb-8">
          <Search size={64} className="mx-auto text-amber-300/40 mb-6" />
          <h1 className="cinzel-font text-6xl md:text-8xl font-bold text-amber-300 mb-4">
            404
          </h1>
          <h2 className="cinzel-font text-2xl md:text-3xl text-amber-200 mb-4">
            Page Not Found
          </h2>
          <p className="cormorant-font text-lg text-slate-400 max-w-md mx-auto">
            The page you are looking for does not exist or may have been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-300 text-slate-900 rounded-lg hover:bg-amber-400 transition-colors cinzel-font font-semibold"
          >
            <Home size={20} />
            Return Home
          </Link>
          <Link
            to="/fulfilled-prophecies"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-amber-300/40 text-amber-300 rounded-lg hover:bg-amber-300/10 transition-colors cormorant-font"
          >
            <BookOpen size={20} />
            Fulfilled Prophecies
          </Link>
        </div>
      </div>
    </div>
  );
}
