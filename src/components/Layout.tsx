import { Link, useLocation } from 'react-router-dom';
import { Home, Youtube } from 'lucide-react';
import NavigationHeader from './NavigationHeader';
import XIcon from './icons/XIcon';
import RumbleIcon from './icons/RumbleIcon';
import ZazzleIcon from './icons/ZazzleIcon';

interface LayoutProps {
  children: React.ReactNode;
}

const prophecyLinks = [
  { text: "Fulfilled Prophecies", path: "/fulfilled-prophecies" },
  { text: "Star of the King", path: "/star-of-the-king" },
  { text: "Truth About the Star", path: "/truth-about-the-star" },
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

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      {!isHomePage && <NavigationHeader />}

      <main className={`flex-1 ${!isHomePage ? 'pt-16' : ''}`}>
        {children}
      </main>

      {!isHomePage && (
        <footer className="bg-gradient-to-b from-slate-900 to-black text-white border-t border-slate-700">
          <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
              <div>
                <Link to="/" className="flex items-center gap-2 text-amber-300 hover:text-amber-200 transition-colors mb-4">
                  <Home size={20} />
                  <span className="cinzel-font text-lg font-semibold">Signs From Heaven</span>
                </Link>
                <p className="cormorant-font text-slate-400 text-sm leading-relaxed">
                  Discovering the modern fulfillment of ancient biblical prophecies.
                </p>
                <div className="flex gap-4 mt-5">
                  <a href="https://x.com/DavidFord1111" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="text-slate-400 hover:text-amber-300 transition-colors">
                    <XIcon size={20} />
                  </a>
                  <a href="https://www.youtube.com/@SignsFromHeaven" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-slate-400 hover:text-amber-300 transition-colors">
                    <Youtube size={20} />
                  </a>
                  <a href="https://rumble.com/c/SignsFromHeaven" target="_blank" rel="noopener noreferrer" aria-label="Rumble" className="text-slate-400 hover:text-amber-300 transition-colors">
                    <RumbleIcon size={20} />
                  </a>
                  <a href="https://www.zazzle.com/store/signs_from_heaven" target="_blank" rel="noopener noreferrer" aria-label="Zazzle Store" className="text-slate-400 hover:text-amber-300 transition-colors">
                    <ZazzleIcon size={20} />
                  </a>
                </div>
              </div>

              <div>
                <h3 className="cinzel-font text-sm uppercase tracking-widest text-amber-300/70 mb-4">
                  Prophecy Topics
                </h3>
                <ul className="space-y-2">
                  {prophecyLinks.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="cormorant-font text-sm text-slate-400 hover:text-amber-300 transition-colors"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="cinzel-font text-sm uppercase tracking-widest text-amber-300/70 mb-4">
                  Resources
                </h3>
                <ul className="space-y-2">
                  {resourceLinks.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="cormorant-font text-sm text-slate-400 hover:text-amber-300 transition-colors"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-6 text-center">
              <p className="text-xs text-slate-500 cormorant-font">
                &copy; 2026 Signs From Heaven. Discovering Biblical Truth.
              </p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
