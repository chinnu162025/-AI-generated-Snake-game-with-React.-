import React, { useRef, useEffect } from 'react';
import { useSnakeGame } from '../hooks/useSnakeGame';

export function SnakeGame() {
  const { snake, food, isGameOver, score, isPaused, resetGame, gridSize } = useSnakeGame();
  const gameContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gameContainerRef.current) {
      gameContainerRef.current.focus();
    }
  }, []);

  return (
    <div 
      ref={gameContainerRef}
      tabIndex={0}
      className="flex flex-col items-center justify-center p-6 bg-black border-4 border-[#0ff] relative overflow-hidden outline-none cursor-crosshair"
      style={{ boxShadow: '-8px 8px 0px #f0f' }}
    >
      <div className="flex items-center justify-between w-full mb-6 z-10 font-pixel uppercase tracking-tight">
        <div className="text-[#0ff] text-[12px] md:text-md glitch-text" data-text={`SEC:${score.toString().padStart(4, '0')}`}>
          SEC:{score.toString().padStart(4, '0')}
        </div>
        <div className="text-[#f0f] text-[10px] bg-[#0ff] text-black px-2 py-1 animate-pulse">
          PROC.SNAKE
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-[#f0f] z-10"
        style={{
          width: `${gridSize * 20}px`,
          height: `${gridSize * 20}px`,
          backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      >
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute border border-black ${isHead ? 'bg-[#0ff] z-20 shadow-[0_0_10px_#0ff]' : 'bg-[rgba(0,255,255,0.6)] z-10'}`}
              style={{
                left: `${segment.x * 20}px`,
                top: `${segment.y * 20}px`,
                width: '20px',
                height: '20px',
              }}
            />
          );
        })}

        <div
          className="absolute bg-[#f0f] animate-none z-10 box-border border border-black"
          style={{
            left: `${food.x * 20}px`,
            top: `${food.y * 20}px`,
            width: '20px',
            height: '20px',
            boxShadow: '0 0 15px #f0f'
          }}
        />

        {isGameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-30 uppercase backdrop-blur-md">
            <h2 className="text-2xl md:text-3xl mb-4 font-pixel text-[#f0f] glitch-text text-center" data-text="FATAL_ERR">FATAL_ERR</h2>
            <p className="text-[#0ff] mb-8 font-mono text-xl md:text-2xl tracking-[0.3em] text-center">ALLOC_FAIL:<br/>{score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-3 bg-black border-2 border-[#0ff] text-[#0ff] hover:bg-[#f0f] hover:text-black hover:border-[#f0f] font-pixel text-[10px] md:text-sm uppercase shadow-[4px_4px_0_#f0f] active:shadow-none active:translate-y-1 active:translate-x-1 transition-none"
            >
              $ REBOOT
            </button>
          </div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-30">
            <h2 className="text-xl md:text-2xl mb-4 font-pixel text-[#0ff] glitch-text" data-text="AWAITING...">AWAITING...</h2>
          </div>
        )}
      </div>

      <div className="mt-8 flex gap-2 md:gap-4 text-[8px] md:text-[10px] font-pixel text-[#f0f] uppercase tracking-widest z-10 w-full justify-between">
        <span>CTRL: ARROWS</span>
        <span className="text-[#0ff]">INT: SPACE</span>
      </div>
    </div>
  );
}
