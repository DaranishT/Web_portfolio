import React, { useEffect, useState } from 'react';

const StartupScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    // 1. Percentage Counter Logic
    const interval = setInterval(() => {
      setPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Brief pause at 100% before finishing
          return 100;
        }
        // Randomize speed to look like real loading
        const jump = Math.floor(Math.random() * 3) + 1;
        return Math.min(prev + jump, 100);
      });
    }, 30); // Speed of the count

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative flex flex-col items-center justify-center font-mono cursor-wait z-50">
      
      {/* --- BORDER SCANLINES --- */}
      {/* Top Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-500 to-transparent animate-[slideRight_1s_linear_infinite]" />
      {/* Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-500 to-transparent animate-[slideLeft_1s_linear_infinite]" />
      
      {/* Green Grid Background (Low Opacity) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
            backgroundImage: 'linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 65, 0.1) 1px, transparent 1px)',
            backgroundSize: '20px 20px'
        }}
      />

      {/* --- CONTENT --- */}
      <div className="z-10 text-center w-full max-w-md p-4">
        
        {/* The Number */}
        <div className="text-8xl font-black text-green-500 mb-4 tracking-tighter tabular-nums drop-shadow-[0_0_15px_rgba(0,255,65,0.8)]">
          {percent}%
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-green-900/30 border border-green-800 rounded-sm mb-4 overflow-hidden">
          <div 
            className="h-full bg-green-500 shadow-[0_0_10px_rgba(0,255,65,0.8)] transition-all duration-75 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        <h1 className="text-xl font-bold text-green-400 tracking-[0.3em] animate-pulse uppercase">
            System Initialization
        </h1>
        
        {/* Scrolling Log Text - FIXED > CHARACTERS */}
        <div className="mt-8 text-left text-xs text-green-700 font-mono h-24 overflow-hidden flex flex-col-reverse opacity-80 border-t border-green-900/50 pt-2">
            {percent > 90 && <p>&gt; OPTIMIZING VRAM... OK</p>}
            {percent > 70 && <p>&gt; LOADING GRID ASSETS... OK</p>}
            {percent > 50 && <p>&gt; DECRYPTING SECURE KEYS... DONE</p>}
            {percent > 30 && <p>&gt; ESTABLISHING HANDSHAKE...</p>}
            {percent > 10 && <p>&gt; BIOS CHECK... PASSED</p>}
            <p>&gt; BOOT SEQUENCE STARTED</p>
        </div>
      </div>

      {/* CSS Animations for the borders */}
      <style>{`
        @keyframes slideRight {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
        }
        @keyframes slideLeft {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
};

export default StartupScreen;