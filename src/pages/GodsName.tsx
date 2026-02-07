import { BookOpen, Download } from 'lucide-react';

export default function GodsName() {
  const names = [
    {
      name: "I AM",
      meaning: "I AM WHO I AM",
      reference: "Exodus 3:14"
    },    
    {
      name: "YHVH (Yehovah)",
      meaning: "I AM - I WAS - I WILL BE",
      reference: "Exodus 3:15; 6:3"
    },
    {
      name: "YAH",
      meaning: "Shortened form of Yehovah",
      reference: "Psalm 68:4"
    },
    {
      name: "Elohim",
      meaning: "God, Creator",
      reference: "Genesis 1:1"
    },
    {
      name: "Adonai",
      meaning: "Lord, Master",
      reference: "Psalm 8:1"
    },
    {
      name: "El Shaddai",
      meaning: "God Almighty",
      reference: "Genesis 17:1"
    },
    {
      name: "Yehovah Elohiym",
      meaning: "Yehovah God",
      reference: "Genesis 15:18"
    },
    {
      name: "Yehovah Tsabaot",
      meaning: "Yehovah of Hosts (Armies)",
      reference: "1 Samuel 17:45"
    },

    {
      name: "Yehovah Yireh",
      meaning: "Yehovah Sees Ahead (Provides)",
      reference: "Genesis 22:14"
    },
    {
      name: "Yehovah Rapha",
      meaning: "Yehovah Heals",
      reference: "Exodus 15:26"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="flex items-center justify-center gap-3 mb-8">
          <BookOpen size={48} className="text-amber-300" />
          <h1 className="cinzel-font text-4xl md:text-6xl font-bold text-amber-300 text-center">
            We Have Forgotten God's Name!
          </h1>
        </div>

        <div className="glass-effect rounded-xl overflow-hidden mb-8">
          <div className="w-full">
            <img
              src="/we_have_forgotten_gods_name__ebook_3d.jpg"
              alt="We Have Forgotten God's Name eBook Cover"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="p-8">
            <div className="cormorant-font text-lg leading-relaxed space-y-4">
              <p>
                Discover the importance of knowing God's Name! We live in a world where God's name has been totally forgotten and banished from institutional gatherings. Why and how has this happened? See how the lack of understanding on this matter hinders our activities and makes us essentially ineffective against the plans of the devil.
              </p>
              <p>
                Join us for a fascinating journey through the archives to discover how we finally know the proper pronunciation of the Divine Name! There is a blessing available to those who know their God – and His Name!
              </p>
              <blockquote className="border-l-4 border-amber-300 pl-4 my-6 text-amber-200 italic">
                <p className="mb-2">I will set him on high, because he has KNOWN My NAME.</p>
                <p className="text-sm">- Psalm 91:14</p>
              </blockquote>
              <blockquote className="border-l-4 border-amber-300 pl-4 my-6 text-amber-200 italic">
                <p className="mb-2">Let him who glories glory in this, That he understands and KNOWS Me, that I am YHVH!</p>
                <p className="text-sm">- Jeremiah 9:24</p>
              </blockquote>
            </div>

            <div className="mt-8 flex justify-center">
              <a
                href="/ebooks/we_have_forgotten_gods_name-2026-david_ford.pdf"
                download
                className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                <Download size={24} />
                <span className="cinzel-font text-lg">Download Free eBook</span>
              </a>
            </div>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6 mb-8">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-6">
            The Sacred Names
          </h2>
          <div className="grid gap-4">
            {names.map((item, index) => (
              <div key={index} className="bg-slate-900/40 rounded-lg p-5 border border-amber-300/20">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <h3 className="cinzel-font text-2xl text-amber-300 mb-1">{item.name}</h3>
                    <p className="cormorant-font text-lg text-amber-100">{item.meaning}</p>
                  </div>
                  <p className="cormorant-font text-base text-slate-400 italic">{item.reference}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-4">
            The Power of His Name
          </h2>
          <div className="cormorant-font text-lg space-y-3">
            <p>
              In Scripture, we see that God's name carries inherent power. It is through His
              name that miracles are performed, prayers are answered, and demons are cast out.
            </p>
            <p className="text-amber-200">
              "Therefore God exalted Him [Yeshua] to the highest place and gave him the NAME that is
              above every name, that at the name of YESHUA every knee should bow, in heaven and
              on earth and under the earth." - Philippians 2:9-10
            </p>
            <p>
              The ultimate revelation of God's name comes through Yeshua HaMashiach 
              (Yeshua the Messiah), who declared,
              "I and the Father are one" (John 17:21). In knowing Yeshua, we know the fullness of God's
              character and love.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
