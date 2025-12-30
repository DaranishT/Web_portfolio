import React from 'react';
import { Download, Cpu, Database, Globe, Code, Terminal, Briefcase, GraduationCap, Wrench, Brain, Cloud, Network, ClipboardList } from 'lucide-react';

const ResumeScreen = () => {
  return (
    <div className="w-full h-full overflow-y-auto custom-scrollbar p-4 md:p-8 animate-fade-in pb-32">
      
      {/* RESUME CONTAINER */}
      <div className="max-w-5xl mx-auto border border-terminal-green/30 bg-black/90 backdrop-blur-md relative overflow-hidden shadow-[0_0_30px_rgba(0,255,65,0.1)]">
        
        {/* Decorative Scanline Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-10"
             style={{ backgroundImage: 'linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px)', backgroundSize: '100% 4px' }}>
        </div>
        
        {/* Header Section */}
        <div className="border-b border-terminal-green/30 p-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 bg-terminal-green/5">
            <div>
                <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-2">
                    T <span className="text-terminal-green">DARANISH</span>
                </h1>
                <p className="text-terminal-green font-mono text-xs tracking-[0.2em] uppercase">
                    Software Engineer // Full Stack Developer
                </p>
            </div>
            <div className="text-right text-xs font-mono text-gray-400 space-y-1">
                <p>daranish01@gmail.com</p>
                <p>+91 9686560248</p>
                <p>Bengaluru, KA</p>
                <div className="flex gap-4 justify-end mt-2 text-terminal-green font-bold">
                    <a href="https://github.com/DaranishT" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GITHUB: DaranishT</a>
                    <a href="https://linkedin.com/in/T-Daranish" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LINKEDIN: T-Daranish</a>
                </div>
            </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-12 gap-0">
            
            {/* LEFT COLUMN (Skills & Education) */}
            <div className="md:col-span-4 border-r border-terminal-green/30 p-6 space-y-8 bg-black/40">
                
                {/* Education */}
                <section>
                    <div className="flex items-center gap-2 mb-4 text-terminal-green border-b border-terminal-green/20 pb-2">
                        <GraduationCap className="w-4 h-4" />
                        <h3 className="font-bold tracking-widest text-sm">EDUCATION</h3>
                    </div>
                    <div className="space-y-6">
                        <div className="relative pl-4 border-l-2 border-white/10 hover:border-terminal-green transition-colors">
                            <div className="text-white font-bold text-sm">B.Tech in Information Technology</div>
                            <div className="text-gray-400 text-xs mt-1">Puducherry Technological University</div>
                            <div className="text-terminal-green text-[10px] font-mono mt-1">Nov 2022 - Present (Exp. Aug 2026)</div>
                            <div className="text-gray-500 text-[10px] mt-1">Puducherry</div>
                        </div>
                        <div className="relative pl-4 border-l-2 border-white/10 hover:border-terminal-green transition-colors">
                            <div className="text-white font-bold text-sm">Class XII (CBSE Board)</div>
                            <div className="text-gray-400 text-xs mt-1">Kendriya Vidyalaya IISc</div>
                            <div className="text-terminal-green text-[10px] font-mono mt-1">2021 - 2022</div>
                            <div className="text-gray-500 text-[10px] mt-1">Bengaluru</div>
                        </div>
                    </div>
                </section>

                {/* Skills */}
                <section>
                    <div className="flex items-center gap-2 mb-4 text-terminal-green border-b border-terminal-green/20 pb-2">
                        <Cpu className="w-4 h-4" />
                        <h3 className="font-bold tracking-widest text-sm">SKILLS</h3>
                    </div>
                    
                    <div className="space-y-5">
                         {/* Cloud & DevOps */}
                        <div>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-2 uppercase tracking-wider">
                                <Cloud className="w-3 h-3" /> Cloud & DevOps
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {['AWS', 'Azure', 'Docker', 'Jenkins', 'Git', 'JIRA', 'Linux/UNIX', 'Code Scans'].map(s => (
                                    <span key={s} className="px-2 py-1 border border-white/10 bg-white/5 text-[10px] text-gray-300 hover:border-terminal-green hover:text-terminal-green transition-colors cursor-default">{s}</span>
                                ))}
                            </div>
                        </div>

                        {/* Networking */}
                        <div>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-2 uppercase tracking-wider">
                                <Network className="w-3 h-3" /> Networking
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {['TCP/IP', 'DNS', 'HTTP/S', 'Load Balancing', 'Wireshark', 'Computer Networks'].map(s => (
                                    <span key={s} className="px-2 py-1 border border-white/10 bg-white/5 text-[10px] text-gray-300 hover:border-terminal-green hover:text-terminal-green transition-colors cursor-default">{s}</span>
                                ))}
                            </div>
                        </div>

                        {/* Methodologies */}
                        <div>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-2 uppercase tracking-wider">
                                <ClipboardList className="w-3 h-3" /> Methodologies
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {['Agile/Lean', 'SCRUM', 'KANBAN'].map(s => (
                                    <span key={s} className="px-2 py-1 border border-white/10 bg-white/5 text-[10px] text-gray-300 hover:border-terminal-green hover:text-terminal-green transition-colors cursor-default">{s}</span>
                                ))}
                            </div>
                        </div>

                        {/* Programming */}
                        <div>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-2 uppercase tracking-wider">
                                <Code className="w-3 h-3" /> Programming
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {['Python', 'Java', 'Shell Scripting', 'JavaScript', 'C++', 'C#', 'PHP'].map(s => (
                                    <span key={s} className="px-2 py-1 border border-white/10 bg-white/5 text-[10px] text-gray-300 hover:border-terminal-green hover:text-terminal-green transition-colors cursor-default">{s}</span>
                                ))}
                            </div>
                        </div>

                        {/* Web Tech */}
                        <div>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-2 uppercase tracking-wider">
                                <Globe className="w-3 h-3" /> Web Tech
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {['React', 'Django', 'Spring Boot', 'Node.js', 'REST APIs', 'HTML', 'CSS'].map(s => (
                                    <span key={s} className="px-2 py-1 border border-white/10 bg-white/5 text-[10px] text-gray-300 hover:border-terminal-green hover:text-terminal-green transition-colors cursor-default">{s}</span>
                                ))}
                            </div>
                        </div>

                        {/* AI & DB */}
                         <div>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-2 uppercase tracking-wider">
                                <Brain className="w-3 h-3" /> AI & DB
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {['Stable-Baselines3', 'Gymnasium', 'RL', 'Oracle', 'MySQL'].map(s => (
                                    <span key={s} className="px-2 py-1 border border-white/10 bg-white/5 text-[10px] text-gray-300 hover:border-terminal-green hover:text-terminal-green transition-colors cursor-default">{s}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* RIGHT COLUMN */}
            <div className="md:col-span-8 p-6 md:p-8 space-y-10">
                
                {/* Experience */}
                <section>
                    <div className="flex items-center gap-3 mb-6 pb-2 border-b border-white/10">
                        <Briefcase className="w-5 h-5 text-terminal-green" />
                        <h3 className="font-bold tracking-widest text-lg text-white">WORK EXPERIENCE</h3>
                    </div>
                    
                    <div className="group relative">
                        <div className="absolute -left-[39px] top-1.5 w-3 h-3 rounded-full border-2 border-terminal-green bg-black hidden md:block"></div>
                        <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-3">
                            <div>
                                <h4 className="text-xl text-white font-bold group-hover:text-terminal-green transition-colors">Software Engineer Intern</h4>
                                <div className="text-sm text-gray-400 font-bold mt-1">BOSCH</div>
                            </div>
                            <div className="text-right">
                                <span className="text-terminal-green text-xs font-mono border border-terminal-green/30 px-2 py-1 rounded">Jul 2025 - Aug 2025</span>
                                <div className="text-gray-500 text-xs mt-1">Bengaluru, KA</div>
                            </div>
                        </div>
                        
                        <ul className="space-y-3 text-sm text-gray-300 list-none">
                            <li className="flex gap-3"><span className="text-terminal-green mt-1">▹</span><span>Developed and maintained back-end services using <strong className="text-white">Java and Spring Boot</strong>: designed REST APIs, implemented business logic, and managed integrations with other Bosch systems.</span></li>
                            <li className="flex gap-3"><span className="text-terminal-green mt-1">▹</span><span><strong>High-Volume Data Logic:</strong> Engineered a custom alphanumeric serial number generator (AAAA-AAAB sequencing) in Java to uniquely index millions of records, ensuring scalability and data collision prevention.</span></li>
                            <li className="flex gap-3"><span className="text-terminal-green mt-1">▹</span><span><strong>Database Architecture:</strong> Designed complex MySQL schemas to handle efficient image storage and retrieval, enforcing referential integrity across complex one-to-many relationships across multiple business tables.</span></li>
                            <li className="flex gap-3"><span className="text-terminal-green mt-1">▹</span><span><strong>Automated Data Pipeline:</strong> Extracted and consolidated data from hundreds of Bosch documents into a unified Excel dataset, preparing the data for machine learning testing and training pipelines.</span></li>
                            <li className="flex gap-3"><span className="text-terminal-green mt-1">▹</span><span><strong>Module Testing & Refinement:</strong> Performed debugging, stress testing, and refinements to improve reliability and reduce downtime.</span></li>
                        </ul>
                    </div>
                </section>

                {/* Projects */}
                <section>
                    <div className="flex items-center gap-3 mb-6 pb-2 border-b border-white/10">
                        <Terminal className="w-5 h-5 text-terminal-green" />
                        <h3 className="font-bold tracking-widest text-lg text-white">PROJECTS</h3>
                    </div>

                    <div className="grid gap-8">
                        {/* Project 1 */}
                        <div className="group">
                            <div className="flex justify-between items-start mb-2">
                                <div><h4 className="text-white font-bold text-base">Expo Wiki Website</h4><span className="text-xs text-terminal-green font-mono">Full-Stack Developer</span></div>
                                <span className="text-[10px] border border-white/20 px-2 py-1 text-gray-400 font-mono">PHP, HTML/CSS</span>
                            </div>
                            <ul className="space-y-1.5 text-xs text-gray-400 list-none mt-2">
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Designed an interactive wiki-based portal for expo schedules, exhibitor information, and event documentation.</li>
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Implemented a secure role-based access system for attendees, organizers, and admins with CRUD functionality.</li>
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Added features like personal itinerary planning, task tracking, and monthly downloadable reports.</li>
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Developed a real-time web chat system to enable communication between visitors during events.</li>
                            </ul>
                        </div>

                        {/* Project 2 */}
                        <div className="group">
                            <div className="flex justify-between items-start mb-2">
                                <div><h4 className="text-white font-bold text-base">AI-Based RL Training Environment</h4><span className="text-xs text-terminal-green font-mono">AI/ML Developer</span></div>
                                <span className="text-[10px] border border-white/20 px-2 py-1 text-gray-400 font-mono">Three.js, Python</span>
                            </div>
                             <ul className="space-y-1.5 text-xs text-gray-400 list-none mt-2">
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Converted a 3D simulation into a reinforcement learning environment by wrapping game logic into a Gym-style API.</li>
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Used Python and Stable-Baselines3-compatible MLP agents for live training within the custom environment.</li>
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Built a lightweight web interface allowing users to configure environment parameters, initiate training sessions, and monitor progress in real time.</li>
                            </ul>
                        </div>

                        {/* Project 3 */}
                        <div className="group">
                            <div className="flex justify-between items-start mb-2">
                                <div><h4 className="text-white font-bold text-base">3D Third-Person Web Game</h4><span className="text-xs text-terminal-green font-mono">Lead Developer</span></div>
                                <span className="text-[10px] border border-white/20 px-2 py-1 text-gray-400 font-mono">Three.js, Ammo.js</span>
                            </div>
                             <ul className="space-y-1.5 text-xs text-gray-400 list-none mt-2">
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Built a third-person character controller and dynamic camera using Three.js with Ammo.js physics.</li>
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Developed a procedural dungeon system using room-based generation connected via spanning trees for full navigability.</li>
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Improved gameplay by introducing loops and removing dead-ends to form an optimized, explorative maze layout.</li>
                            </ul>
                        </div>

                         {/* Project 4 */}
                         <div className="group">
                            <div className="flex justify-between items-start mb-2">
                                <div><h4 className="text-white font-bold text-base">3D Horror Game</h4><span className="text-xs text-terminal-green font-mono">Lead Developer</span></div>
                                <span className="text-[10px] border border-white/20 px-2 py-1 text-gray-400 font-mono">Unity, C#</span>
                            </div>
                             <ul className="space-y-1.5 text-xs text-gray-400 list-none mt-2">
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Developed a first-person horror game using Unity's Input System, Physics API, and modular C# scripts.</li>
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Designed intelligent enemy AI with NavMesh navigation, raycasting, and trigger detection.</li>
                                <li className="flex gap-2"><span className="text-terminal-green">›</span> Enhanced visuals with Shader Graph, custom materials, particle effects, and cinematic Timeline sequences.</li>
                            </ul>
                        </div>
                    </div>
                </section>

            </div>
        </div>

        {/* Footer / Download */}
        <div className="border-t border-terminal-green/30 p-4 bg-terminal-green/5 flex justify-between items-center sticky bottom-0 backdrop-blur-md">
            <div className="text-[10px] text-terminal-green animate-pulse">
                STATUS: DECLASSIFIED // PUBLIC_ACCESS
            </div>
            <a 
                href="/daranish_res.pdf" 
                download="T_Daranish_Resume.pdf"
                className="flex items-center gap-2 px-6 py-2 bg-terminal-green text-black font-bold text-xs hover:bg-white transition-colors"
            >
                <Download className="w-3 h-3" />
                DOWNLOAD_PDF
            </a>
        </div>

      </div>
      
    </div>
  );
};

export default ResumeScreen;