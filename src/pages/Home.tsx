import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Youtube } from 'lucide-react';
import RumbleIcon from '../components/icons/RumbleIcon';
import ZazzleIcon from '../components/icons/ZazzleIcon';
import XIcon from '../components/icons/XIcon';

interface FloatingText {
  id: number;
  text: string;
  link: string;
  startX: number;
  duration: number;
  delay: number;
  driftX: number;
  rotation: number;
}

const FLOATING_TEXTS = [
  { text: "The Star of the King", link: "/star-of-the-king" },
  { text: "The Truth About the Star", link: "/truth-about-the-star" },
  { text: "Nine Warning Signs", link: "/nine-warning-signs" },
  { text: "Satan's Fall", link: "/satans-fall" },
  { text: "Mark of the Beast", link: "/mark-of-the-beast" },
  { text: "Age of Aquarius", link: "/age-of-aquarius" },
  { text: "Fulfilled Prophecies", link: "/fulfilled-prophecies" },
  { text: "Jupiter Reveals the Messiah", link: "/jupiter-reveals-messiah" },
  { text: "When America Divides Israel", link: "/when-america-divides-israel" },
];

export default function Home() {
  const [floatingElements, setFloatingElements] = useState<FloatingText[]>([]);
  const [nextId, setNextId] = useState(0);
  const [clickedId, setClickedId] = useState<number | null>(null);

  const createFloatingElement = useCallback((id: number, delay: number = 0) => {
    const randomText = FLOATING_TEXTS[Math.floor(Math.random() * FLOATING_TEXTS.length)];
    return {
      id,
      text: randomText.text,
      link: randomText.link,
      startX: Math.random() * 70 + 15,
      duration: Math.random() * 20 + 25,
      delay,
      driftX: Math.random() * 300 - 150,
      rotation: Math.random() * 16 - 8,
    };
  }, []);

  useEffect(() => {
    const initialElements = FLOATING_TEXTS.map((item, index) => ({
      id: index,
      text: item.text,
      link: item.link,
      startX: Math.random() * 70 + 15,
      duration: Math.random() * 20 + 25,
      delay: index * 2.5,
      driftX: Math.random() * 300 - 150,
      rotation: Math.random() * 16 - 8,
    }));

    setFloatingElements(initialElements);
    setNextId(FLOATING_TEXTS.length);

    initialElements.forEach(el => {
      setTimeout(() => {
        setFloatingElements(prev => prev.filter(item => item.id !== el.id));
      }, (el.duration + el.delay + 3) * 1000);
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newElement = createFloatingElement(nextId);
      setFloatingElements(prev => [...prev, newElement]);
      setNextId(prev => prev + 1);

      setTimeout(() => {
        setFloatingElements(prev => prev.filter(el => el.id !== newElement.id));
      }, (newElement.duration + 3) * 1000);
    }, 5000);

    return () => clearInterval(interval);
  }, [nextId, createFloatingElement]);

  const handleClick = (id: number) => {
    setClickedId(id);
    setTimeout(() => setClickedId(null), 300);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/nightsky-luzcalorsom.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/30" />

      <header className="fixed top-0 left-0 right-0 z-30 bg-gradient-to-b from-black/60 via-black/30 to-transparent pt-6 pb-16 md:pt-8 md:pb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="cinzel-font text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-amber-300 text-shadow animate-fade-in">
            Signs From Heaven
          </h1>
          <p className="cormorant-font text-lg sm:text-xl md:text-2xl lg:text-3xl text-amber-100 text-shadow max-w-3xl mx-auto mt-4">
            Discovering the Modern Fulfillment of Ancient Biblical Prophecies
          </p>
        </div>
      </header>

      {floatingElements.map((element) => (
        <Link
          key={element.id}
          to={element.link}
          onClick={() => handleClick(element.id)}
          className="absolute medieval-font floating-text-block"
          style={{
            left: `${element.startX}%`,
            top: '-12%',
            '--drift-x': `${element.driftX}px`,
            '--rotation': `${element.rotation}deg`,
            '--duration': `${element.duration}s`,
            '--delay': `${element.delay}s`,
          } as React.CSSProperties}
        >
          <div
            className={`
              glass-effect rounded-xl px-6 py-4 cursor-pointer shadow-2xl
              border-2 border-amber-300/30
              transition-all duration-200 ease-out
              hover:scale-110 hover:border-amber-300/70 hover:shadow-amber-300/30 hover:shadow-lg
              active:scale-130 active:brightness-125 active:shadow-amber-300/50 active:shadow-xl
              ${clickedId === element.id ? 'scale-130 brightness-125 shadow-amber-300/50 shadow-xl border-amber-300' : ''}
            `}
          >
            <span className="text-amber-200 text-lg md:text-xl lg:text-2xl text-shadow whitespace-nowrap">
              {element.text}
            </span>
          </div>
        </Link>
      ))}

      <footer className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/80 to-transparent py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base">
            <Link
              to="/livestream"
              className="text-amber-200 hover:text-amber-100 transition-colors cormorant-font"
            >
              Livestream
            </Link>
            <Link
              to="/music"
              className="text-amber-200 hover:text-amber-100 transition-colors cormorant-font"
            >
              Music
            </Link>
            <Link
              to="/gods-name"
              className="text-amber-200 hover:text-amber-100 transition-colors cormorant-font"
            >
              God's Name
            </Link>
            <Link
              to="/fasting"
              className="text-amber-200 hover:text-amber-100 transition-colors cormorant-font"
            >
              Fasting
            </Link>
            <Link
              to="/contact"
              className="text-amber-200 hover:text-amber-100 transition-colors cormorant-font"
            >
              Contact
            </Link>
          </div>
          <div className="flex justify-center gap-5 mt-4">
            <a
              href="https://x.com/DavidFord1111"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="text-amber-200 hover:text-amber-100 transition-all duration-200 hover:scale-110"
            >
              <XIcon size={22} />
            </a>
            <a
              href="https://www.youtube.com/@SignsFromHeaven"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-amber-200 hover:text-amber-100 transition-all duration-200 hover:scale-110"
            >
              <Youtube size={22} />
            </a>
            <a
              href="https://rumble.com/c/SignsFromHeaven"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rumble"
              className="text-amber-200 hover:text-amber-100 transition-all duration-200 hover:scale-110"
            >
              <RumbleIcon size={22} />
            </a>
            <a
              href="https://www.zazzle.com/store/signs_from_heaven"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Zazzle"
              className="text-amber-200 hover:text-amber-100 transition-all duration-200 hover:scale-110"
            >
              <ZazzleIcon size={22} />
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
