import React, { useState, useRef } from 'react';
import {
    albumsData,
    songsData,
    popluarpodcasts,
    biggest,
    popluarArtists
} from '../assets/assets';

/* =========================
   Vertical Drag Scroll Hook
========================= */
const useVerticalDragScroll = () => {
    const ref = useRef(null);

    const handleMouseDown = (e) => {
        // Ignore clicks on clickable items
        if (
            e.target.closest('.cursor-pointer') ||
            e.target.closest('a') ||
            e.target.closest('button') ||
            e.target.closest('input')
        ) {
            return;
        }

        const element = ref.current;

        if (!element) return;

        element.isDown = true;
        element.startY = e.pageY - element.offsetTop;
        element.scrollTopStart = element.scrollTop;

        element.classList.add('cursor-grabbing');
        element.classList.remove('cursor-grab');
    };

    const stopDragging = () => {
        const element = ref.current;

        if (!element) return;

        element.isDown = false;

        element.classList.remove('cursor-grabbing');
        element.classList.add('cursor-grab');
    };

    const handleMouseMove = (e) => {
        const element = ref.current;

        if (!element || !element.isDown) return;

        e.preventDefault();

        const y = e.pageY - element.offsetTop;
        const walk = (y - element.startY) * 1.5;

        element.scrollTop = element.scrollTopStart - walk;
    };

    return {
        ref,
        onMouseDown: handleMouseDown,
        onMouseLeave: stopDragging,
        onMouseUp: stopDragging,
        onMouseMove: handleMouseMove,
        className:
            'h-screen overflow-y-auto overflow-x-hidden no-scrollbar cursor-grab select-none px-6 pb-12 text-white'
    };
};

const Search = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const dragScroll = useVerticalDragScroll();

    /* =========================
       Filtered Data
    ========================= */

    const filteredAlbums = albumsData.filter((album) =>
        album.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredSongs = songsData.filter((song) =>
        song.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredPodcasts = popluarpodcasts.filter((podcast) =>
        podcast.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredBiggest = biggest.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredPopularArtists = popluarArtists.filter((artist) =>
        artist.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div
            ref={dragScroll.ref}
            onMouseDown={dragScroll.onMouseDown}
            onMouseLeave={dragScroll.onMouseLeave}
            onMouseUp={dragScroll.onMouseUp}
            onMouseMove={dragScroll.onMouseMove}
            className={dragScroll.className}
        >
            {/* Heading */}
            <h1 className="text-3xl font-bold mb-6">
                Search
            </h1>

            {/* Search Input */}
            <input
                type="text"
                placeholder="What do you want to listen to?"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 rounded-full bg-[#242424] text-white outline-none mb-8"
            />

            {/* Albums */}
            <section className="mb-10">
                <h2 className="text-2xl font-bold mb-5">
                    Albums
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {filteredAlbums.map((album) => (
                        <div
                            key={album.id}
                            className="bg-[#181818] p-3 rounded-lg hover:bg-[#282828] cursor-pointer transition"
                        >
                            <img
                                src={album.image}
                                alt={album.name}
                                className="rounded-md mb-3 w-full"
                            />

                            <h3 className="font-semibold truncate">
                                {album.name}
                            </h3>

                            <p className="text-sm text-zinc-400 truncate">
                                {album.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Songs */}
            <section className="mb-10">
                <h2 className="text-2xl font-bold mb-5">
                    Songs
                </h2>

                <div className="space-y-3">
                    {filteredSongs.map((song) => (
                        <div
                            key={song.id}
                            className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#282828] cursor-pointer transition"
                        >
                            <img
                                src={song.image}
                                alt={song.name}
                                className="w-14 h-14 rounded"
                            />

                            <div>
                                <p className="font-medium">
                                    {song.name}
                                </p>

                                <p className="text-sm text-zinc-400">
                                    {song.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Today's Biggest Hits */}
            <section className="mb-10">
                <h2 className="text-2xl font-bold mb-5">
                    Today's Biggest Hits
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {filteredBiggest.map((item) => (
                        <div
                            key={item.id}
                            className="bg-[#181818] p-3 rounded-lg hover:bg-[#282828] cursor-pointer transition"
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 object-cover mx-auto mb-4 shadow-lg rounded-md"
                            />

                            <h3 className="font-semibold truncate">
                                {item.name}
                            </h3>

                            <p className="text-sm text-zinc-400 truncate">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Podcasts */}
            <section className="mb-10">
                <h2 className="text-2xl font-bold mb-5">
                    Podcasts
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredPodcasts.map((podcast) => (
                        <div
                            key={podcast.id}
                            className="bg-[#181818] p-3 rounded-lg hover:bg-[#282828] cursor-pointer transition"
                        >
                            <img
                                src={podcast.image}
                                alt={podcast.name}
                                className="w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full object-cover mx-auto mb-4 shadow-lg"
                            />

                            <h3 className="font-semibold truncate">
                                {podcast.name}
                            </h3>

                            <p className="text-sm text-zinc-400 truncate">
                                {podcast.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Popular Artists */}
            <section className="mb-10">
                <h2 className="text-2xl font-bold mb-5">
                    Popular Artists
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredPopularArtists.map((artist) => (
                        <div
                            key={artist.id}
                            className="bg-[#181818] p-3 rounded-lg hover:bg-[#282828] cursor-pointer transition"
                        >
                            <img
                                src={artist.image}
                                alt={artist.name}
                                className="w-28 h-28 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-full object-cover mx-auto mb-4 shadow-lg"
                            />

                            <h3 className="font-semibold truncate">
                                {artist.name}
                            </h3>

                            <p className="text-sm text-zinc-400 truncate">
                                {artist.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Search;