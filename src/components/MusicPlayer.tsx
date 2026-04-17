import React, { useState, useEffect } from 'react';
import { useMusicPlayer } from '../hooks/useMusicPlayer';
import { formatTime } from '../utils/formatTime';

export function MusicPlayer() {
  const { currentTrack, isPlaying, progress, duration, volume, togglePlay, skipNext, skipBack, seekTrack, setVolume } = useMusicPlayer();
  const [glitchTitle, setGlitchTitle] = useState(currentTrack.title);

  useEffect(() => {
    setGlitchTitle(currentTrack.title);
    if (!isPlaying) return;
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        const chars = '!<>-_\\/[]{}—=+*^?#________';
        let newTitle = currentTrack.title.split('');
        newTitle[Math.floor(Math.random() * newTitle.length)] = chars[Math.floor(Math.random() * chars.length)];
        setGlitchTitle(newTitle.join(''));
        setTimeout(() => setGlitchTitle(currentTrack.title), 100);
      }
    }, 200);
    return () => clearInterval(interval);
  }, [currentTrack.title, isPlaying]);

  return (
    <div className="w-full max-w-sm bg-black p-6 border-4 border-[#f0f] relative overflow-hidden font-mono text-[#0ff] group" style={{boxShadow: '8px 8px 0px #0ff'}}>
      <div className="absolute top-0 right-0 px-2 py-1 bg-[#f0f] text-black text-[10px] font-pixel uppercase">Audio.SYS // {isPlaying ? 'ACTV' : 'IDLE'}</div>
      
      <div className="mb-4 pt-4">
        <div className="h-32 w-full border-2 border-[#0ff] flex items-stretch justify-between mb-4 relative overflow-hidden bg-black p-2 gap-1 mix-blend-screen bg-cover bg-center" style={{ backgroundImage: `url(${currentTrack.cover})` }}>
          {/* Brutalist visualizer */}
          {[...Array(16)].map((_, i) => (
            <div key={i} className="bg-[#f0f] flex-1 z-10 opacity-80" style={{ height: isPlaying ? `${Math.random() * 80 + 20}%` : '5%', transition: 'height 0.1s', alignSelf: 'flex-end', mixBlendMode: 'screen' }}></div>
          ))}
          <div className="absolute inset-0 bg-black/60 pointer-events-none" />
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold font-pixel text-[#f0f] mb-3 truncate glitch-text uppercase" data-text={glitchTitle}>{glitchTitle}</h2>
        <p className="text-xs tracking-[0.2em]">PID: {currentTrack.artist}</p>
      </div>

      <div className="mb-6 border-y-2 border-dotted border-[#0ff] py-4 relative">
        <input 
          type="range" 
          min="0" 
          max={duration || 100} 
          value={progress}
          onChange={(e) => seekTrack(Number(e.target.value))}
          className="w-full h-4 bg-transparent appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-[#0ff] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#f0f] cursor-crosshair relative z-10"
        />
        {/* Track line behind */}
        <div className="absolute top-[28px] left-0 right-0 h-[2px] bg-[#f0f] pointer-events-none opacity-50" />
        
        <div className="flex justify-between mt-3 text-[10px] font-pixel">
          <span>{formatTime(progress)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <button onClick={skipBack} className="w-12 h-10 border-2 border-[#0ff] hover:bg-[#0ff] hover:text-black font-pixel text-xs active:bg-[#f0f] transition-none">{"<<"}</button>
        <button onClick={togglePlay} className="px-6 py-3 border-2 border-[#f0f] text-[#f0f] hover:bg-[#f0f] hover:text-black font-pixel text-sm shadow-[4px_4px_0_#0ff] active:shadow-none active:translate-y-1 active:translate-x-1 transition-none uppercase">
          {isPlaying ? 'PAUSE' : 'EXEC'}
        </button>
        <button onClick={skipNext} className="w-12 h-10 border-2 border-[#0ff] hover:bg-[#0ff] hover:text-black font-pixel text-xs active:bg-[#f0f] transition-none">{">>"}</button>
      </div>

      <div className="flex items-center gap-2 text-xs">
        <span className="font-pixel text-[8px]">VOL</span>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="flex-1 h-3 bg-black border border-[#0ff] appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-[#f0f] cursor-crosshair"
        />
        <span className="w-8 text-right font-pixel text-[8px]">{Math.round(volume * 100)}%</span>
      </div>
    </div>
  );
}
