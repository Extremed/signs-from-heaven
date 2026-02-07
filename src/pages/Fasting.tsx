import { Utensils, Download } from 'lucide-react';

export default function Fasting() {
  const fastingTypes = [
    {
      name: "Normal Fast",
      description: "Abstaining from all food but not water for a set period"
    },
    {
      name: "Partial Fast",
      description: "Restricting certain foods, like the Daniel Fast of vegetables and water"
    },
    {
      name: "Absolute Fast",
      description: "No food or water for a short period, as Esther called for three days"
    },
    {
      name: "Intermittent Fast",
      description: "Regular periods of fasting woven into daily or weekly rhythms"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Utensils size={48} className="text-amber-300" />
          <h1 className="cinzel-font text-4xl md:text-6xl font-bold text-amber-300 text-center">
            The Rewards of Fasting
          </h1>
        </div>

        <div className="glass-effect rounded-xl overflow-hidden mb-8">
          <div className="w-full">
            <img
              src="/the_rewards_of_fasting_ebook.jpg"
              alt="The Rewards of Fasting eBook Cover"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="p-8">
            <div className="cormorant-font text-lg leading-relaxed space-y-4">
              <p>
                Fasting is a very powerful tool that will change your life! It is an ancient practice that transcends cultures. The Bible assumes that followers of "The Way" will fast until the Messiah returns. This book catalogs EVERY instance of fasting in the Bible, pointing out the RESULTS that were achieved by FASTING! Sections at the end discuss "How to fast" and what health benefits can be expected.
              </p>
              <div className="mt-6">
                <p className="font-semibold text-amber-300 text-xl mb-3">The Rewards of Fasting</p>
                <ul className="space-y-2 text-base">
                  <li>• BREAK evil STRONGHOLDS</li>
                  <li>• HEAR God's VOICE</li>
                  <li>• RESTORE your HEALTH</li>
                  <li>• FEEL God's PRESENCE in your heart</li>
                  <li>• RECEIVE a NEW ANOINTING on your life</li>
                  <li>• RECEIVE FINANCIAL blessings</li>
                  <li>• FIND God's PERFECT will</li>
                  <li>• GAIN SKILL and UNDERSTANDING</li>
                  <li>• OVERCOME political CRISES</li>
                  <li>• DELIVERANCE from ADDICTIONS</li>
                  <li>• YEHOVAH will hear YOUR VOICE</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <a
                href="/ebooks/the_rewards_of_fasting-david_ford.pdf"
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
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-6 text-center">
            Types of Biblical Fasting
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {fastingTypes.map((type, index) => (
              <div key={index} className="bg-slate-900/40 rounded-lg p-6 border border-amber-300/20">
                <h3 className="cinzel-font text-xl text-amber-300 mb-2">{type.name}</h3>
                <p className="cormorant-font text-base text-slate-300">{type.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6 mb-8">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-4">
            Biblical Examples of Fasting
          </h2>
          <div className="cormorant-font text-lg space-y-3">
            <p>
              <span className="text-amber-200 font-semibold">Moses</span> fasted 40 days on Mount
              Sinai when receiving the Law (Exodus 34:28).
            </p>
            <p>
              <span className="text-amber-200 font-semibold">David</span> fasted when seeking
              God's mercy for his sick child (2 Samuel 12:16).
            </p>
            <p>
              <span className="text-amber-200 font-semibold">Esther</span> called for a three-day
              fast before approaching the king to save her people (Esther 4:16).
            </p>
            <p>
              <span className="text-amber-200 font-semibold">Daniel</span> practiced partial
              fasting and received prophetic visions (Daniel 10:2-3).
            </p>
            <p>
              <span className="text-amber-200 font-semibold">Yeshua</span> fasted 40 days in the
              wilderness before beginning His ministry (Matthew 4:2).
            </p>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6 mb-8">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-4">
            Benefits of Fasting
          </h2>
          <ul className="cormorant-font text-lg space-y-2">
            <li>• Deepens Sensitivity - Hear God's Voice</li>
            <li>• Breakthrough - Strongholds Broken</li>
            <li>• Receive Financial Blessings</li>
            <li>• Your Health with spring forth</li>
            <li>• Supernatural Power - Receive a New Anointing</li>
            <li>• Feel God's Holy Presence in your heart!</li>
          </ul>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-4">
            How to Begin
          </h2>
          <p className="cormorant-font text-lg leading-relaxed">
            Start with short fasts and gradually extend the duration as you grow in this
            discipline. Always seek medical advice if you have health conditions. Remember
            that fasting is not about earning God's favor but about positioning your heart
            to hear His voice more clearly. Combine fasting with prayer and Scripture reading
            for maximum spiritual benefit. The goal is intimacy with God, not religious
            performance.
          </p>
        </div>
      </div>
    </div>
  );
}
