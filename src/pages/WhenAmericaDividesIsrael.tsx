import YouTubeEmbed from '../components/YouTubeEmbed';
import RelatedTopics from '../components/RelatedTopics';

export default function WhenAmericaDividesIsrael() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="cinzel-font text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-amber-300 text-center mb-8">
          When America Divides Israel
        </h1>

        <div className="glass-effect rounded-xl p-6 sm:p-8 mb-8">
          <div className="mb-6">
            <YouTubeEmbed videoId="4YS9hQkiPyQ" title="When America Divides Israel" />
          </div>

          <div className="cormorant-font text-lg leading-relaxed space-y-6">
            <p>
              Throughout history, nations that have stood against Israel have faced divine consequences.
              This presentation examines the biblical prophecies and historical patterns that emerge
              when world powers attempt to divide the land promised to Abraham and his descendants.
            </p>

            <blockquote className="text-amber-200 font-semibold italic border-l-4 border-amber-400/50 pl-4 py-2">
              "I will bless those who bless you, and whoever curses you I will curse;
              and all peoples on earth will be blessed through you."
              <span className="block mt-2 text-amber-300/80 not-italic">— Genesis 12:3</span>
            </blockquote>

            <p>
              The land of Israel holds a unique place in biblical prophecy. Understanding the
              significance of this covenant land reveals patterns that continue to unfold in
              modern geopolitics and world events.
            </p>

            <blockquote className="text-amber-200 font-semibold italic border-l-4 border-amber-400/50 pl-4 py-2">
              "I will gather all nations and bring them down to the Valley of Jehoshaphat.
              There I will put them on trial for what they did to my inheritance, my people Israel,
              because they scattered my people among the nations and divided up my land."
              <span className="block mt-2 text-amber-300/80 not-italic">— Joel 3:2</span>
            </blockquote>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-6">
            Key Biblical References
          </h2>
          <ul className="cormorant-font text-lg space-y-5">
            <li className="border-l-2 border-slate-600/50 pl-4 py-1">
              <span className="italic">"On that day, when all the nations of the earth are gathered against her,
              I will make </span>
              <span className="font-bold text-amber-300 not-italic">JERUSALEM</span>
              <span className="italic"> an immovable rock for all the nations."</span>
              <span className="block mt-1 text-amber-200/70 text-base">— Zechariah 12:3</span>
            </li>
            <li className="border-l-2 border-slate-600/50 pl-4 py-1">
              <span className="italic">"</span>
              <span className="font-bold text-amber-300 not-italic">YEHOVAH</span>
              <span className="italic"> will be king over the whole earth. On that day there will be one <span className="font-bold text-amber-300 not-italic">YEHOVAH</span>,
              and His name one."</span>
              <span className="block mt-1 text-amber-200/70 text-base">— Zechariah 14:9</span>
            </li>
            <li className="border-l-2 border-slate-600/50 pl-4 py-1">
              <span className="italic">"For the day of </span>
              <span className="font-bold text-amber-300 not-italic">YEHOVAH</span>
              <span className="italic"> is near upon all the nations. As you have done, it shall be done to you;
              your deeds shall return on your own head."</span>
              <span className="block mt-1 text-amber-200/70 text-base">— Obadiah 1:15</span>
            </li>
            <li className="border-l-2 border-slate-600/50 pl-4 py-1">
              <span className="italic">"And I will establish My </span>
              <span className="font-bold text-amber-300 not-italic">COVENANT</span>
              <span className="italic"> between Me and you and your descendants after you throughout their generations
              for an everlasting covenant, to be God to you and to your descendants after you."</span>
              <span className="block mt-1 text-amber-200/70 text-base">— Genesis 17:7</span>
            </li>
          </ul>
        </div>

        <div className="mt-8">
          <RelatedTopics topics={[
            { title: "Fulfilled Prophecies", path: "/fulfilled-prophecies", description: "More modern fulfillments of ancient biblical prophecies" },
            { title: "Nine Warning Signs", path: "/nine-warning-signs", description: "Critical warning signs from the heavens for our generation" },
            { title: "The Star of the King", path: "/star-of-the-king", description: "The celestial sign that announced the Messiah" },
          ]} />
        </div>
      </div>
    </div>
  );
}
