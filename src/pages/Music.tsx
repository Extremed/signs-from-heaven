import { Music2 } from 'lucide-react';
import VideoMusicPlayer from '../components/VideoMusicPlayer';

export default function Music() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Music2 size={48} className="text-amber-300" />
          <h1 className="cinzel-font text-4xl md:text-6xl font-bold text-amber-300 text-center">
            Music
          </h1>
        </div>

        <div className="glass-effect rounded-xl p-8 mb-8">
          <div className="cormorant-font text-lg leading-relaxed space-y-4 text-center">
            <p className="text-amber-200 font-semibold">
              Sing to YEHOVAH a NEW SONG!
              <br />
              <span className="text-sm text-slate-400">
                - Psalm 96:1, Psalm 98:1, Psalm 144:9, Psalm 149:1, Isaiah 42:10
              </span>
            </p>
          </div>
        </div>

        <VideoMusicPlayer />

        <div className="glass-effect rounded-xl p-6 mt-8">
          <h2 className="cinzel-font text-2xl font-semibold text-amber-300 mb-4">
            About Our Songs
          </h2>
          <p className="cormorant-font text-lg leading-relaxed">
The Divine Names YHVH (YEHOVAH) and YESHUA are often purposefully omitted from contemporary music.  This creates a disconnect from the very Creator to whom the songs are written, distancing everyone from the power in His Name!  The recent introduction of AI (Artificial Intelligence) has made it possible to circumvent this error and restore worship to its original form.  I hope you enjoy the beauty of His Presence as we create an atmosphere where the Holy Spirit can dwell richly through music honoring His Divine Names!
          </p>
          <p>
            &nbsp;
          </p>
          <p className="text-amber-200 font">
          Give unto YEHOVAH the GLORY DUE to His NAME! 
             <br />
              <span className="text-sm text-slate-400">
            - Psalm 29:2 (A Psalm of David)
              </span>
          </p>
        </div>
      </div>
    </div>
  );
}
