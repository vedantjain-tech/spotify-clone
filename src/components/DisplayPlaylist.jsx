import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { Playercontext } from '../context/PlayerContext';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom'


const DisplayPlaylist = () => {
    const { id } = useParams();
    const {
    playlists,
    playWithId,
    removePlaylist
} = useContext(Playercontext);
const navigate = useNavigate();
    // Find current playlist data structure
    const currentPlaylist = playlists.find(p => p.id === id);

    if (!currentPlaylist) {
        return (
            <div className="text-white p-6 min-h-screen bg-[#121212]">
                <p className="mt-10 text-zinc-400 text-center">Playlist not found.</p>
            </div>
        );
    }

    return (
        <div className="h-full w-full overflow-y-auto no-scrollbar bg-gradient-to-b from-[#2e2e2e] to-[#121212] text-white px-6 pb-24 select-none">
            {/* <Navbar /> */}

            {/* 💡 Top Filter Capsules Added (All / Music / Podcasts) */}
            <div className='flex items-center gap-2 mt-4 mb-6'>
                <p className='bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer'>All</p>
                <p className='bg-[#242424] hover:bg-[#2a2a2a] text-white px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer transition'>Music</p>
                <p className='bg-[#242424] hover:bg-[#2a2a2a] text-white px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer transition'>Podcasts</p>
            </div>

            {/* Playlist Header Hero Banner Layout Matching the Image Exactly */}
            <div className="mt-6 flex flex-col md:flex-row md:items-end gap-6 mb-8">
                {currentPlaylist.image ? (
                    <img className="w-48 h-48 sm:w-52 sm:h-52 rounded shadow-2xl object-cover" src={currentPlaylist.image} alt="" />
                ) : (
                    <div className="w-48 h-48 sm:w-52 sm:h-52 rounded bg-gradient-to-br from-purple-700 to-indigo-900 flex flex-col items-center justify-center shadow-2xl border border-zinc-800 relative group">
                        <img className="w-16 opacity-50 group-hover:opacity-70 transition-opacity" src={assets.stack_icon} alt="" />
                        <span className="absolute bottom-4 text-[11px] uppercase tracking-widest text-zinc-400 font-bold">Custom Mix</span>
                    </div>
                )}
                <div className="flex flex-col gap-1 md:mb-2">
                    <p className="text-xs uppercase font-bold tracking-wider text-zinc-300">Playlist</p>
                    <h1 className="text-4xl md:text-7xl font-black tracking-tight mb-3 text-white">{currentPlaylist.name}</h1>
                    
                    {/* Meta information sub-row description alignment layout standard */}
                    <div className='flex flex-wrap items-center gap-1.5 text-sm text-zinc-300 font-medium'>
                        <div className="flex items-center gap-1">
                            <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-[10px] text-black font-bold">S</div>
                            <span className="text-white font-bold hover:underline cursor-pointer">Spotify</span>
                        </div>
                        <span>•</span>
                        <span className="text-zinc-300">9,468,894 likes</span>
                        <span>•</span>
                        <span className="text-white font-bold">{currentPlaylist.songs.length} songs,</span>
                        <span className="text-zinc-400">about 3 hr 30 min</span>
                    </div>
                </div>
            </div>
<div className='flex items-center mb-6 px-2'>
  <button
    onClick={() => {
        const confirmDelete = window.confirm(
            `Delete "${currentPlaylist.name}" playlist?`
        );

        if (confirmDelete) {
            removePlaylist(currentPlaylist.id);
            navigate('/');
        }
    }}
    className='text-sm font-bold text-zinc-400 hover:text-red-400 border border-zinc-700 hover:border-red-500/30 px-4 py-2 rounded-full transition bg-black/20'
>
    Delete Playlist
</button>
</div>
            {/* 💡 Fixed Table Header Row Layout Matching Image Columns Grid */}
            <div className="grid grid-cols-12 gap-4 p-2 text-zinc-400 text-sm border-b border-zinc-800/60 font-medium mb-4 px-4 items-center tracking-wide">
                <div className="col-span-6 md:col-span-5 flex items-center gap-4">
                    <span className="w-4 text-center">#</span>
                    <span>Title</span>
                </div>
                <div className="col-span-3 md:col-span-4 hidden sm:block">Album</div>
                <div className="col-span-3 hidden md:block">Date Added</div>
                <div className="col-span-6 sm:col-span-3 md:col-span-1 flex justify-end pr-4">
                    {/* SVG Clock Icon replacing standard plain text characters */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                </div>
            </div>

            {/* Dynamic Songs Rendering Collection Loop Container */}
            {currentPlaylist.songs.length === 0 ? (
                <div className="text-center py-20 text-zinc-500 text-sm border border-dashed border-zinc-800 rounded-xl m-4 bg-black/10">
                    This playlist is empty. Click the <span className="text-white font-bold px-1.5 py-0.5 bg-zinc-800 rounded text-xs">+</span> icon on any song card to build your mix!
                </div>
            ) : (
                <div className="flex flex-col">
                    {currentPlaylist.songs.map((song, index) => (
                        <div 
                            key={song.id}
                            onClick={() => playWithId(song.id)}
                            className="grid grid-cols-12 gap-4 p-3 items-center rounded-md hover:bg-white/10 active:bg-white/5 cursor-pointer group transition-colors px-4"
                        >
                            {/* Track Index and Primary Metadata Block */}
                            <div className="col-span-6 md:col-span-5 flex items-center gap-4 text-white overflow-hidden">
                                <span className="text-zinc-400 font-medium w-4 text-center group-hover:text-white transition-colors">
                                    {/* Show track listing row index or toggle play indicators smoothly */}
                                    <span className='group-hover:hidden'>{index + 1}</span>
                                    <span className='hidden group-hover:inline text-xs text-emerald-400'>▶</span>
                                </span>
                                <img className="w-10 h-10 rounded object-cover shadow" src={song.image} alt="" />
                                <div className="flex flex-col overflow-hidden">
                                    <p className="font-semibold truncate text-[15px] text-white group-hover:text-emerald-400 transition-colors">{song.name}</p>
                                    <p className="text-xs text-zinc-400 truncate mt-0.5 group-hover:text-zinc-300">Artist Track Info</p>
                                </div>
                            </div>

                            {/* Album column value mapping standard structural elements */}
                            <div className="col-span-3 md:col-span-4 hidden sm:block text-zinc-400 text-sm truncate group-hover:text-zinc-200">
                                {song.desc || "Trending Global"}
                            </div>

                            {/* Date added field element mock value standard structure */}
                            <div className="col-span-3 hidden md:block text-zinc-400 text-sm font-normal">
                                5 days ago
                            </div>

                            {/* Length Duration alignment right-justified matching clock node position metrics */}
                            <div className="col-span-6 sm:col-span-3 md:col-span-1 text-zinc-400 text-sm font-normal text-end pr-4 group-hover:text-zinc-200">
                                3:00
                            </div>
                        </div>
                    ))}
                </div>
            )} 
        </div>
    );
};

export default DisplayPlaylist;