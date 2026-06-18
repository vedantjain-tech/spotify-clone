import React, { useRef } from 'react'
import { albumsData, popluarArtists, popluarpodcasts } from "../assets/assets";
import AlbumItem from './AlbumItem';
import { biggest } from "../assets/assets";
import SongItem from './SongItem';

// 1. Hook for Horizontal Grabbing & Dragging (Sliders/Shelves)
const useHorizontalDragScroll = () => {
    const ref = useRef(null);

    const handleMouseDown = (e) => {
        const element = ref.current;
        if (!element) return;
        element.isDown = true;
        element.classList.add('cursor-grabbing');
        element.classList.remove('cursor-grab');
        element.startX = e.pageX - element.offsetLeft;
        element.scrollLeftStart = element.scrollLeft;
    };

    const handleMouseLeave = () => {
        const element = ref.current;
        if (!element) return;
        element.isDown = false;
        element.classList.remove('cursor-grabbing');
        element.classList.add('cursor-grab');
    };

    const handleMouseUp = () => {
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
        const x = e.pageX - element.offsetLeft;
        const walk = (x - element.startX) * 1.5;
        element.scrollLeft = element.scrollLeftStart - walk;
    };

    return {
        ref,
        onMouseDown: handleMouseDown,
        onMouseLeave: handleMouseLeave,
        onMouseUp: handleMouseUp,
        onMouseMove: handleMouseMove,
        className: "flex overflow-x-auto select-none no-scrollbar cursor-grab gap-4 w-full pb-2 px-2"
    };
};

// 2. Hook for Vertical Grabbing & Dragging (Main Page Body Wrapper)
const useVerticalDragScroll = () => {
    const ref = useRef(null);

    const handleMouseDown = (e) => {
        if (e.target.closest('.cursor-pointer') || e.target.closest('a')) return;

        const element = ref.current;
        if (!element) return;
        element.isDown = true;
        element.classList.add('cursor-grabbing');
        element.classList.remove('cursor-grab');
        element.startY = e.pageY - element.offsetTop;
        element.scrollTopStart = element.scrollTop;
    };

    const handleMouseLeave = () => {
        const element = ref.current;
        if (!element) return;
        element.isDown = false;
        element.classList.remove('cursor-grabbing');
        element.classList.add('cursor-grab');
    };

    const handleMouseUp = () => {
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
        onMouseLeave: handleMouseLeave,
        onMouseUp: handleMouseUp,
        onMouseMove: handleMouseMove,
        className: "h-full w-full overflow-y-auto select-none no-scrollbar cursor-grab px-6 pb-12"
    };
};

