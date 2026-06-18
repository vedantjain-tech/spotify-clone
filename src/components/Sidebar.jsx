
import React, { useContext, useState } from 'react';
import { assets, popluarpodcasts } from "../assets/assets";
import { useNavigate } from 'react-router-dom';
import { Playercontext } from '../context/PlayerContext';

const Sidebar = () => {
    const navigate = useNavigate();
    const { playlists, createPlaylist, removePlaylist } = useContext(Playercontext);
    const [showPodcasts, setShowPodcasts] = useState(false);

    return (
        <div className='w-[25%] h-full hidden lg:flex flex-col text-white select-none'>

            <div className='bg-[#121212] h-full rounded-xl flex flex-col overflow-hidden border border-zinc-900/30'>

                {/* Header */}
                <div className='p-4 flex items-center justify-between text-zinc-400'>
                    <div className='flex items-center gap-3 cursor-pointer hover:text-white transition'>
                        <img
                            className='w-6'
                            src={assets.stack_icon}
                            alt="Library"
                        />
                        <p className='font-bold text-[15px]'>
                            Your Library
                        </p>
                    </div>

                    <img
                        onClick={createPlaylist}
                        className='w-7 h-7 p-1.5 rounded-full hover:bg-[#1a1a1a] cursor-pointer transition'
                        src={assets.plus_icon}
                        alt="Create Playlist"
                    />
                </div>

                {/* Scrollable Content */}
                <div className='flex-1 overflow-y-auto no-scrollbar px-2 pb-4'>

                    {/* Playlists */}
                    {playlists.length > 0 && (
                        <div className='flex flex-col mb-2'>
                            {playlists.map((playlist) => (
                                <div
                                    key={playlist.id}
                                    onClick={() => navigate(`/playlist/${playlist.id}`)}
                                    className='flex items-center justify-between p-2 rounded-md cursor-pointer hover:bg-[#1a1a1a] group'
                                >
                                    <div className='flex items-center gap-3 overflow-hidden'>

                                        {playlist.image ? (
                                            <img
                                                src={playlist.image}
                                                alt=""
                                                className='w-12 h-12 rounded object-cover flex-shrink-0'
                                            />
                                        ) : (
                                            <div className='w-12 h-12 rounded bg-[#282828] flex items-center justify-center flex-shrink-0'>
                                                <img
                                                    className='w-5'
                                                    src={assets.stack_icon}
                                                    alt=""
                                                />
                                            </div>
                                        )}

                                        <div className='overflow-hidden'>
                                            <p className='font-medium truncate'>
                                                {playlist.name}
                                            </p>

                                            <p className='text-xs text-zinc-400'>
                                                Playlist • {playlist.songs.length} songs
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removePlaylist(playlist.id);
                                        }}
                                        className='opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 px-2 py-1 rounded'
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Create Playlist Card */}
                    {playlists.length === 0 && (
                        <div className='p-4 bg-[#1f1f1f] m-2 rounded-xl'>
                            <h1 className='font-semibold text-white'>
                                Create your first playlist
                            </h1>

                            <p className='text-sm text-zinc-300 mt-2'>
                                It's easy, we'll help you
                            </p>

                            <button
                                onClick={createPlaylist}
                                className='px-4 py-2 bg-white text-black rounded-full mt-4 font-bold hover:scale-105 transition'
                            >
                                Create playlist
                            </button>
                        </div>
                    )}

                    {/* Podcast Card */}
                    <div className='p-4 bg-[#1f1f1f] m-2 rounded-xl'>
                        <h1 className='font-semibold text-white'>
                            Let's find some podcasts to follow
                        </h1>

                        <p className='text-sm text-zinc-300 mt-2'>
                            We'll keep you updated on new episodes
                        </p>

                        <button
                            onClick={() => setShowPodcasts(!showPodcasts)}
                            className='px-4 py-2 bg-white text-black rounded-full mt-4 font-bold hover:scale-105 transition'
                        >
                            {showPodcasts ? 'Hide podcasts' : 'Browse podcasts'}
                        </button>
                    </div>

                    {/* Podcast List */}
                    {showPodcasts && (
                        <div className='m-2 bg-[#1f1f1f] rounded-xl p-3'>
                            <div className='flex justify-between items-center mb-3'>
                                <h2 className='font-bold text-white'>
                                    Popular Podcasts
                                </h2>

                                <button
                                    onClick={() => setShowPodcasts(false)}
                                    className='text-zinc-400 hover:text-white'
                                >
                                    ✕
                                </button>
                            </div>

                            <div className='flex flex-col gap-1'>
                                {popluarpodcasts.map((podcast) => (
                                    <div
                                        key={podcast.id}
                                        className='flex items-center gap-3 p-2 rounded-lg hover:bg-[#2a2a2a] cursor-pointer transition'
                                    >
                                        <img
                                            src={podcast.image}
                                            alt={podcast.name}
                                            className='w-12 h-12 rounded-md object-cover flex-shrink-0'
                                        />

                                        <div className='overflow-hidden'>
                                            <p className='text-sm font-medium text-white truncate'>
                                                {podcast.name}
                                            </p>

                                            <p className='text-xs text-zinc-400 truncate'>
                                                {podcast.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Footer */}
                    <div className='px-4 mt-8 flex flex-col gap-4 text-[11px] text-zinc-400'>
                        <div className='flex flex-wrap gap-x-3 gap-y-2'>
                            <span className='hover:underline cursor-pointer'>
                                Legal
                            </span>

                            <span className='hover:underline cursor-pointer'>
                                Safety & Privacy Center
                            </span>

                            <span className='hover:underline cursor-pointer'>
                                Privacy Policy
                            </span>

                            <span className='hover:underline cursor-pointer'>
                                Cookies
                            </span>

                            <span className='hover:underline cursor-pointer'>
                                About Ads
                            </span>

                            <span className='hover:underline cursor-pointer'>
                                Accessibility
                            </span>
                        </div>

                        <button className='w-fit mt-4 px-3 py-1.5 border border-zinc-600 rounded-full text-white text-xs hover:border-white transition'>
                            🌐 English
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Sidebar;
