import React, { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import DisplayHome from './DisplayHome'
import DIsplayAlbum from './DIsplayAlbum'
import DisplayPlaylist from './DisplayPlaylist' // 💡 Fixed: Added missing import
import { albumsData } from '../assets/assets'
import Search from './Search';

const Display = () => {
    const displayRef = useRef();
    const location = useLocation(); // 💡 Fixed typo: loaction -> location

    // Check path type reliably using split arrays rather than end-character slicing
    const isAlbum = location.pathname.includes("album");
    const isPlaylist = location.pathname.includes("playlist");

    useEffect(() => {
        if (isAlbum) {
            const albumId = location.pathname.split('/').pop();
            const album = albumsData[Number(albumId)];

            const bgColor = album ? album.bgColor : "#121212";
            displayRef.current.style.background = `linear-gradient(${bgColor}, #121212)`;
        } else if (isPlaylist) {
            displayRef.current.style.background = `linear-gradient(#2e2e2e, #121212)`;
        } else {
            displayRef.current.style.background = `#121212`;
        }
    }, [location.pathname, isAlbum, isPlaylist]);

    return (
        <div ref={displayRef} className='w-full m-2 px-6 pt-4 rounded text-white overflow-auto lg:w-[75%] lg:ml-0 transition-all duration-300'>
            <Routes>
                <Route path="/" element={<DisplayHome />} />
                <Route path="/album/:id" element={<DIsplayAlbum />} />
                <Route path="/playlist/:id" element={<DisplayPlaylist />} />
                <Route path="/search" element={<Search />} />
            </Routes>
        </div> 
    )
} 

export default Display;