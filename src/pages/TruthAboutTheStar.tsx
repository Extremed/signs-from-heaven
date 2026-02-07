import { BookOpen, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TruthAboutTheStar() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="cinzel-font text-4xl md:text-6xl font-bold text-amber-300 text-center mb-8">
          The Truth About the Star
        </h1>

        <div className="glass-effect rounded-xl p-8 mb-8">
          <div className="w-full flex justify-center mb-8">
            <img
              src="/the_truth_about_the_star_book.png"
              alt="The Truth About The Star! by David Blanton Ford"
              className="w-full max-w-2xl h-auto rounded-lg shadow-2xl shadow-amber-500/20 border border-amber-300/20"
            />
          </div>

          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-6">
              <BookOpen className="text-amber-300" size={28} />
              <span className="cinzel-font text-xl text-amber-300 font-semibold">Available Now</span>
            </div>

            <a
              href="https://www.amazon.com/dp/B07JGQR9KT"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-bold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-amber-500/30 text-lg md:text-xl"
            >
              The Truth About The Star! Kindle Edition ($7.99)
              <ExternalLink size={20} />
            </a>
          </div>

          <div className="cormorant-font text-lg md:text-xl leading-relaxed space-y-4 text-slate-200 text-center max-w-3xl mx-auto mb-8">
            <p>
              What did the Wise Men actually see? Discover the profound truth as we embark on
              an intriguing investigation exploring the historical, astronomical, archaeological
              and biblical records about the "Star of Bethlehem"!
            </p>
            <p>
              Throughout the ages, many have presented their theories on this subject; however,
              none have conclusively proven their findings – Until Now!
            </p>
            <p className="text-amber-200 font-semibold">
              This book will intensify your faith and promote a deeper reverence towards God
              as you see His unmistakable Signature in the Heavens - confirming the Messiah Yeshua!
            </p>
          </div>

        </div>

        <div className="glass-effect rounded-xl p-6 mb-8">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-4">
            Scientific and Scriptural Harmony
          </h2>
          <div className="cormorant-font text-lg space-y-3">
            <p>
              God wrote His message in the stars long before modern science could read it.
              The heavens declare His glory, and the Star of Bethlehem stands as eternal
              testimony to His perfect design and divine purpose.
            </p>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-4">
            Companion Video
          </h2>
          <div className="cormorant-font text-lg space-y-3">
            <p>
              A companion video to this book is available for viewing. Watch the full presentation
              on our{' '}
              <Link
                to="/star-of-the-king"
                className="text-amber-300 hover:text-amber-200 underline underline-offset-2 transition-colors"
              >
                Star of the King
              </Link>{' '}
              page to see the astronomical evidence brought to life.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
