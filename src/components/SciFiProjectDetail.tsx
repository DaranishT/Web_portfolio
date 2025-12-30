import React from 'react';
import { ChevronLeft, Github, ExternalLink, Layers } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  role: string;
  tech: string[];
  desc: string;
  points: string[];
  image?: string;
  github?: string;
}

interface Props {
  project: Project;
  onBack: () => void;
}

const SciFiProjectDetail: React.FC<Props> = ({ project, onBack }) => {
  return (
    <div className="absolute inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col animate-fade-in overflow-hidden cursor-auto">
      
      {/* HEADER */}
      <div className="h-16 border-b border-terminal-green/30 flex items-center px-8 bg-terminal-green/5 shrink-0 relative z-20">
        <button 
            onClick={onBack}
            className="flex items-center gap-2 text-terminal-green hover:text-white transition-colors group cursor-pointer"
        >
            <div className="p-1 border border-terminal-green rounded-sm group-hover:bg-terminal-green group-hover:text-black transition-colors">
                <ChevronLeft className="w-4 h-4" />
            </div>
            <span className="text-xs font-mono tracking-widest">RETURN_TO_GRID</span>
        </button>
        <div className="ml-auto text-terminal-green/50 text-[10px] font-mono tracking-[0.3em]">
            MODULE_ID: {project.id}
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-8 grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        
        {/* Left: Data */}
        <div className="space-y-8">
            <div>
                <div className="text-terminal-green text-[10px] tracking-[0.4em] uppercase mb-2"> Classified Project </div>
                <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">{project.title}</h1>
                <div className="flex flex-wrap gap-3 mb-6">
                    <span className="px-3 py-1 border border-terminal-green/50 text-terminal-green text-xs font-mono">{project.role}</span>
                    {project.tech.map(t => (
                        <span key={t} className="px-3 py-1 bg-white/5 text-gray-400 text-xs font-mono">{t}</span>
                    ))}
                </div>
            </div>

            <div className="border-l-2 border-terminal-green/30 pl-6 py-2">
                <p className="text-gray-300 text-sm leading-relaxed font-mono">{project.desc}</p>
            </div>

            <div className="space-y-4">
                <h3 className="text-terminal-green text-sm font-bold tracking-widest flex items-center gap-2">
                    <Layers className="w-4 h-4" /> TECHNICAL_SPECS
                </h3>
                <ul className="space-y-3">
                    {project.points.map((p, i) => (
                        <li key={i} className="flex gap-3 text-xs text-gray-400 font-mono">
                            <span className="text-terminal-green">&gt;&gt;</span>
                            {p}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex gap-4 pt-8">
                {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-6 py-3 border border-terminal-green text-terminal-green font-bold text-xs hover:bg-terminal-green hover:text-black transition-all group cursor-pointer">
                        <Github className="w-4 h-4" />
                        <span>SOURCE_CODE</span>
                    </a>
                )}
            </div>
        </div>

        {/* Right: Visuals */}
        <div className="relative">
            <div className="aspect-video w-full border border-terminal-green/30 bg-black relative overflow-hidden group">
                <div className="absolute inset-0 pointer-events-none z-10 opacity-20" style={{ backgroundImage: 'linear-gradient(transparent 50%, rgba(0, 255, 65, 0.25) 50%)', backgroundSize: '100% 4px' }}></div>
                
                {project.image ? (
                    <img src={project.image} alt="Schematic" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale hover:grayscale-0" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-terminal-green/30 font-mono text-xs">NO_VISUAL_DATA</div>
                )}
                
                <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-terminal-green"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-terminal-green"></div>
            </div>
            
            <div className="mt-4 grid grid-cols-3 gap-4">
                {[1,2,3].map(i => (
                    <div key={i} className="aspect-video border border-white/10 bg-white/5 flex items-center justify-center">
                        <span className="text-[10px] text-gray-700 font-mono">IMG_0{i}</span>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default SciFiProjectDetail;