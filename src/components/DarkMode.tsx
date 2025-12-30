import React, { useState, useEffect, useRef } from 'react';
import StartupScreen from './StartupScreen';
import ResumeScreen from './ResumeScreen';
import AboutTerminal from './AboutTerminal';
import ContactScreen from './ContactScreen';
import HolographicProjectSphere from './HolographicProjectSphere';
import SciFiProjectDetail from './SciFiProjectDetail';
import { Sun, Play, SkipForward } from 'lucide-react';

interface DarkModeProps {
  onToggle: () => void;
}

// --- PROJECT DATA ---
const PROJECTS = [
  { 
    id: "01", 
    title: "EXPO_WIKI", 
    type: "WEB_APP", 
    role: "Full-Stack Engineer",
    tech: ["PHP", "MySQL", "HTML5"],
    desc: "A centralized command hub for event management. Allows real-time scheduling and secure data access for expo attendees.",
    points: ["Role-Based Access Control implemented.", "Real-time chat subsystem.", "Optimized SQL queries for large datasets."],
    image: "/projects/expo-wiki.png",
    github: "https://github.com/DaranishT"
  }, 
  { 
    id: "02", 
    title: "AI_RL_ENV", 
    type: "AI_RESEARCH", 
    role: "ML Researcher",
    tech: ["Python", "Three.js", "Stable-Baselines3"],
    desc: "Experimental interface bridging 3D visual simulation with Python-based Reinforcement Learning agents.",
    points: ["Gym-compatible API wrapper.", "Real-time visual feedback loop.", "Custom reward function logic."],
    image: "/projects/ai-rl.png",
    github: "https://github.com/DaranishT"
  },
  { 
    id: "03", 
    title: "WEB_DUNGEON", 
    type: "GAME_DEV", 
    role: "Lead Developer",
    tech: ["Three.js", "Ammo.js", "WebGL"],
    desc: "Procedural generation engine capable of creating infinite, navigable dungeon structures in the browser.",
    points: ["Spanning Tree algorithm for pathfinding.", "Physics-based character controller.", "Dynamic lighting engine."],
    image: "/projects/web-game.png",
    github: "https://github.com/DaranishT"
  },
  { 
    id: "04", 
    title: "HORROR_PROTO", 
    type: "UNITY_3D", 
    role: "Game Designer",
    tech: ["Unity", "C#", "HLSL"],
    desc: "Atmospheric survival horror prototype utilizing advanced AI sensory systems for enemy behavior.",
    points: ["NavMesh AI pathfinding.", "Custom HLSL shaders for visual distortion.", "Cinematic timeline events."],
    image: "/projects/horror.png",
    github: "https://github.com/DaranishT"
  }
];