const DisplayHome = () => {
    // Horizontal row hooks
    const chartRow = useHorizontalDragScroll();
    const hitRow = useHorizontalDragScroll();
    const artistRow = useHorizontalDragScroll();
    const podcastRow = useHorizontalDragScroll();

    // Vertical wrapper hook
    const mainVerticalWrapper = useVerticalDragScroll();

    return (
        <div {...mainVerticalWrapper}>
            
            {/* Featured Charts Row */}
            <div className='mb-6'>
                <h1 className='my-5 font-bold text-2xl text-white tracking-tight px-2'>Featured Charts</h1>
                <div {...chartRow}>
                    {albumsData.map((item, index) => (
                        <AlbumItem key={index} name={item.name} desc={item.desc} id={item.id} image={item.image} />
                    ))}
                </div>
            </div>

            {/* Today's biggest hits Row */}
            <div className='mb-6'>
                <div className='flex items-center justify-between my-5 px-2'>
                    <h1 className='font-bold text-2xl text-white tracking-tight'>Today's biggest hits</h1>
                    <p className='text-xs font-bold text-zinc-400 hover:underline cursor-pointer uppercase tracking-wider'>Show all</p>
                </div>
                <div {...hitRow}>
                    {biggest.map((item, index) => (
                        <SongItem 
                            key={index} 
                            name={item.name} 
                            desc={item.desc} 
                            id={item.id} 
                            image={item.image} 
                            isArtist={false} 
                        />
                    ))}
                </div>
            </div>

            {/* Popular Artists Row */}
            <div className='mb-6'>
                <div className='flex items-center justify-between my-5 px-2'>
                    <h1 className='font-bold text-2xl text-white tracking-tight'>Popular Artists</h1>
                    <p className='text-xs font-bold text-zinc-400 hover:underline cursor-pointer uppercase tracking-wider'>Show all</p>
                </div>
                <div {...artistRow}>
                    {popluarArtists.map((item, index) => (
                        <SongItem 
                            key={index} 
                            name={item.name} 
                            desc="Artist" 
                            id={item.id} 
                            image={item.image} 
                            isArtist={true} 
                        />
                    ))}
                </div>
            </div>

            {/* Popular Podcasts Row */}
            <div className='mb-6'>
                <div className='flex items-center justify-between my-5 px-2'>
                    <h1 className='font-bold text-2xl text-white tracking-tight'>Popular Podcasts</h1>
                    <p className='text-xs font-bold text-zinc-400 hover:underline cursor-pointer uppercase tracking-wider'>Show all</p>
                </div>
                <div {...podcastRow}>
                    {popluarpodcasts.map((item, index) => (
                        <SongItem 
                            key={index} 
                            name={item.name} 
                            desc={item.desc || "Show • Creator Info"} 
                            id={item.id} 
                            image={item.image} 
                            isArtist={false} 
                        />
                    ))}
                </div>
            </div>

            {/* 💡 ADDED: Detailed Spotify-style Application Footer */}
            <footer className='mt-20 pt-8 pb-16 px-2 border-t border-zinc-800/60 font-semibold text-sm text-zinc-400'>
                {/* Upper Links & Socials Grid Container */}
                <div className='flex flex-wrap justify-between gap-10 pb-10'>
                    
                    {/* Link Column Blocks */}
                    <div className='flex flex-wrap gap-x-16 gap-y-8'>
                        <div className='flex flex-col gap-2.5 min-w-[120px]'>
                            <p className='text-white font-bold tracking-wider mb-1 text-[15px]'>Company</p>
                            <a href="#" className='hover:text-white hover:underline transition font-medium'>About</a>
                            <a href="#" className='hover:text-white hover:underline transition font-medium'>Jobs</a>
                            <a href="#" className='hover:text-white hover:underline transition font-medium'>For the Record</a>
                        </div>
                        <div className='flex flex-col gap-2.5 min-w-[120px]'>
                            <p className='text-white font-bold tracking-wider mb-1 text-[15px]'>Communities</p>
                            <a href="#" className='hover:text-white hover:underline transition font-medium'>For Artists</a>
                            <a href="#" className='hover:text-white hover:underline transition font-medium'>Developers</a>
                            <a href="#" className='hover:text-white hover:underline transition font-medium'>Advertising</a>
                            <a href="#" className='hover:text-white hover:underline transition font-medium'>Investors</a>
                            <a href="#" className='hover:text-white hover:underline transition font-medium'>Vendors</a>
                        </div>
                        <div className='flex flex-col gap-2.5 min-w-[120px]'>
                            <p className='text-white font-bold tracking-wider mb-1 text-[15px]'>Useful links</p>
                            <a href="#" className='hover:text-white hover:underline transition font-medium'>Support</a>
                            <a href="#" className='hover:text-white hover:underline transition font-medium'>Free Mobile App</a>
                        </div>
                    </div>

                    {/* Right Side: Circular Social Media Icons */}
                    <div className='flex gap-4 items-start pt-1'>
                        <a href="#" className='w-10 h-10 bg-[#292929] hover:bg-[#727272] text-white rounded-full flex items-center justify-center transition shadow-md text-base'>
                            <span className='pb-0.5'>𝕏</span>
                        </a>
                        <a href="#" className='w-10 h-10 bg-[#292929] hover:bg-[#727272] text-white rounded-full flex items-center justify-center transition shadow-md text-lg font-serif italic font-bold'>
                            <span>f</span>
                        </a>
                        <a href="#" className='w-10 h-10 bg-[#292929] hover:bg-[#727272] text-white rounded-full flex items-center justify-center transition shadow-md text-lg'>
                            <span>📷</span>
                        </a>
                    </div>
                </div>

                {/* Subtle Divider Rule Line */}
                <hr className='border-zinc-800/80 my-4' />

                {/* Bottom Metadata & Legal Terms Container */}
                <div className='flex flex-wrap justify-between items-center gap-4 pt-4 text-xs text-zinc-400 font-normal'>
                    <div className='flex flex-wrap gap-x-6 gap-y-2'>
                        <a href="#" className='hover:text-white transition'>Legal</a>
                        <a href="#" className='hover:text-white transition'>Safety & Privacy Center</a>
                        <a href="#" className='hover:text-white transition'>Privacy Policy</a>
                        <a href="#" className='hover:text-white transition'>Cookies</a>
                        <a href="#" className='hover:text-white transition'>About Ads</a>
                        <a href="#" className='hover:text-white transition'>Accessibility</a>
                    </div>
                    <p className='text-zinc-500 font-medium'>© 2026 Spotify AB</p>
                </div>
            </footer>

        </div>
    )
}

export default DisplayHome;