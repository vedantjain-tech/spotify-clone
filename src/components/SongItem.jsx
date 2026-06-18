import React, { useState, useEffect, useRef } from 'react';
import PlaylistDropdown from './PlaylistDropdown';

const SongItem = ({ name, image, desc, id, isArtist }) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);

    // Context item wrapper object for passing structural data safely
    const currentSongObject = { id, name, image, desc };

    // Close options box instantly if clicking anywhere else outside of it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        /* 💡 Dynamic alignment: center text for circular artist cards, left-align for regular songs/podcasts */
        <div className={`min-w-[160px] max-w-[180px] p-3 rounded-md cursor-pointer hover:bg-[#ffffff1a] transition-all relative group flex flex-col ${isArtist ? 'items-center text-center' : 'items-start text-left'}`}>
            
            {/* Image & Hover Action Overlay */}
            <div className="relative w-full">
                {/* 💡 FIXED: Dynamically applies 'rounded-full' for circles if isArtist is true, otherwise standard square 'rounded-md' */}
                <img 
                    className={`w-full object-cover aspect-square shadow-lg ${isArtist ? 'rounded-full' : 'rounded-md'}`} 
                    src={image} 
                    alt={name} 
                />
                
                {/* Clean inline control node absolute anchor placement overlay - Only show for songs (not artists/podcasts) */}
                {!isArtist && (
                    <div 
                        ref={dropdownRef}
                        className="absolute bottom-2 right-2  transition-all duration-200 z-40 transform translate-y-1 group-hover:translate-y-0"
                    >
                        <button 
                            onClick={(e) => {
                                e.stopPropagation(); // Keeps parent card framework from playing song instantly
                                setShowDropdown(!showDropdown);
                            }}
                            className="w-10 h-10 bg-[#1db954] hover:bg-[#1ed760] text-black rounded-full flex items-center justify-center font-bold text-xl shadow-xl transform hover:scale-105 active:scale-95 transition"
                        >
                            +
                        </button>
                        
                        {showDropdown && (
                            <PlaylistDropdown 
                                song={currentSongObject} 
                                onClose={() => setShowDropdown(false)} 
                            />
                        )}
                    </div>
                )}
            </div>

            {/* Title & Description metadata text blocks */}
            <p className='font-bold mt-3 text-sm text-white truncate w-full'>{name}</p>
            <p className='text-zinc-400 text-xs truncate mt-1 w-full font-medium'>{desc}</p>
        </div>
    );
};

export default SongItem;