import { useState, useEffect, useRef, useCallback } from 'react';
import { Loader2, AlertCircle, ExternalLink } from 'lucide-react';
import { Playlist, getAllPlaylists } from '../../data/playlists';
import { PlayerState, RepeatMode, YTPlayer, YTPlayerEvent } from './types';
import PlayerControls from './PlayerControls';
import PlaylistGrid from './PlaylistGrid';

const YOUTUBE_API_SCRIPT_ID = 'youtube-iframe-api';

export default function VideoMusicPlayer() {
  const allPlaylists = getAllPlaylists();
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist>(allPlaylists[0]);
  const [playerState, setPlayerState] = useState<PlayerState>({
    isPlaying: false,
    volume: 50,
    isMuted: false,
    repeatMode: 'off',
    isShuffled: false,
    currentVideoTitle: '',
    currentVideoIndex: 0,
    isReady: false,
    error: null
  });
  const [isLoading, setIsLoading] = useState(true);

  const playerRef = useRef<YTPlayer | null>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const repeatModeRef = useRef<RepeatMode>('off');
  const currentPlaylistIdRef = useRef<string>(allPlaylists[0].playlistId);
  const lastVideoIndexRef = useRef<number>(0);

  const loadYouTubeAPI = useCallback(() => {
    return new Promise<void>((resolve) => {
      if (window.YT && window.YT.Player) {
        resolve();
        return;
      }

      if (document.getElementById(YOUTUBE_API_SCRIPT_ID)) {
        const checkYT = setInterval(() => {
          if (window.YT && window.YT.Player) {
            clearInterval(checkYT);
            resolve();
          }
        }, 100);
        return;
      }

      const tag = document.createElement('script');
      tag.id = YOUTUBE_API_SCRIPT_ID;
      tag.src = 'https://www.youtube.com/iframe_api';

      window.onYouTubeIframeAPIReady = () => {
        resolve();
      };

      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    });
  }, []);

  const createPlayer = useCallback((playlistId: string) => {
    if (!playerContainerRef.current || !window.YT) return;

    if (playerRef.current) {
      try {
        playerRef.current.destroy();
      } catch {
        // Player might already be destroyed
      }
      playerRef.current = null;
    }

    const playerElement = document.createElement('div');
    playerElement.id = 'yt-player-' + Date.now();
    playerContainerRef.current.innerHTML = '';
    playerContainerRef.current.appendChild(playerElement);

    currentPlaylistIdRef.current = playlistId;

    playerRef.current = new window.YT.Player(playerElement.id, {
      height: '100%',
      width: '100%',
      playerVars: {
        listType: 'playlist',
        list: playlistId,
        autoplay: 0,
        controls: 0,
        modestbranding: 1,
        rel: 0,
        showinfo: 0,
        fs: 0,
        playsinline: 1,
        enablejsapi: 1,
        origin: window.location.origin
      },
      events: {
        onReady: (event: YTPlayerEvent) => {
          setIsLoading(false);
          setPlayerState(prev => ({
            ...prev,
            isReady: true,
            error: null,
            currentVideoIndex: 0
          }));
          event.target.setVolume(50);
          updateVideoInfo(event.target);
        },
        onStateChange: (event: YTPlayerEvent) => {
          const state = event.data;

          if (state === window.YT.PlayerState.PLAYING) {
            setPlayerState(prev => ({ ...prev, isPlaying: true, error: null }));
            updateVideoInfo(event.target);
            lastVideoIndexRef.current = event.target.getPlaylistIndex();
          } else if (state === window.YT.PlayerState.PAUSED) {
            setPlayerState(prev => ({ ...prev, isPlaying: false }));
          } else if (state === window.YT.PlayerState.ENDED) {
            handleVideoEnded(event.target);
          } else if (state === window.YT.PlayerState.CUED) {
            updateVideoInfo(event.target);
          }
        },
        onError: (event: YTPlayerEvent) => {
          const errorMessages: Record<number, string> = {
            2: 'Invalid video ID',
            5: 'Video cannot be played in embedded player',
            100: 'Video not found or removed',
            101: 'Video owner does not allow embedded playback',
            150: 'Video owner does not allow embedded playback'
          };

          setPlayerState(prev => ({
            ...prev,
            error: errorMessages[event.data] || 'An error occurred',
            isPlaying: false
          }));
          setIsLoading(false);
        }
      }
    });
  }, []);

  const handleVideoEnded = useCallback((player: YTPlayer) => {
    const currentRepeatMode = repeatModeRef.current;

    if (currentRepeatMode === 'one') {
      setTimeout(() => {
        player.seekTo(0, true);
        player.playVideo();
      }, 100);
    } else if (currentRepeatMode === 'all') {
      const playlist = player.getPlaylist();
      const currentIndex = player.getPlaylistIndex();

      if (playlist && currentIndex >= playlist.length - 1) {
        setTimeout(() => {
          player.playVideoAt(0);
        }, 100);
      }
    }

    setPlayerState(prev => ({ ...prev, isPlaying: false }));
  }, []);

  const updateVideoInfo = (player: YTPlayer) => {
    try {
      const videoData = player.getVideoData();
      const index = player.getPlaylistIndex();
      if (videoData?.title) {
        setPlayerState(prev => ({
          ...prev,
          currentVideoTitle: videoData.title,
          currentVideoIndex: index >= 0 ? index : 0
        }));
      }
    } catch {
      // Video data not available yet
    }
  };

  useEffect(() => {
    loadYouTubeAPI().then(() => {
      createPlayer(selectedPlaylist.playlistId);
    });

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  const handleSelectPlaylist = useCallback((playlist: Playlist) => {
    if (playlist.playlistId === currentPlaylistIdRef.current) return;

    setSelectedPlaylist(playlist);
    setIsLoading(true);
    setPlayerState(prev => ({
      ...prev,
      isPlaying: false,
      currentVideoTitle: '',
      currentVideoIndex: 0,
      error: null,
      isReady: false
    }));

    createPlayer(playlist.playlistId);
  }, [createPlayer]);

  const handlePlayPause = useCallback(() => {
    if (!playerRef.current) return;

    if (playerState.isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  }, [playerState.isPlaying]);

  const handlePrevious = useCallback(() => {
    if (!playerRef.current) return;
    playerRef.current.previousVideo();
  }, []);

  const handleNext = useCallback(() => {
    if (!playerRef.current) return;
    playerRef.current.nextVideo();
  }, []);

  const handleVolumeChange = useCallback((volume: number) => {
    if (!playerRef.current) return;

    playerRef.current.setVolume(volume);
    if (volume > 0 && playerState.isMuted) {
      playerRef.current.unMute();
    }
    setPlayerState(prev => ({
      ...prev,
      volume,
      isMuted: volume === 0
    }));
  }, [playerState.isMuted]);

  const handleMuteToggle = useCallback(() => {
    if (!playerRef.current) return;

    if (playerState.isMuted) {
      playerRef.current.unMute();
      playerRef.current.setVolume(playerState.volume || 50);
    } else {
      playerRef.current.mute();
    }
    setPlayerState(prev => ({ ...prev, isMuted: !prev.isMuted }));
  }, [playerState.isMuted, playerState.volume]);

  const handleRepeatToggle = useCallback(() => {
    const modes: RepeatMode[] = ['off', 'all', 'one'];
    const currentIndex = modes.indexOf(repeatModeRef.current);
    const nextMode = modes[(currentIndex + 1) % modes.length];

    repeatModeRef.current = nextMode;

    if (playerRef.current) {
      playerRef.current.setLoop(nextMode === 'all');
    }

    setPlayerState(prev => ({ ...prev, repeatMode: nextMode }));
  }, []);

  const handleShuffleToggle = useCallback(() => {
    if (!playerRef.current) return;

    const newShuffled = !playerState.isShuffled;
    playerRef.current.setShuffle(newShuffled);
    setPlayerState(prev => ({ ...prev, isShuffled: newShuffled }));
  }, [playerState.isShuffled]);

  return (
    <div className="space-y-6">
      <div className="glass-effect rounded-xl p-4 sm:p-6">
        <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-900 border-2 border-amber-300/30">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/90 z-10">
              <Loader2 size={48} className="text-amber-300 animate-spin" />
            </div>
          )}

          {playerState.error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 z-10 p-4 text-center">
              <AlertCircle size={48} className="text-amber-300 mb-4" />
              <p className="text-white mb-4">{playerState.error}</p>
              <a
                href={`https://www.youtube.com/playlist?list=${selectedPlaylist.playlistId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-300 text-slate-900 rounded-lg hover:bg-amber-400 transition-colors"
              >
                <ExternalLink size={18} />
                Open on YouTube
              </a>
            </div>
          )}

          <div ref={playerContainerRef} className="w-full h-full" />
        </div>

        {playerState.currentVideoTitle && !playerState.error && (
          <div className="mt-4 text-center">
            <p className="cormorant-font text-lg text-white truncate">
              {playerState.currentVideoTitle}
            </p>
            <p className="text-sm text-slate-400 mt-1">
              From: {selectedPlaylist.name}
            </p>
          </div>
        )}

        <div className="mt-4">
          <PlayerControls
            isPlaying={playerState.isPlaying}
            isReady={playerState.isReady}
            volume={playerState.volume}
            isMuted={playerState.isMuted}
            repeatMode={playerState.repeatMode}
            isShuffled={playerState.isShuffled}
            currentPlaylistId={selectedPlaylist.playlistId}
            onPlayPause={handlePlayPause}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onVolumeChange={handleVolumeChange}
            onMuteToggle={handleMuteToggle}
            onRepeatToggle={handleRepeatToggle}
            onShuffleToggle={handleShuffleToggle}
          />
        </div>
      </div>

      <div className="glass-effect rounded-xl p-4 sm:p-6">
        <h2 className="cinzel-font text-xl sm:text-2xl font-semibold text-amber-300 mb-6 text-center">
          Choose a Playlist
        </h2>
        <PlaylistGrid
          selectedPlaylistId={selectedPlaylist.playlistId}
          onSelectPlaylist={handleSelectPlaylist}
        />
      </div>
    </div>
  );
}
