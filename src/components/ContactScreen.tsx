import React from 'react';
import { Mail, Github, Linkedin, Terminal, ExternalLink } from 'lucide-react';

const ContactScreen = () => {
  return (
    <div className="w-full h-full flex items-center justify-center p-4 animate-fade-in">
      {/* Centered Window */}
      <div className="max-w-xl w-full border border-terminal-green/50 bg-black/90 backdrop-blur-md relative overflow-hidden shadow-[0_0_50px_rgba(0,255,65,0.15)]">
        
        {/* Header */}
        <div className="h-10 bg-terminal-green/10 border-b border-terminal-green/30 flex items-center px-6 justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-terminal-green font-bold tracking-widest">
                <Terminal className="w-4 h-4" />
                <span>COMMS_UPLINK // SECURE_CHANNEL</span>
            </div>
            <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-terminal-green/50 animate-pulse"></div>
                <div className="w-2 h-2 rounded-full bg-terminal-green/20"></div>
            </div>
        </div>

        {/* Content */}
        <div className="p-10 flex flex-col items-center text-center space-y-10">
            
            <div>
                <h2 className="text-4xl font-black text-white tracking-tighter mb-4">INITIALIZE <br/><span className="text-terminal-green">HANDSHAKE</span></h2>
                <p className="text-xs text-gray-400 font-mono tracking-wide max-w-sm mx-auto border-l-2 border-terminal-green/50 pl-4 text-left">
                    Transmission lines are open. Establish a secure connection via the following protocols.
                </p>
            </div>

            <div className="w-full grid gap-4">
                <a href="mailto:daranish01@gmail.com" className="flex items-center gap-4 p-4 border border-terminal-green/20 bg-terminal-green/5 hover:bg-terminal-green/10 hover:border-terminal-green transition-all group cursor-pointer">
                    <div className="w-10 h-10 border border-terminal-green/50 bg-black flex items-center justify-center group-hover:bg-terminal-green group-hover:text-black transition-all">
                        <Mail className="w-5 h-5 text-terminal-green group-hover:text-black" />
                    </div>
                    <div className="text-left flex-1">
                        <div className="text-[10px] text-gray-500 tracking-widest font-bold group-hover:text-terminal-green transition-colors mb-1">DIRECT_MAIL</div>
                        <div className="text-sm text-white font-mono break-all">daranish01@gmail.com</div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-terminal-green/50 group-hover:text-terminal-green" />
                </a>

                <a href="https://linkedin.com/in/T-Daranish" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 border border-terminal-green/20 bg-terminal-green/5 hover:bg-terminal-green/10 hover:border-terminal-green transition-all group cursor-pointer">
                    <div className="w-10 h-10 border border-terminal-green/50 bg-black flex items-center justify-center group-hover:bg-terminal-green group-hover:text-black transition-all">
                        <Linkedin className="w-5 h-5 text-terminal-green group-hover:text-black" />
                    </div>
                    <div className="text-left flex-1">
                        <div className="text-[10px] text-gray-500 tracking-widest font-bold group-hover:text-terminal-green transition-colors mb-1">NEURAL_NET</div>
                        <div className="text-sm text-white font-mono">linkedin.com/in/T-Daranish</div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-terminal-green/50 group-hover:text-terminal-green" />
                </a>

                <a href="https://github.com/DaranishT" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 border border-terminal-green/20 bg-terminal-green/5 hover:bg-terminal-green/10 hover:border-terminal-green transition-all group cursor-pointer">
                    <div className="w-10 h-10 border border-terminal-green/50 bg-black flex items-center justify-center group-hover:bg-terminal-green group-hover:text-black transition-all">
                        <Github className="w-5 h-5 text-terminal-green group-hover:text-black" />
                    </div>
                    <div className="text-left flex-1">
                        <div className="text-[10px] text-gray-500 tracking-widest font-bold group-hover:text-terminal-green transition-colors mb-1">CODE_REPO</div>
                        <div className="text-sm text-white font-mono">github.com/DaranishT</div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-terminal-green/50 group-hover:text-terminal-green" />
                </a>
            </div>

            <div className="text-[10px] text-gray-600 font-mono">
                STATUS: WAITING_FOR_INPUT...
            </div>
        </div>

        {/* Decorative Scanlines */}
        <div className="absolute inset-0 pointer-events-none opacity-5 z-0"
             style={{ backgroundImage: 'linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px)', backgroundSize: '100% 4px' }}>
        </div>
      </div>
    </div>
  );
};

export default ContactScreen;