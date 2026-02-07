import YouTubeEmbed from '../components/YouTubeEmbed';
import RelatedTopics from '../components/RelatedTopics';

export default function JupiterRevealsMessiah() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="cinzel-font text-4xl md:text-6xl font-bold text-amber-300 text-center mb-8">
          Jupiter Reveals the Messiah
        </h1>

        <div className="glass-effect rounded-xl p-8 mb-8">
          <div className="mb-6">
            <YouTubeEmbed videoId="doy4ranesxE" title="Jupiter Reveals the Messiah" />
          </div>

          <div className="cormorant-font text-lg leading-relaxed space-y-4">
            <p>
              Jupiter has always been known as the "King Planet" - the largest and most
              majestic wanderer in the night sky.
            </p>
            <p>
              Every ancient civilization looked at Jupiter as their supreme god.
            </p>
            <div className="ml-6 space-y-1 text-slate-300">
              <p>For the Romans it was Jupiter,</p>
              <p>For the Greeks it was Zeus,</p>
              <p>For the Babylonians it was Marduk,</p>
              <p>and for the Canaanites it was Baal.</p>
            </div>
            <p>
              But now, modern telescopes, imaging cameras and spacecraft have
              allowed us to get a close-up view of Jupiter that previous
              generations could only dream of!
            </p>
            <p>
              And we come to find out that . . .
            </p>
            <h3 className="text-amber-200 font-semibold text-2xl cinzel-font">
              They were all WRONG!
            </h3>
            <p className="text-amber-200 font-semibold">
              Now, we KNOW the secret that Jupiter has held all along . . .
            </p>
            <p className="text-amber-200 font-semibold">
              It is representative of the true Messiah - - - YESHUA!
            </p>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6 mb-8">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-4">
            No One Has An Excuse!
          </h2>
          <div className="cormorant-font text-lg space-y-3">
            <p>
              And it shall come to pass That whoever calls on the name
              YEHOVAH shall be saved.
            </p>
            <p>
              How then shall they call on Him in whom they have not believed?
              And how shall they believe in Him of whom they have not heard?
              And how shall they hear without a preacher?
            </p>
            <p className="text-amber-200 font-semibold">
              But I say, have they not heard? <span className="text-amber-400 font-semibold">YES INDEED:</span>
            </p>
            <p className="text-amber-400 font-semibold">
              (The stars and planets have spoken about Him!)
            </p>
            <div className="p-5 bg-slate-900/50 rounded-lg border-l-4 border-amber-300">
              <p className="italic text-amber-100">
                The heavens declare the glory of God;
                and the firmament proclaims the work of his hands.
                Their voice is gone out into all the earth,
                and their words to the ends of the world.
              </p>
            </div>
            <p className="text-sm text-slate-400">
              (Romans 10:13-18) &nbsp; (Joel 2:32) &nbsp; (LXE Psalm 19:1-4)
            </p>
          </div>
        </div>

        <div className="mt-8">
          <RelatedTopics topics={[
            { title: "The Star of the King", path: "/star-of-the-king", description: "The celestial sign that announced the birth of the Messiah" },
            { title: "The Truth About the Star", path: "/truth-about-the-star", description: "A deeper look into the Star of Bethlehem" },
            { title: "Fulfilled Prophecies", path: "/fulfilled-prophecies", description: "Modern fulfillments of ancient biblical prophecies" },
          ]} />
        </div>
      </div>
    </div>
  );
}
