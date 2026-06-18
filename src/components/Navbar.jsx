
import React from 'react';
import { assets } from "../assets/assets";
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();

    return (
        <div className='w-full flex justify-between items-center py-2 px-4 bg-black font-semibold select-none z-50'>

            {/* Left Side */}
            <div className='flex items-center gap-2 flex-1 max-w-[500px]'>

                {/* Spotify Home Button */}
                <div
                    onClick={() => navigate('/')}
                    className='w-10 h-10 bg-[#121212] rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition flex-shrink-0'
                >
                    <img
                        className='w-9'
                        src={assets.spotify_logo}
                        alt="Home"
                    />
                </div>

                {/* Search Bar */}
                <div className='flex-1 relative flex items-center group'>

                    <img
                        onClick={() => navigate('/search')}
                        className='w-5 absolute left-4 opacity-60 cursor-pointer'
                        src={assets.search_icon}
                        alt="Search"
                    />

                    <input
                        type="text"
                        readOnly
                        onClick={() => navigate('/search')}
                        placeholder="What do you want to play?"
                        className='w-full bg-[#1f1f1f] hover:bg-[#242424] focus:bg-[#242424] text-sm text-white placeholder-zinc-400 pl-12 pr-12 py-3 rounded-full outline-none transition-all font-normal border border-transparent focus:border-white cursor-pointer'
                    />

                    <div className='absolute right-4 border-l border-zinc-700 pl-3 cursor-pointer opacity-70 hover:opacity-100'>
                        <img
                            className='w-4'
                            src={assets.stack_icon}
                            alt="Browse"
                        />
                    </div>

                </div>

            </div>

            {/* Right Side */}
            <div className='flex items-center gap-6 text-[15px] font-bold text-zinc-300 pl-4'>

                <p className='hover:text-white transition cursor-pointer hidden lg:block'>
                    Premium
                </p>

                <p className='hover:text-white transition cursor-pointer hidden lg:block'>
                    Support
                </p>

                <p className='hover:text-white transition cursor-pointer hidden md:block'>
                    Download
                </p>

                <span className='h-4 w-[1px] bg-zinc-700 hidden md:block'></span>

                <div className='flex items-center gap-1.5 hover:text-white transition cursor-pointer text-sm font-bold'>
                    <span className='text-lg font-normal'>⤓</span>
                    <p>Install App</p>
                </div>

                <p className='hover:text-white text-zinc-400 font-bold transition text-sm cursor-pointer ml-2'>
                    Sign up
                </p>

                <button className='bg-white text-black text-[15px] font-bold px-7 py-2.5 rounded-full hover:scale-105 transition shadow-md whitespace-nowrap'>
                    Log in
                </button>

            </div>

        </div>
    );
};

export default Navbar;

