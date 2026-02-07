import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, ChevronDown } from 'lucide-react';

const prophecyLinks = [
  { text: "Fulfilled Prophecies", path: "/fulfilled-prophecies" },
  { text: "The Star of the King", path: "/star-of-the-king" },
  { text: "The Truth About the Star", path: "/truth-about-the-star" },
  { text: "Jupiter Reveals the Messiah", path: "/jupiter-reveals-messiah" },
  { text: "Nine Warning Signs", path: "/nine-warning-signs" },
  { text: "Satan's Fall", path: "/satans-fall" },
  { text: "Mark of the Beast", path: "/mark-of-the-beast" },
  { text: "Age of Aquarius", path: "/age-of-aquarius" },
  { text: "When America Divides Israel", path: "/when-america-divides-israel" },
];

const resourceLinks = [
  { text: "Livestream", path: "/livestream" },
  { text: "Music", path: "/music" },
  { text: "God's Name", path: "/gods-name" },
  { text: "Fasting", path: "/fasting" },
  { text: "Contact", path: "/contact" },
];

export default function NavigationHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prophecyOpen, setProphecyOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
    setProphecyOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-black/30 border-b border-amber-300/10'
          : 'bg-slate-900/90 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-2 text-amber-300 hover:text-amber-200 transition-colors group"
          >
            <Home size={20} className="group-hover:scale-110 transition-transform" />
            <span className="cinzel-font text-lg font-semibold hidden sm:inline">
              Signs From Heaven
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            <div className="relative group">
              <button
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm cormorant-font text-slate-300 hover:text-amber-300 hover:bg-white/5 transition-all"
                onMouseEnter={() => setProphecyOpen(true)}
                onMouseLeave={() => setProphecyOpen(false)}
              >
                Prophecy Topics
                <ChevronDown size={14} className={`transition-transform ${prophecyOpen ? 'rotate-180' : ''}`} />
              </button>
              <div
                className={`absolute top-full left-0 mt-1 w-72 bg-slate-900/95 backdrop-blur-md rounded-xl border border-amber-300/20 shadow-2xl shadow-black/50 overflow-hidden transition-all duration-200 ${
                  prophecyOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'
                }`}
                onMouseEnter={() => setProphecyOpen(true)}
                onMouseLeave={() => setProphecyOpen(false)}
              >
                <div className="py-2">
                  {prophecyLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`block px-4 py-2.5 text-sm cormorant-font transition-colors ${
                        isActive(link.path)
                          ? 'text-amber-300 bg-amber-300/10'
                          : 'text-slate-300 hover:text-amber-300 hover:bg-white/5'
                      }`}
                    >
                      {link.text}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {resourceLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm cormorant-font transition-all ${
                  isActive(link.path)
                    ? 'text-amber-300 bg-amber-300/10'
                    : 'text-slate-300 hover:text-amber-300 hover:bg-white/5'
                }`}
              >
                {link.text}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-amber-300 hover:bg-white/10 transition-colors"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden fixed inset-0 top-16 bg-slate-900/98 backdrop-blur-xl transition-all duration-300 overflow-y-auto ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <nav className="container mx-auto px-4 py-6">
          <div className="mb-6">
            <h3 className="cinzel-font text-xs uppercase tracking-widest text-amber-300/60 mb-3 px-3">
              Prophecy Topics
            </h3>
            <div className="space-y-1">
              {prophecyLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-3 py-3 rounded-lg cormorant-font text-lg transition-colors ${
                    isActive(link.path)
                      ? 'text-amber-300 bg-amber-300/10'
                      : 'text-slate-300 hover:text-amber-300 hover:bg-white/5'
                  }`}
                >
                  {link.text}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-700/50 pt-6">
            <h3 className="cinzel-font text-xs uppercase tracking-widest text-amber-300/60 mb-3 px-3">
              Resources
            </h3>
            <div className="space-y-1">
              {resourceLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-3 py-3 rounded-lg cormorant-font text-lg transition-colors ${
                    isActive(link.path)
                      ? 'text-amber-300 bg-amber-300/10'
                      : 'text-slate-300 hover:text-amber-300 hover:bg-white/5'
                  }`}
                >
                  {link.text}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
