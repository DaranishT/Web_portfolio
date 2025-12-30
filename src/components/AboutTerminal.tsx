import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X } from 'lucide-react';

const AboutTerminal = ({ onExit }: { onExit: () => void }) => {
  const [history, setHistory] = useState<Array<{ type: 'input' | 'output' | 'system', content: React.ReactNode }>>([
    { type: 'system', content: 'INITIALIZING BIO_KERNEL v4.2.0...' },
    { type: 'system', content: 'LOADING USER PROFILE: T_DARANISH...' },
    { type: 'system', content: 'MOUNTING FILE SYSTEM... OK' },
  ]);
  const [currentLine, setCurrentLine] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  // Configuration for the auto-typing sequence
  const sequence = [
    {
      cmd: 'whoami',
      output: (
        <div className="space-y-2 mb-4">
          <p><span className="text-gray-500">USER_ID:</span> T Daranish</p>
          <p><span className="text-gray-500">CLASS:</span> Software Engineer // Full Stack Developer</p>
          <p><span className="text-gray-500">BASE:</span> Bengaluru, KA</p>
          <p className="mt-2 text-gray-300 italic border-l-2 border-terminal-green pl-3">
            "Driven developer with a focus on scalable backend systems and immersive frontend experiences.
            Currently interning at Bosch, optimizing data pipelines and building robust APIs."
          </p>
        </div>
      )
    },
    {
      cmd: 'skills',
      output: (
        <div className="space-y-3 mb-4">
          <div>
            <div className="text-terminal-green text-xs font-bold tracking-wider mb-1">&gt;&gt; PROGRAMMING</div>
            <div className="text-white">Java, Python, C++, C#, PHP, JavaScript</div>
          </div>
          <div>
            <div className="text-terminal-green text-xs font-bold tracking-wider mb-1">&gt;&gt; WEB INFRA</div>
            <div className="text-white">React, Node.js, Spring Boot, Three.js, REST APIs</div>
          </div>
          <div>
            <div className="text-terminal-green text-xs font-bold tracking-wider mb-1">&gt;&gt; DATA & AI</div>
            <div className="text-white">MySQL, Oracle, Stable-Baselines3, Gym</div>
          </div>
        </div>
      )
    },
    {
      cmd: 'exp',
      output: (
        <div className="mb-4">
          <div className="font-bold text-terminal-green text-lg">BOSCH (Software Engineer Intern)</div>
          <div className="text-xs text-gray-500 mb-2 font-mono">Jul 2025 - Aug 2025 | Bengaluru, KA</div>
          <ul className="list-disc pl-4 space-y-1 text-gray-300 text-sm">
              <li>Built backend services with <span className="text-white font-bold">Java & Spring Boot</span>.</li>
              <li>Engineered custom alphanumeric serial generator for millions of records.</li>
              <li>Optimized MySQL schemas for high-volume data storage.</li>
          </ul>
        </div>
      )
    },
    {
      cmd: 'contact',
      output: (
        <div className="space-y-1 mb-4">
          <div>EMAIL: <a href="mailto:daranish01@gmail.com" className="text-white underline hover:text-terminal-green">daranish01@gmail.com</a></div>
          <div>LINKEDIN: <a href="https://linkedin.com/in/T-Daranish" target="_blank" rel="noreferrer" className="text-white underline hover:text-terminal-green">T-Daranish</a></div>
          <div>GITHUB: <a href="https://github.com/DaranishT" target="_blank" rel="noreferrer" className="text-white underline hover:text-terminal-green">DaranishT</a></div>
        </div>
      )
    }
  ];

  useEffect(() => {
    let timeouts: NodeJS.Timeout[] = [];
    let cumulativeTime = 800; // Initial start delay

    sequence.forEach((step, index) => {
        // 1. Type the command char by char
        const typeSpeed = 60; 
        for (let i = 0; i <= step.cmd.length; i++) {
            timeouts.push(setTimeout(() => {
                setCurrentLine(step.cmd.substring(0, i));
            }, cumulativeTime + (i * typeSpeed)));
        }

        cumulativeTime += (step.cmd.length * typeSpeed) + 400; // Wait a bit after typing

        // 2. "Execute" the command (Push to history)
        timeouts.push(setTimeout(() => {
            setHistory(prev => [
                ...prev, 
                { type: 'input', content: step.cmd },
                { type: 'output', content: step.output }
            ]);
            setCurrentLine(''); // Clear input line for next command
        }, cumulativeTime));

        cumulativeTime += 800; // Pause before starting next command
    });

    // 3. Final System Message
    timeouts.push(setTimeout(() => {
        setHistory(prev => [...prev, { type: 'system', content: 'END OF TRANSMISSION. SESSION IDLE.' }]);
    }, cumulativeTime));

    return () => {
        timeouts.forEach(clearTimeout);
    };
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, currentLine]);

  return (
    <div className="w-full h-full p-4 md:p-12 animate-fade-in flex flex-col relative overflow-hidden">
      
      {/* Terminal Window Container */}
      <div className="flex-1 max-w-4xl mx-auto w-full border border-terminal-green/50 bg-black/90 backdrop-blur-md rounded-sm relative overflow-hidden flex flex-col shadow-[0_0_50px_rgba(0,255,65,0.15)] z-10">
        
        {/* Terminal Header Bar */}
        <div className="h-8 bg-terminal-green/10 border-b border-terminal-green/30 flex items-center px-4 justify-between select-none">
            <div className="flex items-center gap-2 text-xs font-mono text-terminal-green font-bold tracking-widest">
                <Terminal className="w-3 h-3" />
                <span>ROOT_ACCESS // AUTO_EXEC</span>
            </div>
            <button onClick={onExit} className="text-terminal-green hover:text-white transition-colors">
                <X className="w-4 h-4" />
            </button>
        </div>

        {/* Decorative Scanlines (Inner Terminal) */}
        <div className="absolute inset-0 pointer-events-none opacity-5 z-0"
             style={{ backgroundImage: 'linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px)', backgroundSize: '100% 4px' }}>
        </div>

        {/* Terminal Content Area */}
        <div className="flex-1 p-6 overflow-y-auto font-mono text-sm md:text-base custom-scrollbar z-10">
            {history.map((line, i) => (
                <div key={i} className="mb-1 break-words">
                    {line.type === 'input' ? (
                        <div className="flex text-gray-400 mt-4 mb-2">
                            <span className="mr-3 text-terminal-green font-bold">guest@portfolio:~$</span>
                            <span className="text-white">{line.content}</span>
                        </div>
                    ) : line.type === 'system' ? (
                        <div className="text-terminal-green/60 text-xs tracking-widest mb-1">{line.content}</div>
                    ) : (
                        <div className="text-gray-300 ml-4 border-l-2 border-terminal-green/30 pl-4 py-1 mt-1 animate-fade-in">
                            {line.content}
                        </div>
                    )}
                </div>
            ))}
            
            {/* Active Input Line (Visual Only) */}
            <div className="flex items-center mt-2">
                <span className="text-terminal-green mr-3 font-bold">guest@portfolio:~$</span>
                <span className="text-white">{currentLine}</span>
                <span className="w-2 h-4 bg-terminal-green ml-1 animate-pulse"></span>
            </div>
            
            <div ref={bottomRef} />
        </div>
      </div>
      
      {/* Footer Instructions */}
      <div className="mt-4 text-center text-[10px] text-gray-500 font-mono tracking-widest uppercase animate-pulse z-10">
        AUTOMATED BIO SEQUENCE
      </div>
    </div>
  );
};

export default AboutTerminal;