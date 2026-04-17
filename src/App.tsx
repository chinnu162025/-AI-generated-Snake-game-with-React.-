import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#0ff] flex flex-col xl:flex-row items-center justify-center p-4 xl:p-12 gap-8 xl:gap-24 relative overflow-hidden crt scanlines font-mono">
      {/* Static noise overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-screen" 
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")', filter: 'contrast(150%)' }} />

      <div className="z-10 w-full max-w-sm shrink-0">
        <MusicPlayer />
      </div>
      
      <div className="z-10 shrink-0">
        <SnakeGame />
      </div>
    </div>
  );
}
