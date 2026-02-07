export type RepeatMode = 'off' | 'all' | 'one';

export interface PlayerState {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  repeatMode: RepeatMode;
  isShuffled: boolean;
  currentVideoTitle: string;
  currentVideoIndex: number;
  isReady: boolean;
  error: string | null;
}

export interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  nextVideo: () => void;
  previousVideo: () => void;
  playVideoAt: (index: number) => void;
  setVolume: (volume: number) => void;
  getVolume: () => number;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setShuffle: (shuffle: boolean) => void;
  setLoop: (loop: boolean) => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getPlaylistIndex: () => number;
  getPlaylist: () => string[] | null;
  getVideoData: () => { title: string; video_id: string };
  loadPlaylist: (options: {
    listType: string;
    list: string;
    index?: number;
    startSeconds?: number;
  }) => void;
  cuePlaylist: (options: {
    listType: string;
    list: string;
    index?: number;
    startSeconds?: number;
  }) => void;
  destroy: () => void;
}

export interface YTPlayerEvent {
  target: YTPlayer;
  data: number;
}

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string,
        options: {
          height?: string | number;
          width?: string | number;
          playerVars?: Record<string, unknown>;
          events?: {
            onReady?: (event: YTPlayerEvent) => void;
            onStateChange?: (event: YTPlayerEvent) => void;
            onError?: (event: YTPlayerEvent) => void;
          };
        }
      ) => YTPlayer;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady: () => void;
  }
}
