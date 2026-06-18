import React, { useContext } from 'react';
import { Playercontext } from '../context/PlayerContext';

const PlaylistDropdown = ({ song, onClose }) => {
    const { playlists, addSongToPlaylist } = useContext(Playercontext);

    if (playlists.length === 0) {
        return (
            <div className="absolute right-0 mt-2 w-48 bg-[#282828] text-white text-xs rounded shadow-xl z-50 p-3 text-zinc-400">
                Create a playlist first!
            </div>
        );
    }

    return (
        <div className="absolute right-0 mt-2 w-52 bg-[#282828] text-white text-sm rounded-md shadow-2xl z-50 py-1 border border-zinc-700 animate-fadeIn">
            <p className="px-3 py-1 text-xs text-zinc-400 border-b border-zinc-700 pb-1.5 mb-1">Add to playlist</p>
            <div className="max-h-40 overflow-y-auto no-scrollbar">
                {playlists.map((playlist) => (
                    <button
                        key={playlist.id}
                        onClick={(e) => {
                            e.stopPropagation(); // Stops song from playing when clicking the button
                            addSongToPlaylist(playlist.id, song);
                            onClose();
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-[#3e3e3e] transition-colors truncate"
                    >
                        {playlist.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PlaylistDropdown;