// --- HELPER: LASER CURSOR ---
const LaserCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      // Aggressive check for anything clickable
      const isClickable = 
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'button' ||
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.closest('.cursor-pointer') !== null ||
        target.classList.contains('cursor-pointer');

      setIsPointer(!!isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style>{`body, button, a, input { cursor: none !important; }`}</style>
      <div 
        className="fixed pointer-events-none z-[9999] transition-transform duration-75 ease-out mix-blend-screen"
        style={{ left: `${position.x}px`, top: `${position.y}px`, transform: 'translate(-50%, -50%)' }}
      >
        <div className={`rounded-full bg-terminal-green shadow-[0_0_15px_#00ff41] transition-all duration-300 ${isPointer ? 'w-1 h-1' : 'w-2 h-2'}`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-terminal-green/80 rounded-full transition-all duration-200 ${isPointer ? 'w-8 h-8 opacity-100 rotate-90' : 'w-0 h-0 opacity-0 rotate-0'}`}>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-terminal-green/50"></div>
            <div className="absolute left-1/2 top-0 h-full w-[1px] bg-terminal-green/50"></div>
        </div>
      </div>
    </>
  );
};

// --- HELPER: LOOPING BACKGROUND ---
const LoopingBackground = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const handleTimeUpdate = () => {
        if (videoRef.current && videoRef.current.currentTime >= 7) {
            videoRef.current.currentTime = 5; videoRef.current.play();
        }
    };
    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-black flex items-center justify-center">
            <video ref={videoRef} autoPlay muted playsInline onTimeUpdate={handleTimeUpdate} className="w-auto h-auto max-w-[85%] max-h-[85%] object-contain opacity-40 mix-blend-screen">
                <source src="/background.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/60 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>
    );
};

// --- HELPER: CRYPTIC LOGO ---
const CrypticLogo = ({ onClick }: { onClick: () => void }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [text, setText] = useState("D");
  const fullText = "DARANISH";
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isHovering) {
        let iteration = 0;
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            setText(prev => fullText.split("").map((letter, index) => {
                if (index < iteration) return fullText[index];
                return "!@#$%^&*{}:;<>?/"[Math.floor(Math.random() * 16)];
            }).join(""));
            if (iteration >= fullText.length && intervalRef.current) clearInterval(intervalRef.current);
            iteration += 1 / 3;
        }, 30);
    } else {
        setText("D");
        if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isHovering]);

  return (
    <div onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)} onClick={onClick} className={`relative h-8 flex items-center justify-center border border-white transition-all duration-300 cursor-pointer overflow-hidden group hover:bg-white hover:text-black hover:border-terminal-green ${isHovering ? 'w-32 rounded-sm' : 'w-8 rounded-full'}`}>
        <span className="font-bold tracking-widest text-xs font-mono whitespace-nowrap">{text}</span>
    </div>
  );
};

// --- HELPER: SCRAMBLE BUTTON ---
const ScrambleButton = ({ label, code, onClick, isActive }: { label: string, code: string, onClick?: () => void, isActive?: boolean }) => {
  const [text, setText] = useState(label);
  const intervalRef = useRef<any>(null);

  const scrambleTo = (target: string) => {
    let iteration = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setText(prev => target.split("").map((letter, index) => {
            if (index < iteration) return target[index];
            return "!@#$%^&*{}:;<>?/"[Math.floor(Math.random() * 16)];
        }).join(""));
      if (iteration >= target.length && intervalRef.current) clearInterval(intervalRef.current);
      iteration += 1 / 3; 
    }, 30);
  };

  return (
    <button onMouseEnter={() => scrambleTo(code)} onMouseLeave={() => scrambleTo(label)} onClick={onClick} className={`relative px-2 py-1 text-center text-xs font-bold tracking-[0.2em] transition-colors font-mono uppercase group ${isActive ? 'text-terminal-green' : 'text-gray-400 hover:text-terminal-green'}`}>
      {text}
      <span className={`absolute top-0 left-0 w-1 h-1 border-t border-l border-terminal-green transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}></span>
      <span className={`absolute bottom-0 right-0 w-1 h-1 border-b border-r border-terminal-green transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}></span>
    </button>
  );
};

const DarkMode: React.FC<DarkModeProps> = ({ onToggle }) => {
  const [phase, setPhase] = useState<'startup' | 'main' | 'intel' | 'about' | 'contact'>('startup');
  const [opacity, setOpacity] = useState(1);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  const handleStartupComplete = () => { setOpacity(0); setTimeout(() => { setPhase('main'); setOpacity(1); }, 800); };
  const handleSystemReset = () => { setOpacity(0); setTimeout(() => { setPhase('startup'); setOpacity(1); }, 500); };

  if (phase === 'startup') return <div className="transition-opacity duration-700 h-screen overflow-hidden" style={{ opacity }}><StartupScreen onComplete={handleStartupComplete} /></div>;
  
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white font-mono transition-opacity duration-1000 cursor-none">
      <LaserCursor />

      <div className="absolute inset-4 rounded-t-[3rem] border-x border-t border-white/20 border-b-0 flex flex-col z-50 bg-black overflow-hidden">
        
        {/* NAVBAR */}
        <nav className="h-20 w-full relative flex items-center shrink-0 bg-black z-50 border-b-0 px-8">
            <div className="absolute left-8"><CrypticLogo onClick={handleSystemReset} /></div>

            <div className="w-full flex justify-center items-center">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-8">
                        <ScrambleButton label="WORKS" code="//_PROJECTS" onClick={() => { setPhase('main'); setSelectedProject(null); }} isActive={phase === 'main' && !selectedProject} />
                        <div className="w-[1px] h-4 bg-white/20"></div>
                        <ScrambleButton label="INTEL" code="//_SYS_LOGS" onClick={() => { setPhase('intel'); setSelectedProject(null); }} isActive={phase === 'intel'} />
                    </div>
                    <div className="w-16"></div>
                    <div className="flex items-center gap-8">
                        <ScrambleButton label="ABOUT" code="//_BIO_DATA" onClick={() => { setPhase('about'); setSelectedProject(null); }} isActive={phase === 'about'} />
                        <div className="w-[1px] h-4 bg-white/20"></div>
                        <ScrambleButton label="CONTACT" code="//_MAIL_TO" onClick={() => { setPhase('contact'); setSelectedProject(null); }} isActive={phase === 'contact'} />
                    </div>
                </div>
            </div>

            <div className="absolute right-8">
                <button onClick={onToggle} className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-gray-500 hover:text-white transition-colors uppercase group">
                    <Sun className="w-4 h-4" />
                    <span className="hidden md:inline group-hover:text-white">Light_Mode</span>
                </button>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-[20px] pointer-events-none text-white/20 translate-y-full z-50">
                <svg width="100%" height="20" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0,0 L42,0 L44,10 L56,10 L58,0 L100,0" vectorEffect="non-scaling-stroke" stroke="currentColor" strokeWidth="1" fill="none" /></svg>
                <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-terminal-green rounded-full shadow-[0_0_8px_#00ff41]"></div>
            </div>
        </nav>

        {/* MAIN CONTENT */}
        <div className="flex-1 relative w-full overflow-hidden flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(20,20,20,1)_0%,rgba(0,0,0,1)_100%)]">
            <LoopingBackground />
            
            {phase === 'main' ? (
                // Use a high z-index container for the details view to sit above the sphere and grid
                // Pointer-events-auto ensures the content captures clicks
                selectedProject ? (
                    <div className="absolute inset-0 z-[100] bg-black pointer-events-auto">
                        <SciFiProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} />
                    </div>
                ) : (
                    <>
                        <HolographicProjectSphere 
                            projects={PROJECTS} 
                            onProjectClick={(p) => setSelectedProject(p)} 
                        />
                        <div className="absolute bottom-6 left-6 text-[10px] text-gray-700 tracking-widest font-mono">SECURE_CONN: <span className="text-terminal-green animate-pulse">ACTIVE</span></div>
                        <div className="absolute bottom-6 right-6 text-[10px] text-gray-700 tracking-widest font-mono">SYS_VER: 4.2.0</div>
                    </>
                )
            ) : phase === 'intel' ? (
                <ResumeScreen />
            ) : phase === 'about' ? (
                <AboutTerminal onExit={() => setPhase('main')} />
            ) : phase === 'contact' ? (
                <ContactScreen />
            ) : (
                <div className="text-gray-500 animate-pulse">AWAITING_DATA...</div>
            )}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/20"></div>
        </div>
      </div>
    </div>
  );
};

export default DarkMode;