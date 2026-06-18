import React, { useContext } from 'react'
import Sidebar from './components/Sidebar'
import Player from './components/Player'
import Display from './components/Display'
import Navbar from './components/Navbar' // 💡 Added: Global full-width Navbar import
import { Playercontext } from "./context/PlayerContext";

const App = () => {

  const { audioRef, track } = useContext(Playercontext)

  return (
    <div className='h-screen bg-black flex flex-col p-2 overflow-hidden text-white'>
      
      {/* 1. Full Width Top Header Row Element */}
      <Navbar />

      {/* 2. Lower Split Section: Height fills remaining window space exactly */}
      <div className='flex-1 flex gap-2 overflow-hidden w-full mt-1'>
        <Sidebar />
        <Display />
      </div>

      {/* 3. Bottom Permanent Audio Controls Playback Overlay Panel */}
      <Player />
      
      {/* Native HTML5 Audio Node Stream Core Controller Context Linkage */}
  <audio 
    ref={audioRef} 
    src={track ? track.file : ""} 
    preload="auto"
></audio>
    </div>
  )
}

export default App;