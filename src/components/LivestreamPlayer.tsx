import { useState, useEffect, useCallback, useRef } from 'react';
import { Radio, Play, ExternalLink, RefreshCw, Wifi, WifiOff, Bell } from 'lucide-react';

interface LivestreamPlayerProps {
  channelId: string;
  channelName: string;
}

type StreamStatus = 'checking' | 'live' | 'offline' | 'error';

function isInIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export default function LivestreamPlayer({ channelId, channelName }: LivestreamPlayerProps) {
  const [status, setStatus] = useState<StreamStatus>('checking');
  const [inPreview, setInPreview] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const checkIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const primaryEmbedUrl = `https://www.youtube.com/embed/live_stream?channel=${channelId}&autoplay=1&mute=0&rel=0&modestbranding=1`;
  const backupEmbedUrl = `https://www.youtube-nocookie.com/embed/live_stream?channel=${channelId}&autoplay=1&mute=0&rel=0`;
  const channelUrl = `https://www.youtube.com/channel/${channelId}/live`;
  const subscribeUrl = `https://www.youtube.com/channel/${channelId}?sub_confirmation=1`;

  const [currentEmbedUrl, setCurrentEmbedUrl] = useState(primaryEmbedUrl);

  useEffect(() => {
    setInPreview(isInIframe());
  }, []);

  const checkStreamStatus = useCallback(() => {
    setStatus('checking');
    setLastChecked(new Date());

    const testIframe = document.createElement('iframe');
    testIframe.style.display = 'none';
    testIframe.src = currentEmbedUrl;

    const timeout = setTimeout(() => {
      setStatus('live');
      if (document.body.contains(testIframe)) {
        document.body.removeChild(testIframe);
      }
    }, 3000);

    testIframe.onerror = () => {
      clearTimeout(timeout);
      if (currentEmbedUrl === primaryEmbedUrl && retryCount < 2) {
        setCurrentEmbedUrl(backupEmbedUrl);
        setRetryCount(prev => prev + 1);
      } else {
        setStatus('offline');
      }
      if (document.body.contains(testIframe)) {
        document.body.removeChild(testIframe);
      }
    };

    document.body.appendChild(testIframe);
  }, [currentEmbedUrl, primaryEmbedUrl, backupEmbedUrl, retryCount]);

  useEffect(() => {
    checkStreamStatus();

    checkIntervalRef.current = setInterval(() => {
      if (status === 'offline') {
        checkStreamStatus();
      }
    }, 60000);

    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
      }
    };
  }, []);

  const handleManualRefresh = () => {
    setRetryCount(0);
    setCurrentEmbedUrl(primaryEmbedUrl);
    checkStreamStatus();
  };

  const handleIframeError = () => {
    if (currentEmbedUrl === primaryEmbedUrl) {
      setCurrentEmbedUrl(backupEmbedUrl);
    } else {
      setStatus('error');
    }
  };

  const formatLastChecked = () => {
    if (!lastChecked) return '';
    return lastChecked.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (status === 'checking') {
    return (
      <div className="aspect-video bg-slate-900/80 rounded-lg flex items-center justify-center border-2 border-amber-300/30">
        <div className="text-center">
          <RefreshCw size={48} className="mx-auto mb-4 text-amber-300 animate-spin" />
          <p className="cormorant-font text-xl text-amber-200">Checking for live stream...</p>
          <p className="cormorant-font text-sm text-slate-400 mt-2">
            Connecting to {channelName}
          </p>
        </div>
      </div>
    );
  }

  if (inPreview && !showEmbed) {
    return (
      <div className="aspect-video bg-slate-900/80 rounded-lg flex items-center justify-center border-2 border-amber-300/30">
        <div className="text-center px-6">
          <Radio size={48} className="mx-auto mb-4 text-amber-300" />
          <p className="cormorant-font text-xl text-amber-200 mb-2">Preview Mode Detected</p>
          <p className="cormorant-font text-sm text-slate-400 mb-6">
            YouTube live streams are blocked in iframe previews due to security restrictions.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
            >
              <Play size={20} />
              Watch on YouTube
              <ExternalLink size={16} />
            </a>
            <button
              onClick={() => setShowEmbed(true)}
              className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
            >
              Try Embed Anyway
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'offline' || status === 'error') {
    return (
      <div className="aspect-video bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-lg border-2 border-amber-300/30 overflow-hidden relative">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
          <div className="relative mb-6">
            <WifiOff size={64} className="text-slate-500" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-slate-700 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-slate-500 rounded-full" />
            </div>
          </div>

          <h3 className="cinzel-font text-2xl text-amber-300 mb-2">Currently Offline</h3>
          <p className="cormorant-font text-lg text-slate-300 text-center mb-2">
            {channelName} is not streaming right now
          </p>
          <p className="cormorant-font text-sm text-slate-500 mb-6">
            {lastChecked && `Last checked: ${formatLastChecked()}`}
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
              href={subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg transition-colors"
            >
              <Bell size={18} />
              Subscribe for Notifications
            </a>
          </div>

          <div className="mt-8 text-center">
            <p className="cormorant-font text-sm text-slate-500 mb-3">
              Or watch previous streams:
            </p>
            <a
              href={`https://www.youtube.com/channel/${channelId}/videos`}
              target="_blank"
              rel="noopener noreferrer"
              className="cormorant-font text-amber-400 hover:text-amber-300 underline"
            >
              View Channel Videos
            </a>
          </div>
        </div>

        <div className="absolute top-4 right-4 flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-full">
          <div className="w-2 h-2 bg-slate-500 rounded-full" />
          <span className="text-xs text-slate-400 uppercase tracking-wider">Offline</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="aspect-video rounded-lg overflow-hidden border-2 border-amber-300/30 bg-black">
        <iframe
          ref={iframeRef}
          width="100%"
          height="100%"
          src={currentEmbedUrl}
          title={`${channelName} Live Stream`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full"
          onError={handleIframeError}
        />
      </div>

      <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600/90 px-3 py-1.5 rounded-full shadow-lg">
        <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
        <span className="text-xs text-white uppercase tracking-wider font-semibold">Live</span>
      </div>

      <div className="absolute top-4 right-4">
        <a
          href={channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-slate-900/80 hover:bg-slate-800 text-white px-3 py-1.5 rounded-full text-xs transition-colors"
        >
          <Wifi size={14} />
          Open on YouTube
          <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
}
