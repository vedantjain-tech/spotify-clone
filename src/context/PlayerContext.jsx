import React, { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const Playercontext = createContext();

const PlayerContextProvider = (props) => {
    const audioRef = useRef();
    const seekbg = useRef();
    const seekBar = useRef();

    // Track active drag state to avoid tracking disruptions on minor slips
    const [isDraggingSeek, setIsDraggingSeek] = useState(false);

    // Track shuffle, repeat modes, and volume
    const [isShuffle, setIsShuffle] = useState(false);
    const [repeatMode, setRepeatMode] = useState("off"); // "off" | "all" | "one"
    const [shuffleQueue, setShuffleQueue] = useState([]);
    const [shuffleIndex, setShuffleIndex] = useState(0);
    const [volume, setVolume] = useState(100);

    const [track, setTrack] = useState(songsData[0]);
    const [playstatus, setPlaystatus] = useState(false);
    const [time, setTime] = useState({
        currentTime: { second: 0, minute: 0 },
        totalTime: { second: 0, minute: 0 }
    });

    // Initialize state by pulling from localStorage to survive page refreshes
    const [playlists, setPlaylists] = useState(() => {
        const savedPlaylists = localStorage.getItem("spotify_playlists");
        return savedPlaylists ? JSON.parse(savedPlaylists) : [];
    });

    // Automatically sync playlists array to storage whenever it updates
    useEffect(() => {
        localStorage.setItem("spotify_playlists", JSON.stringify(playlists));
    }, [playlists]);

    const handleVolumeChange = (e) => {
        const value = Number(e.target.value);
        setVolume(value);
        if (audioRef.current) {
            audioRef.current.volume = value / 100;
        }
    };

    const play = () => {
        if (audioRef.current) {
            audioRef.current.play();
            setPlaystatus(true);
        }
    };

    const pause = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            setPlaystatus(false);
        }
    };

    const generateShuffleQueue = () => {
        const indices = songsData.map((_, index) => index);
        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        return indices;
    };

    const toggleShuffle = () => {
        if (!isShuffle) {
            const currentTrackIndex = track.id;
            const queue = generateShuffleQueue().filter(
                index => index !== currentTrackIndex
            );
            queue.unshift(currentTrackIndex);
            setShuffleQueue(queue);
            setShuffleIndex(0);
        }
        setIsShuffle(prev => !prev);
    };

    const toggleRepeat = () => {
        setRepeatMode(prev => {
            if (prev === "off") return "all";
            if (prev === "all") return "one";
            return "off";
        });
    };

    const createPlaylist = () => {
        setPlaylists(prev => {
            const nextCount = prev.length + 1;
            const newPlaylist = {
                id: `playlist-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                name: `My Playlist #${nextCount}`,
                desc: "By You",
                image: null,
                songs: []
            };
            return [...prev, newPlaylist];
        });
    };

    const addSongToPlaylist = (playlistId, song) => {
        setPlaylists(prevPlaylists => {
            return prevPlaylists.map(playlist => {
                if (playlist.id === playlistId) {
                    const songExists = playlist.songs.some(s => s.id === song.id);
                    if (songExists) {
                        alert("Song already in this playlist!");
                        return playlist;
                    }
                    return {
                        ...playlist,
                        songs: [...playlist.songs, song]
                    };
                }
                return playlist;
            });
        });
    };

    const playWithId = async (id) => {
        if (isShuffle) {
            const queue = generateShuffleQueue().filter(index => index !== id);
            queue.unshift(id);
            setShuffleQueue(queue);
            setShuffleIndex(0);
        }
        setTrack(songsData[id]);
        setPlaystatus(true);
    };

    // Auto-trigger audio play whenever the track object shifts
    useEffect(() => {
        if (audioRef.current && playstatus) {
            audioRef.current.play().catch(() => {
                // Handle edge-case browser restrictions blocking auto-play gestures
                setPlaystatus(false);
            });
        }
    }, [track]);

    const previous = () => {
        if (audioRef.current && audioRef.current.currentTime > 3) {
            audioRef.current.currentTime = 0;
            return;
        }

        if (isShuffle) {
            let newIndex = shuffleIndex - 1;
            if (newIndex < 0) {
                newIndex = 0;
            }
            setShuffleIndex(newIndex);
            setTrack(songsData[shuffleQueue[newIndex]]);
        } else if (track.id > 0) {
            setTrack(songsData[track.id - 1]);
        } else {
            setTrack(songsData[songsData.length - 1]);
        }
        setPlaystatus(true);
    };

    const next = () => {
        if (isShuffle) {
            let newIndex = shuffleIndex + 1;
            let queue = shuffleQueue;

            if (newIndex >= queue.length) {
                queue = generateShuffleQueue().filter(index => index !== track.id);
                queue.unshift(track.id);
                setShuffleQueue(queue);
                newIndex = 0;
            }

            setShuffleIndex(newIndex);
            setTrack(songsData[queue[newIndex]]);
        } else if (track.id < songsData.length - 1) {
            setTrack(songsData[track.id + 1]);
        } else {
            setTrack(songsData[0]);
        }
        setPlaystatus(true);
    };

    const updateSeekPosition = (e) => {
        if (audioRef.current && audioRef.current.duration && seekbg.current) {
            const rect = seekbg.current.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const totalWidth = rect.width;

            let percentage = clickX / totalWidth;
            percentage = Math.max(0, Math.min(percentage, 1));

            const newTime = percentage * audioRef.current.duration;
            audioRef.current.currentTime = newTime;
        }
    };

    const handleSeekMouseDown = (e) => {
        setIsDraggingSeek(true);
        updateSeekPosition(e);
    };

    // Global drag watch orchestration
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isDraggingSeek) updateSeekPosition(e);
        };
        const handleMouseUp = () => {
            if (isDraggingSeek) setIsDraggingSeek(false);
        };

        if (isDraggingSeek) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDraggingSeek]);

    // Handle track time updates smoothly
    useEffect(() => {
        if (!audioRef.current) return;

        audioRef.current.ontimeupdate = () => {
            if (audioRef.current.duration) {
                seekBar.current.style.width = Math.floor((audioRef.current.currentTime / audioRef.current.duration) * 100) + "%";
                setTime({
                    currentTime: {
                        second: Math.floor(audioRef.current.currentTime % 60),
                        minute: Math.floor(audioRef.current.currentTime / 60)
                    },
                    totalTime: {
                        second: Math.floor(audioRef.current.duration % 60),
                        minute: Math.floor(audioRef.current.duration / 60)
                    }
                });
            }
        };
    }, [track]);

    // 🔥 FIXED: Dedicated listener isolation to execute real-time accurate repeat behaviors
    useEffect(() => {
        if (!audioRef.current) return;

        audioRef.current.onended = () => {
            if (repeatMode === "one") {
                audioRef.current.currentTime = 0;
                audioRef.current.play();
                return;
            }

            if (repeatMode === "all") {
                next();
                return;
            }

            // repeat mode is "off"
            if (isShuffle) {
                if (shuffleIndex < shuffleQueue.length - 1) {
                    next();
                } else {
                    setPlaystatus(false);
                }
            } else {
                if (track.id < songsData.length - 1) {
                    next();
                } else {
                    setPlaystatus(false);
                }
            }
        };
    }, [track, repeatMode, isShuffle, shuffleIndex, shuffleQueue]);

    const removePlaylist = (playlistId) => {
        if (window.confirm("Are you sure you want to delete this playlist?")) {
            setPlaylists(prev => prev.filter(playlist => playlist.id !== playlistId));
        }
    };

    const contextValue = {
        audioRef,
        seekBar,
        seekbg,
        track,
        setTrack,
        playstatus,
        setPlaystatus,
        time,
        setTime,
        play,
        pause,
        playWithId,
        previous,
        next,
        playlists,
        setPlaylists,
        createPlaylist,
        addSongToPlaylist,
        removePlaylist,
        handleSeekMouseDown,
        isShuffle,
        toggleShuffle,
     repeatMode,
        toggleRepeat,
        volume,
        handleVolumeChange
    };

    return ( 
        <Playercontext.Provider value={contextValue}>
            {props.children}
        </Playercontext.Provider>
    );
};

export default PlayerContextProvider;