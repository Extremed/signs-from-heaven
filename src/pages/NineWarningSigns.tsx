import { AlertTriangle } from 'lucide-react';
import YouTubeEmbed from '../components/YouTubeEmbed';
import RelatedTopics from '../components/RelatedTopics';

export default function NineWarningSigns() {
  const signs = [
    { date: "November 28, 2013", description: "A Comet makes perihelion on Hanukkah" },
    { date: "April 15, 2014", description: "A Blood Moon (Total Lunar Eclipse) on Unleavened Bread" },
    { date: "June 8, 2014", description: "An Asteroid called \"The Beast\" makes closest approach on Pentecost" },
    { date: "October 8, 2014", description: "A Blood Moon on the Eve of Tabernacles" },
    { date: "March 20, 2015", description: "A Total Solar Eclipse on the Eve of the Biblical New Year" },
    { date: "April 4, 2015", description: "A Blood Moon on the Appointed Time of Unleavened Bread" },
    { date: "May 23, 2015", description: "Saturn makes closest approach to earth on the Eve of Pentecost" },
    { date: "September 13, 2015", description: "A Partial Solar Eclipse on the Eve of Trumpets" },
    { date: "September 28, 2015", description: "A Blood Moon on Tabernacles" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="cinzel-font text-4xl md:text-6xl font-bold text-amber-300 text-center mb-8">
          Nine Warning Signs
        </h1>

        <div className="glass-effect rounded-xl p-8 mb-8">
          <div className="mb-6">
            <YouTubeEmbed videoId="meP1aD8tVWA" title="Nine Warning Signs" />
          </div>

          <div className="cormorant-font text-lg leading-relaxed space-y-4">
            <p>
              From November 2013 through September 2015, nine “Warning Signs” appeared in the heavens – each timed                           concurrently with a Biblical Appointed Time (Feast) of Yehovah.
            <p>
              &nbsp;
            </p>
             
            
            
            
            <p className="text-amber-200 font-semibold">
            <ul>
              <li>4 Lunar Eclipses (Blood Moons)</li>
              <li>2 Solar Eclipses</li>
              <li>1 Comet named ISON (I the SON!)</li>
              <li>1 Asteroid nicknamed “The BEAST”</li>
              <li>1 Close Approach of Saturn (Satan)</li>
             </ul>
              </p>
            </p>

            <p>
            A sequence of four consecutive Blood Moons occurs every 55 years.
            All four of these Blood Moons land on a Biblical Feast Day once every 250 years.
            Add five more signs and the chances of this happening are slim to none. 
            </p>
            <p>
            Three days before the final Blood Moon in this sequence, the United Nations passed the 2030 agenda.  
            Included in this nefarious plan is a scheme to give a global identification number to everyone on the planet,
            which will become the Biblical Mark of the Beast!
            </p>
          
            
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6 mb-8">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-6 flex items-center gap-2">
            <AlertTriangle size={28} />
            The Nine Signs - You Have Been WARNED!
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-amber-400/50">
                  <th className="cinzel-font text-left text-amber-300 py-3 px-4 text-lg">Date</th>
                  <th className="cinzel-font text-left text-amber-300 py-3 px-4 text-lg">Description</th>
                </tr>
              </thead>
              <tbody>
                {signs.map((sign, index) => (
                  <tr key={index} className="border-b border-amber-300/20 hover:bg-slate-800/50 transition-colors">
                    <td className="cormorant-font py-4 px-4 text-amber-100 whitespace-nowrap">{sign.date}</td>
                    <td className="cormorant-font py-4 px-4 text-white">{sign.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-4">
            Biblical Foundation
          </h2>
          <div className="cormorant-font text-lg leading-relaxed space-y-4">
            <p>
              Yeshua warned His disciples about the signs that would precede His return
              and the end of the age. These nine warning signs serve as divine markers,
              revealing God's prophetic timeline unfolding before our eyes.
            </p>
            <p className="text-amber-200 font-semibold italic border-l-4 border-amber-400/50 pl-4 mb-8">
              "And there will be <span className="text-amber-400 font-semibold">SIGNS</span> in the <span className="text-amber-400 font-semibold">SUN</span>, in the <span className="text-amber-400 font-semibold">MOON</span>, and in the <span className="text-amber-400 font-semibold">STARS</span>; and on the earth distress of nations, with perplexity, the sea and the waves roaring;
men's hearts failing them from fear and the expectation of those things which are coming on the earth, for the powers of heaven will be shaken."
- Luke 21:25-26
            </p>
            <p>
              Blood Moons are one of the Signs of the End Times!
            </p>
            <p className="text-amber-200 font-semibold italic border-l-4 border-amber-400/50 pl-4 mb-8">
              "And I will show <span className="text-amber-400 font-semibold">WONDERS in the HEAVENS</span> and in the earth: Blood
              and fire and pillars of smoke.<br/>
              The sun shall be turned into darkness, And the <span className="text-amber-400 font-semibold">MOON into BLOOD</span>,
              Before the coming of the great and awesome day of YEHOVAH."<br />
              - Joel 2:30-31
            </p>
          </div>
        </div>

        <div className="mt-8">
          <RelatedTopics topics={[
            { title: "Satan's Fall", path: "/satans-fall", description: "How Satan was cast down and what it means for humanity" },
            { title: "Mark of the Beast", path: "/mark-of-the-beast", description: "Understanding the mark and its prophetic significance" },
            { title: "Fulfilled Prophecies", path: "/fulfilled-prophecies", description: "Modern fulfillments of ancient biblical prophecies" },
          ]} />
        </div>
      </div>
    </div>
  );
}
