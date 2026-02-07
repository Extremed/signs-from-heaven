import { useState, useEffect } from 'react';
import { Play, ExternalLink } from 'lucide-react';

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
}

function isInIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export default function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  const [inPreview, setInPreview] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setInPreview(isInIframe());
  }, []);

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  const fallbackThumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}`;

  if (showEmbed && !hasError) {
    return (
      <div className="aspect-video rounded-lg overflow-hidden border-2 border-amber-300/30 relative">
        <iframe
          width="100%"
          height="100%"
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  if (inPreview || hasError) {
    return (
      <div className="aspect-video rounded-lg overflow-hidden border-2 border-amber-300/30 relative group">
        <img
          src={thumbnailUrl}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = fallbackThumbnail;
          }}
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-4">
          <div className="text-center px-4">
            <p className="text-amber-300 font-semibold mb-2">Preview Mode Detected</p>
            <p className="text-gray-300 text-sm mb-4">
              YouTube embeds are blocked in iframe previews due to security restrictions.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
            >
              <Play size={20} />
              Watch on YouTube
              <ExternalLink size={16} />
            </a>
            <button
              onClick={() => setShowEmbed(true)}
              className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
            >
              Try Embed Anyway
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-video rounded-lg overflow-hidden border-2 border-amber-300/30 relative">
      <iframe
        width="100%"
        height="100%"
        src={embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="w-full h-full"
      />
    </div>
  );
}
