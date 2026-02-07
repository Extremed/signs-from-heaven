import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  Repeat1,
  Shuffle,
  ExternalLink
} from 'lucide-react';
import { RepeatMode } from './types';

interface PlayerControlsProps {
  isPlaying: boolean;
  isReady: boolean;
  volume: number;
  isMuted: boolean;
  repeatMode: RepeatMode;
  isShuffled: boolean;
  currentPlaylistId: string;
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onVolumeChange: (volume: number) => void;
  onMuteToggle: () => void;
  onRepeatToggle: () => void;
  onShuffleToggle: () => void;
}

export default function PlayerControls({
  isPlaying,
  isReady,
  volume,
  isMuted,
  repeatMode,
  isShuffled,
  currentPlaylistId,
  onPlayPause,
  onPrevious,
  onNext,
  onVolumeChange,
  onMuteToggle,
  onRepeatToggle,
  onShuffleToggle
}: PlayerControlsProps) {
  const youtubePlaylistUrl = `https://www.youtube.com/playlist?list=${currentPlaylistId}`;

  const getRepeatIcon = () => {
    if (repeatMode === 'one') {
      return <Repeat1 size={20} />;
    }
    return <Repeat size={20} />;
  };

  const getRepeatLabel = () => {
    switch (repeatMode) {
      case 'off': return 'Repeat Off';
      case 'all': return 'Repeat All';
      case 'one': return 'Repeat One';
    }
  };

  return (
    <div className="bg-slate-900/80 rounded-lg p-4 border border-amber-300/20">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={onPrevious}
            disabled={!isReady}
            className="p-2 rounded-full hover:bg-amber-300/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Previous track"
          >
            <SkipBack size={24} className="text-amber-300" />
          </button>

          <button
            onClick={onPlayPause}
            disabled={!isReady}
            className="p-3 rounded-full bg-amber-300 hover:bg-amber-400 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause size={28} className="text-slate-900" />
            ) : (
              <Play size={28} className="text-slate-900 ml-1" />
            )}
          </button>

          <button
            onClick={onNext}
            disabled={!isReady}
            className="p-2 rounded-full hover:bg-amber-300/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Next track"
          >
            <SkipForward size={24} className="text-amber-300" />
          </button>
        </div>

        <div className="flex items-center gap-3 flex-1 min-w-0">
          <button
            onClick={onMuteToggle}
            disabled={!isReady}
            className="p-2 rounded-full hover:bg-amber-300/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? (
              <VolumeX size={20} className="text-amber-300/60" />
            ) : (
              <Volume2 size={20} className="text-amber-300" />
            )}
          </button>

          <input
            type="range"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseInt(e.target.value))}
            disabled={!isReady}
            className="w-24 sm:w-32 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:w-3
              [&::-webkit-slider-thumb]:h-3
              [&::-webkit-slider-thumb]:bg-amber-300
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-moz-range-thumb]:w-3
              [&::-moz-range-thumb]:h-3
              [&::-moz-range-thumb]:bg-amber-300
              [&::-moz-range-thumb]:rounded-full
              [&::-moz-range-thumb]:border-0
              [&::-moz-range-thumb]:cursor-pointer
              disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Volume"
          />
          <span className="text-xs text-slate-400 w-8 text-right">{isMuted ? 0 : volume}%</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={onShuffleToggle}
            disabled={!isReady}
            className={`
              p-2 rounded-full transition-colors disabled:opacity-40 disabled:cursor-not-allowed
              ${isShuffled ? 'bg-amber-300/30 text-amber-300' : 'hover:bg-amber-300/20 text-amber-300/60'}
            `}
            aria-label={isShuffled ? 'Shuffle On' : 'Shuffle Off'}
            title={isShuffled ? 'Shuffle On' : 'Shuffle Off'}
          >
            <Shuffle size={20} />
          </button>

          <button
            onClick={onRepeatToggle}
            disabled={!isReady}
            className={`
              p-2 rounded-full transition-colors disabled:opacity-40 disabled:cursor-not-allowed
              ${repeatMode !== 'off' ? 'bg-amber-300/30 text-amber-300' : 'hover:bg-amber-300/20 text-amber-300/60'}
            `}
            aria-label={getRepeatLabel()}
            title={getRepeatLabel()}
          >
            {getRepeatIcon()}
          </button>

          <a
            href={youtubePlaylistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-amber-300/20 transition-colors text-amber-300/60 hover:text-amber-300"
            aria-label="Open playlist on YouTube"
            title="Open on YouTube"
          >
            <ExternalLink size={20} />
          </a>
        </div>
      </div>
    </div>
  );
}
