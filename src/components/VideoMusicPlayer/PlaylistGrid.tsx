import { Music, Check } from 'lucide-react';
import { playlistCategories, Playlist } from '../../data/playlists';

interface PlaylistGridProps {
  selectedPlaylistId: string;
  onSelectPlaylist: (playlist: Playlist) => void;
}

export default function PlaylistGrid({ selectedPlaylistId, onSelectPlaylist }: PlaylistGridProps) {
  return (
    <div className="space-y-6">
      {playlistCategories.map((category) => (
        <div key={category.name}>
          <h3 className="cinzel-font text-lg text-amber-300/80 mb-3 px-1">
            {category.name}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {category.playlists.map((playlist) => {
              const isSelected = playlist.playlistId === selectedPlaylistId;
              return (
                <button
                  key={playlist.id}
                  onClick={() => onSelectPlaylist(playlist)}
                  className={`
                    relative p-4 rounded-lg border transition-all duration-200
                    text-left group
                    ${isSelected
                      ? 'bg-amber-300/20 border-amber-300 shadow-lg shadow-amber-300/20'
                      : 'bg-slate-900/60 border-amber-300/20 hover:border-amber-300/50 hover:bg-slate-900/80'
                    }
                  `}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2">
                      <Check size={16} className="text-amber-300" />
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-2">
                    <Music
                      size={18}
                      className={`${isSelected ? 'text-amber-300' : 'text-amber-300/60 group-hover:text-amber-300/80'} transition-colors`}
                    />
                  </div>
                  <h4 className={`
                    cinzel-font text-sm font-medium leading-tight
                    ${isSelected ? 'text-amber-300' : 'text-white/90 group-hover:text-white'}
                    transition-colors
                  `}>
                    {playlist.name}
                  </h4>
                  <p className="cormorant-font text-xs text-slate-400 mt-1 line-clamp-2">
                    {playlist.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
