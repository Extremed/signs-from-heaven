import { Radio, Youtube, Bell, Calendar, Clock } from 'lucide-react';
import LivestreamPlayer from '../components/LivestreamPlayer';
import RumbleLivestreamPlayer from '../components/RumbleLivestreamPlayer';
import RumbleIcon from '../components/icons/RumbleIcon';

const CHANNEL_CONFIG = {
  channelId: 'UCII_4NGVgt7tQdU5VB7wtyQ',
  channelName: 'Signs From Heaven',
  userId: 'II_4NGVgt7tQdU5VB7wtyQ',
};

const RUMBLE_CONFIG = {
  channelName: 'SignsFromHeaven',
  apiKey: 'EkdsoeaX8yJJh4ikSrzhLpR2jhoAYRpqSUP56R_yOiJAjWmRR8JaBNZ2KlYM7W4xXU4gDn-r7oyLvLyqjUjNMQ',
};

export default function Livestream() {
  const subscribeUrl = `https://www.youtube.com/channel/${CHANNEL_CONFIG.channelId}?sub_confirmation=1`;
  const rumbleChannelUrl = `https://rumble.com/c/${RUMBLE_CONFIG.channelName}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Radio size={48} className="text-amber-300" />
          <h1 className="cinzel-font text-4xl md:text-6xl font-bold text-amber-300 text-center">
            Livestream
          </h1>
        </div>

        <div className="glass-effect rounded-xl p-6 md:p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <RumbleIcon size={28} className="text-green-400" />
            <h2 className="cinzel-font text-2xl font-semibold text-green-400">
              Rumble Live
            </h2>
          </div>
          <div className="mb-6">
            <RumbleLivestreamPlayer
              channelName={RUMBLE_CONFIG.channelName}
              apiKey={RUMBLE_CONFIG.apiKey}
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-700/50">
            <div className="flex items-center gap-3">
              <RumbleIcon size={24} className="text-green-400" />
              <span className="cormorant-font text-lg text-slate-300">
                {RUMBLE_CONFIG.channelName}
              </span>
            </div>
            <a
              href={rumbleChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg transition-colors font-medium"
            >
              <Bell size={18} />
              Follow on Rumble
            </a>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6 md:p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Youtube size={28} className="text-red-500" />
            <h2 className="cinzel-font text-2xl font-semibold text-red-400">
              YouTube Live
            </h2>
          </div>
          <div className="mb-6">
            <LivestreamPlayer
              channelId={CHANNEL_CONFIG.channelId}
              channelName={CHANNEL_CONFIG.channelName}
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-700/50">
            <div className="flex items-center gap-3">
              <Youtube size={24} className="text-red-500" />
              <span className="cormorant-font text-lg text-slate-300">
                {CHANNEL_CONFIG.channelName}
              </span>
            </div>
            <a
              href={subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg transition-colors font-medium"
            >
              <Bell size={18} />
              Subscribe
            </a>
          </div>
        </div>

        <div className="glass-effect rounded-xl p-6 mb-8 text-center">
          <h3 className="cinzel-font text-xl text-amber-300 mb-4">
            Stream Information
          </h3>
          <div className="cormorant-font text-lg leading-relaxed">
            <p className="mb-4">
              Join us for live teachings, worship, and prophetic insights as we explore
              the signs of the times together!
            </p>
            <p className="text-amber-200 font-semibold italic mb-4">
              "For where two or three gather in My name, there am I with them." - Matthew 18:20
            </p>
            <p className="text-slate-400 text-sm">
              Both players automatically detect when {CHANNEL_CONFIG.channelName} goes live.
              The Rumble player checks every 45 seconds. If you experience any issues,
              try refreshing the page or watching directly on the platform.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-effect rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Calendar size={24} className="text-amber-300" />
              <h2 className="cinzel-font text-2xl font-semibold text-amber-300">
                Stream Topics
              </h2>
            </div>
            <div className="cormorant-font text-lg space-y-3">
              <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg">
                <div className="w-2 h-2 bg-amber-300 rounded-full" />
                <span>Worship & Praise Music</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg">
                <div className="w-2 h-2 bg-amber-300 rounded-full" />
                <span>Bible Study & Teaching</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg">
                <div className="w-2 h-2 bg-amber-300 rounded-full" />
                <span>Prophetic Insights</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg">
                <div className="w-2 h-2 bg-amber-300 rounded-full" />
                <span>Signs of the Times Discussion</span>
              </div>
            </div>
          </div>

          <div className="glass-effect rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Clock size={24} className="text-amber-300" />
              <h2 className="cinzel-font text-2xl font-semibold text-amber-300">
                Stay Connected
              </h2>
            </div>
            <div className="cormorant-font text-lg space-y-4">
              <p>
                Subscribe to our channels to receive notifications whenever we go live.
                Don't miss out on these powerful times of fellowship and revelation.
              </p>
              <div className="bg-slate-800/50 rounded-lg p-4">
                <p className="text-sm text-slate-400 mb-2">How to get notified:</p>
                <ol className="text-sm text-slate-300 space-y-1 list-decimal list-inside">
                  <li>Follow on Rumble and subscribe on YouTube</li>
                  <li>Click the bell icon on each platform</li>
                  <li>Select "All" for all notifications</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
