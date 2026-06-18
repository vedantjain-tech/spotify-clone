import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { Playercontext } from '../context/PlayerContext';

const Player = () => {
    const {
        track,
        playstatus,
        play,
        pause,
        time,
        seekbg,
        seekBar,
        handleSeekMouseDown,
        previous,
        next,
        isShuffle,
        toggleShuffle,
        repeatMode,
        toggleRepeat,
        volume,
        handleVolumeChange
    } = useContext(Playercontext);

    if (!track) return null;

    return (
        <div className="h-[10%] bg-black fixed bottom-0 left-0 right-0 flex justify-between items-center text-white px-4 z-50 select-none border-t border-zinc-900/40">

            {/* Left Section: Track Info */}
            <div className="hidden sm:flex items-center gap-4 min-w-[180px] max-w-[30%]">
                <img
                    className="w-14 h-14 rounded object-cover shadow-md"
                    src={track.image}
                    alt={track.name}
                />
                <div className="overflow-hidden">
                    <p className="text-sm font-semibold truncate">
                        {track.name}
                    </p>
                    <p className="text-xs text-zinc-400 truncate">
                        {track.desc || "Unknown Artist"}
                    </p>
                </div>
            </div>

            {/* Center Section: Controls & Progress Bar */}
            <div className="flex flex-col items-center gap-2 flex-1 max-w-[45rem] px-4">

                {/* Control Buttons */}
                <div className="flex items-center gap-6">

                    {/* Shuffle */}
                    <div className="relative hidden sm:flex flex-col items-center">
                        <img
                            onClick={toggleShuffle}
                            src={assets.shuffle_icon}
                            alt="Shuffle"
                            className={`w-4 cursor-pointer transition-all duration-200 active:scale-90 ${isShuffle
                                    ? "opacity-100 drop-shadow-[0_0_4px_#1DB954]"
                                    : "opacity-70 hover:opacity-100"
                                }`}
                        />
                        {isShuffle && (
                            <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#1DB954]" />
                        )}
                    </div>

                    {/* Previous */}
                    <img
                        onClick={previous}
                        src={assets.prev_icon}
                        alt="Previous"
                        className="w-4 cursor-pointer opacity-70 hover:opacity-100 active:scale-90 transition"
                    />

                    {/* Play / Pause Toggle */}
                    {playstatus ? (
                        <div
                            onClick={pause}
                            className="w-8 h-8 bg-white rounded-full flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition"
                        >
                            <img

                                src={assets.pause_icon}
                                alt="Pause"
                                className="w-3 invert"
                            />
                        </div>
                    ) : (
                        <div
                            onClick={play}
                            className="w-8 h-8 bg-white rounded-full flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition"
                        >
                            <img
                                src={assets.play_icon}
                                alt="Play"
                                className="w-3 invert"
                            />
                        </div>
                    )}

                    {/* Next */}
                    <img
                        onClick={next}
                        src={assets.next_icon}
                        alt="Next"
                        className="w-4 cursor-pointer opacity-70 hover:opacity-100 active:scale-90 transition"
                    />

                    {/* Repeat */}
                    <div className="relative hidden sm:flex flex-col items-center">
                        <img
                            onClick={toggleRepeat}
                            src={assets.loop_icon}
                            alt="Repeat"
                            className={`w-4 cursor-pointer transition-all duration-200 active:scale-90 ${repeatMode !== "off"
                                    ? "opacity-100 drop-shadow-[0_0_4px_#1DB954]"
                                    : "opacity-70 hover:opacity-100"
                                }`}
                        />

                        {repeatMode === "all" && (
                            <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#1DB954]" />
                        )}

                        {repeatMode === "one" && (
                            <>
                                <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#1DB954]" />

                                <span className="absolute -top-2 -right-2 text-[9px] font-bold text-[#1DB954]">
                                    1
                                </span>
                            </>
                        )}
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="flex items-center gap-3 w-full text-xs text-zinc-400">

                    <p className="min-w-[35px] text-right">
                        {time?.currentTime?.minute || 0}:
                        {(time?.currentTime?.second || 0)
                            .toString()
                            .padStart(2, '0')}
                    </p>

                    <div
                        ref={seekbg}
                        onMouseDown={handleSeekMouseDown}
                        className="flex-1 h-3 flex items-center cursor-pointer group"
                    >
                        <div className="w-full h-1.5 bg-[#4d4d4d] rounded-full relative">
                            <div
                                ref={seekBar}
                                className="absolute top-0 left-0 h-full bg-white group-hover:bg-[#1DB954] rounded-full"
                            >
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </div>
                    </div>

                    <p className="min-w-[35px] text-left">
                        {time?.totalTime?.minute || 0}:
                        {(time?.totalTime?.second || 0)
                            .toString()
                            .padStart(2, '0')}
                    </p>

                </div>
            </div>

            {/* Right Section */}
            <div className="hidden md:flex items-center gap-3 text-zinc-400 min-w-[220px] justify-end">

                <img
                    className="w-4 opacity-70 hover:opacity-100 cursor-pointer"
                    src={assets.plays_icon}
                    alt=""
                />

                <img
                    className="w-4 opacity-70 hover:opacity-100 cursor-pointer"
                    src={assets.mic_icon}
                    alt=""
                />

                <img
                    className="w-4 opacity-70 hover:opacity-100 cursor-pointer"
                    src={assets.queue_icon}
                    alt=""
                />

                <img
                    className="w-4 opacity-70 hover:opacity-100 cursor-pointer"
                    src={assets.speaker_icon}
                    alt=""
                />

                <img
                    className="w-4 opacity-70"
                    src={assets.volume_icon}
                    alt="Volume"
                />

                <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="spotify-volume"
                    style={{
                        background: `linear-gradient(
                            to right,
                            #1DB954 0%,
                            #1DB954 ${volume}%,
                            #535353 ${volume}%,
                            #535353 100%
                        )`
                    }}
                />

                <img
                    className="w-4 opacity-70 hover:opacity-100 cursor-pointer"
                    src={assets.mini_player_icon}
                    alt=""
                />

                <img
                    className="w-4 opacity-70 hover:opacity-100 cursor-pointer"
                    src={assets.zoom_icon}
                    alt=""
                />

            </div> 
        </div>
    );
};

export default Player;