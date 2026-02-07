import { useState, useEffect, useCallback, useRef } from 'react';
import { ExternalLink, RefreshCw, Wifi, WifiOff } from 'lucide-react';
import RumbleIcon from './icons/RumbleIcon';

interface RumbleLivestreamPlayerProps {
  channelName: string;
  apiKey: string;
}

interface LivestreamData {
  id: string;
  title?: string;
  embed_url?: string;
}

interface ApiResponse {
  livestreams?: LivestreamData[];
  now?: number;
}

type StreamStatus = 'checking' | 'live' | 'offline' | 'error';

export default function RumbleLivestreamPlayer({ channelName, apiKey }: RumbleLivestreamPlayerProps) {
  const [status, setStatus] = useState<StreamStatus>('checking');
  const [livestreamData, setLivestreamData] = useState<LivestreamData | null>(null);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const checkIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const API_URL = `https://rumble.com/-livestream-api/get-data?key=${apiKey}`;
  const CHANNEL_URL = `https://rumble.com/c/${channelName}`;
  const LIVE_EMBED_URL = `https://rumble.com/embed/live/${channelName.toLowerCase()}/`;

  const checkStreamStatus = useCallback(async () => {
    setLastChecked(new Date());

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch(API_URL, {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`API returned ${response.status}`);
      }

      const data: ApiResponse = await response.json();

      if (data.livestreams && Array.isArray(data.livestreams) && data.livestreams.length > 0) {
        setLivestreamData(data.livestreams[0]);
        setStatus('live');
        setErrorMessage('');
      } else {
        setLivestreamData(null);
        setStatus('offline');
        setErrorMessage('');
      }
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          setErrorMessage('Request timed out');
        } else {
          setErrorMessage(error.message);
        }
      }
      setStatus('offline');
      setLivestreamData(null);
    }
  }, [API_URL]);

  useEffect(() => {
    checkStreamStatus();

    checkIntervalRef.current = setInterval(() => {
      checkStreamStatus();
    }, 45000);

    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
      }
    };
  }, [checkStreamStatus]);

  const handleManualRefresh = () => {
    setStatus('checking');
    checkStreamStatus();
  };

  const formatLastChecked = () => {
    if (!lastChecked) return '';
    return lastChecked.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getEmbedUrl = () => {
    if (livestreamData?.embed_url) {
      return livestreamData.embed_url;
    }
    return LIVE_EMBED_URL;
  };

  if (status === 'checking') {
    return (
      <div className="aspect-video bg-slate-900/80 rounded-lg flex items-center justify-center border-2 border-green-500/30">
        <div className="text-center">
          <RefreshCw size={48} className="mx-auto mb-4 text-green-400 animate-spin" />
          <p className="cormorant-font text-xl text-green-200">Checking Rumble for live stream...</p>
          <p className="cormorant-font text-sm text-slate-400 mt-2">
            Connecting to {channelName}
          </p>
        </div>
      </div>
    );
  }

  if (status === 'offline' || status === 'error') {
    return (
      <div className="aspect-video bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-lg border-2 border-green-500/30 overflow-hidden relative">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
          <div className="relative mb-6">
            <WifiOff size={64} className="text-slate-500" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-slate-700 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-slate-500 rounded-full" />
            </div>
          </div>

          <h3 className="cinzel-font text-2xl text-green-400 mb-2">Rumble Stream Offline</h3>
          <p className="cormorant-font text-lg text-slate-300 text-center mb-2">
            {channelName} is not streaming on Rumble right now
          </p>
          <p className="cormorant-font text-sm text-slate-500 mb-6">
            {lastChecked && `Last checked: ${formatLastChecked()}`}
            {errorMessage && ` | ${errorMessage}`}
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleManualRefresh}
              className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg transition-colors"
            >
              <RefreshCw size={18} />
              Check Again
            </button>
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg transition-colors"
            >
              <RumbleIcon size={18} />
              Visit Channel
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="mt-6 text-center">
            <p className="cormorant-font text-sm text-slate-500">
              Auto-checking every 45 seconds
            </p>
          </div>
        </div>

        <div className="absolute top-4 right-4 flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-full">
          <RumbleIcon size={14} className="text-green-400" />
          <div className="w-2 h-2 bg-slate-500 rounded-full" />
          <span className="text-xs text-slate-400 uppercase tracking-wider">Offline</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="aspect-video rounded-lg overflow-hidden border-2 border-green-500/30 bg-black">
        <iframe
          ref={iframeRef}
          width="100%"
          height="100%"
          src={getEmbedUrl()}
          title={`${channelName} Rumble Live Stream`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
          allowFullScreen
          className="w-full h-full"
        />
      </div>

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-green-600/90 px-3 py-1.5 rounded-full shadow-lg">
        <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
        <RumbleIcon size={14} className="text-white" />
        <span className="text-xs text-white uppercase tracking-wider font-semibold">Live on Rumble</span>
      </div>

      <div className="absolute top-4 right-4">
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-slate-900/80 hover:bg-slate-800 text-white px-3 py-1.5 rounded-full text-xs transition-colors"
        >
          <Wifi size={14} />
          Open on Rumble
          <ExternalLink size={12} />
        </a>
      </div>

      {livestreamData?.title && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-slate-900/80 px-4 py-2 rounded-lg">
            <p className="text-white text-sm truncate">{livestreamData.title}</p>
          </div>
        </div>
      )}
    </div>
  );
}
