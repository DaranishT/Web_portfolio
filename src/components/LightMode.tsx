import React, { useState, useEffect } from 'react';
import { Download, Mail, Linkedin, Github, Moon, MapPin, Calendar, ExternalLink, ArrowRight, Briefcase, Code as CodeIcon, ChevronLeft, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LightModeProps {
  onToggle: () => void;
}

interface Project {
  id: string;
  title: string;
  role: string;
  tech: string[];
  shortDesc: string;
  fullDesc: string;
  points: string[];
  images: string[];
  githubUrl?: string;
  liveUrl?: string;
  theme: string;
}

// --- ALL PROJECTS DATA ---
const PROJECTS: Project[] = [
  {
    id: "expo-wiki",
    title: "Expo Wiki Portal",
    role: "Full-Stack Developer",
    tech: ["PHP", "HTML/CSS", "MySQL"],
    theme: "blue",
    shortDesc: "Interactive portal for event schedules and exhibitor data.",
    fullDesc: "Designed an interactive wiki-based portal for expo schedules, exhibitor information, and event documentation.",
    points: [
      "Designed an interactive wiki-based portal for expo schedules and exhibitor information.",
      "Implemented a secure role-based access system for attendees, organizers, and admins with CRUD functionality.",
      "Added features like personal itinerary planning, task tracking, and monthly downloadable reports.",
      "Developed a real-time web chat system to enable communication between visitors during events."
    ],
    images: ["/projects/expo-wiki.png", "/api/placeholder/400/300", "/api/placeholder/400/300"],
    githubUrl: "https://github.com/DaranishT"
  },
  {
    id: "ai-rl",
    title: "AI-Based RL Training Environment",
    role: "AI/ML Developer",
    tech: ["Python", "Three.js", "Stable-Baselines3"],
    theme: "violet",
    shortDesc: "Gym-style RL environment wrapping a 3D simulation.",
    fullDesc: "Converted a 3D simulation into a reinforcement learning environment by wrapping game logic into a Gym-style API.",
    points: [
      "Converted a 3D simulation into a reinforcement learning environment by wrapping game logic into a Gym-style API.",
      "Used Python and Stable-Baselines3-compatible MLP agents for live training within the custom environment.",
      "Built a lightweight web interface allowing users to configure environment parameters, initiate training sessions, and monitor progress in real time."
    ],
    images: ["/projects/ai-rl.png", "/api/placeholder/400/300", "/api/placeholder/400/300"],
    githubUrl: "https://github.com/DaranishT"
  },
  {
    id: "web-game",
    title: "3D Third-Person Web Game",
    role: "Lead Developer",
    tech: ["Three.js", "Ammo.js", "WebGL"],
    theme: "emerald",
    shortDesc: "Third-person controller with procedural dungeon generation.",
    fullDesc: "Built a third-person character controller and dynamic camera using Three.js with Ammo.js physics.",
    points: [
      "Built a third-person character controller and dynamic camera using Three.js with Ammo.js physics.",
      "Developed a procedural dungeon system using room-based generation connected via spanning trees for full navigability.",
      "Improved gameplay by introducing loops and removing dead-ends to form an optimized, explorative maze layout."
    ],
    images: ["/projects/web-game.png", "/api/placeholder/400/300", "/api/placeholder/400/300"],
    githubUrl: "https://github.com/DaranishT"
  },
  {
    id: "horror-game",
    title: "3D Horror Game",
    role: "Lead Developer",
    tech: ["Unity", "C#", "Shader Graph"],
    theme: "rose",
    shortDesc: "First-person horror experience with intelligent enemy AI.",
    fullDesc: "Developed a first-person horror game using Unity's Input System, Physics API, and modular C# scripts.",
    points: [
      "Developed a first-person horror game using Unity's Input System, Physics API, and modular C# scripts.",
      "Designed intelligent enemy AI with NavMesh navigation, raycasting, and trigger detection.",
      "Enhanced visuals with Shader Graph, custom materials, particle effects, and cinematic Timeline sequences."
    ],
    images: ["/projects/horror.png", "/api/placeholder/400/300", "/api/placeholder/400/300"],
    githubUrl: "https://github.com/DaranishT"
  }
];

const LightMode: React.FC<LightModeProps> = ({ onToggle }) => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (activeProject) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeProject]);

  // Fixed: Added explicit 'any' type to prevent TypeScript errors with Framer Motion variants
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };

  const itemVariants: any = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 50 } }
  };

  const getThemeClasses = (color: string) => {
    const map: Record<string, any> = {
      blue: { border: 'group-hover:border-blue-500', text: 'text-blue-600', bg: 'bg-blue-50', badge: 'text-blue-700 border-blue-200', shadow: 'hover:shadow-blue-500/10', ring: 'ring-blue-500' },
      violet: { border: 'group-hover:border-violet-500', text: 'text-violet-600', bg: 'bg-violet-50', badge: 'text-violet-700 border-violet-200', shadow: 'hover:shadow-violet-500/10', ring: 'ring-violet-500' },
      emerald: { border: 'group-hover:border-emerald-500', text: 'text-emerald-600', bg: 'bg-emerald-50', badge: 'text-emerald-700 border-emerald-200', shadow: 'hover:shadow-emerald-500/10', ring: 'ring-emerald-500' },
      rose: { border: 'group-hover:border-rose-500', text: 'text-rose-600', bg: 'bg-rose-50', badge: 'text-rose-700 border-rose-200', shadow: 'hover:shadow-rose-500/10', ring: 'ring-rose-500' },
    };
    return map[color] || map.blue;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-orange-100 selection:text-orange-900 relative overflow-x-hidden">
      
      {/* BACKGROUND BLOBS */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-orange-100/60 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-yellow-100/60 rounded-full blur-3xl opacity-50 mix-blend-multiply" ></div>
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm print:hidden">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => { setActiveProject(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 text-white flex items-center justify-center font-bold text-lg rounded-xl shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">TD</div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-slate-900 leading-none group-hover:text-orange-600 transition-colors">T. DARANISH</h1>
              <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-1">Software Engineer</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            {!activeProject && (
              <div className="hidden md:flex items-center gap-8 mr-4">
                {['About', 'Experience', 'Projects'].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="relative text-sm font-bold text-slate-500 hover:text-orange-600 transition-colors py-2 group">
                    {item}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                ))}
              </div>
            )}
            
            <a href="/daranish_res.pdf" download="T_Daranish_Resume.pdf" className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-full hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 transform hover:-translate-y-0.5">
              <Download className="w-3 h-3" /> <span>RESUME</span>
            </a>
            
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            
            <button onClick={onToggle} className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-900 rounded-full transition-all duration-300 transform hover:rotate-12" title="Switch to Sci-Fi Mode"><Moon className="w-5 h-5" /></button>
          </div>
        </div>
      </nav>

      {/* CONTENT SWITCHER */}
      <AnimatePresence mode="wait">
        {activeProject ? (
          // PROJECT DETAIL VIEW
          <motion.div key="project-detail" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="relative z-10 max-w-5xl mx-auto px-6 py-12">
            <button onClick={() => setActiveProject(null)} className="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-orange-600 mb-8 transition-colors">
              <div className="p-1 bg-slate-100 rounded-full group-hover:bg-orange-100 transition-colors"><ChevronLeft className="w-4 h-4" /></div>
              Back to Projects
            </button>
            <div className="grid md:grid-cols-3 gap-12">
              <div className="md:col-span-2 space-y-8">
                <div>
                  <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 leading-tight">{activeProject.title}</h1>
                  <div className="flex flex-wrap gap-3">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full border uppercase tracking-wide bg-white ${getThemeClasses(activeProject.theme).badge}`}>{activeProject.role}</span>
                    {activeProject.tech.map(t => <span key={t} className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-bold rounded-full border border-slate-200">{t}</span>)}
                  </div>
                </div>
                <div className="prose prose-slate"><p className="text-lg text-slate-600 leading-relaxed">{activeProject.fullDesc}</p></div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Key Highlights</h3>
                  <ul className="space-y-3">
                    {activeProject.points.map((point, i) => (
                      <li key={i} className="flex gap-3 text-slate-600 text-sm"><ArrowRight className={`w-4 h-4 flex-shrink-0 mt-0.5 ${getThemeClasses(activeProject.theme).text}`} />{point}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-4 pt-4">
                  {activeProject.githubUrl && <a href={activeProject.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-all"><Github className="w-4 h-4" /> View Code</a>}
                  {/* Keep ExternalLink in case data has liveUrl later, though currently used in logic */}
                  {activeProject.liveUrl && <a href={activeProject.liveUrl} target="_blank" rel="noreferrer" className={`flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-lg hover:border-transparent hover:text-white transition-all ${getThemeClasses(activeProject.theme).text.replace('text', 'hover:bg')}`}><ExternalLink className="w-4 h-4" /> Live Demo</a>}
                </div>
              </div>
              <div className="space-y-6">
                <div className="aspect-video w-full bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden relative group shadow-sm">
                  <img src={activeProject.images[0] || "/api/placeholder/800/400"} alt="Project Preview" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"><ImageIcon className="w-8 h-8 text-white drop-shadow-md" /></div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          // MAIN HOME VIEW
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Sidebar (About, Skills) */}
            <aside className="lg:col-span-4 space-y-12">
              <div className="lg:sticky lg:top-28 space-y-12">
                <motion.section id="about" className="scroll-mt-32" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
                  <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold tracking-widest uppercase rounded-full border border-orange-100 mb-6">
                    <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span></span>
                    Open to Work
                  </motion.div>
                  <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">Engineering <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Next-Gen Systems.</span></motion.h2>
                  <motion.p variants={itemVariants} className="text-slate-600 text-sm leading-relaxed mb-8">I'm a Full Stack Developer specializing in high-performance backend architecture (Java/Spring) and interactive 3D web experiences (React/Three.js).</motion.p>
                  <motion.div variants={itemVariants} className="flex flex-col gap-3">
                    <a href="mailto:daranish01@gmail.com" className="flex items-center gap-4 p-3 rounded-lg hover:bg-white hover:shadow-md transition-all group border border-transparent hover:border-slate-100"><div className="w-10 h-10 bg-slate-50 text-slate-600 flex items-center justify-center rounded-full group-hover:bg-orange-500 group-hover:text-white transition-colors"><Mail className="w-5 h-5" /></div><div><div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Email</div><div className="text-sm font-medium text-slate-900">daranish01@gmail.com</div></div></a>
                    <a href="https://linkedin.com/in/T-Daranish" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-3 rounded-lg hover:bg-white hover:shadow-md transition-all group border border-transparent hover:border-slate-100"><div className="w-10 h-10 bg-slate-50 text-slate-600 flex items-center justify-center rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></div><div><div className="text-xs text-slate-400 font-bold uppercase tracking-wider">LinkedIn</div><div className="text-sm font-medium text-slate-900">in/T-Daranish</div></div></a>
                    <a href="https://github.com/DaranishT" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-3 rounded-lg hover:bg-white hover:shadow-md transition-all group border border-transparent hover:border-slate-100"><div className="w-10 h-10 bg-slate-50 text-slate-600 flex items-center justify-center rounded-full group-hover:bg-slate-900 group-hover:text-white transition-colors"><Github className="w-5 h-5" /></div><div><div className="text-xs text-slate-400 font-bold uppercase tracking-wider">GitHub</div><div className="text-sm font-medium text-slate-900">github.com/DaranishT</div></div></a>
                    <div className="flex items-center gap-4 p-3 rounded-lg border border-transparent">
                         <div className="w-10 h-10 bg-slate-50 text-slate-600 flex items-center justify-center rounded-full"><MapPin className="w-5 h-5" /></div>
                         <div><div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Location</div><div className="text-sm font-medium text-slate-900">Bengaluru, KA</div></div>
                    </div>
                  </motion.div>
                </motion.section>

                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants} className="pt-8 border-t border-slate-200">
                  <motion.h3 variants={itemVariants} className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2"><CodeIcon className="w-4 h-4" /> Technical Arsenal</motion.h3>
                  <div className="space-y-6">
                    <motion.div variants={itemVariants}><p className="text-xs font-bold text-slate-900 mb-3">Core Languages</p><div className="flex flex-wrap gap-2">{['Java', 'Python', 'C++', 'JavaScript', 'SQL', 'C#', 'PHP'].map(s => <span key={s} className="px-3 py-1 bg-white text-slate-600 text-[11px] font-bold rounded-md border border-slate-200 hover:border-orange-400 hover:text-orange-600 transition-colors cursor-default shadow-sm">{s}</span>)}</div></motion.div>
                    <motion.div variants={itemVariants}><p className="text-xs font-bold text-slate-900 mb-3">Frameworks & Tools</p><div className="flex flex-wrap gap-2">{['Spring Boot', 'React', 'Three.js', 'Node.js', 'Unity', 'Git', 'Vercel'].map(s => <span key={s} className="px-3 py-1 bg-white text-slate-600 text-[11px] font-bold rounded-md border border-slate-200 hover:border-orange-400 hover:text-orange-600 transition-colors cursor-default shadow-sm">{s}</span>)}</div></motion.div>
                    <motion.div variants={itemVariants}><p className="text-xs font-bold text-slate-900 mb-3">Cloud & DevOps</p><div className="flex flex-wrap gap-2">{['AWS', 'Azure', 'Docker', 'Jenkins', 'Linux/UNIX'].map(s => <span key={s} className="px-3 py-1 bg-white text-slate-600 text-[11px] font-bold rounded-md border border-slate-200 hover:border-orange-400 hover:text-orange-600 transition-colors cursor-default shadow-sm">{s}</span>)}</div></motion.div>
                  </div>
                </motion.section>
              </div>
            </aside>

            {/* Right Content */}
            <div className="lg:col-span-8 space-y-20">
              
              {/* EXPERIENCE */}
              <motion.section id="experience" className="scroll-mt-32" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants}>
                <div className="flex items-center gap-4 mb-10"><div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Briefcase className="w-5 h-5" /></div><h3 className="text-2xl font-bold text-slate-900 tracking-tight">Work Experience</h3></div>
                <motion.div variants={itemVariants} className="relative pl-8 border-l-2 border-slate-100 hover:border-orange-200 transition-colors duration-500">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 bg-white border-4 border-orange-500 rounded-full shadow-sm"></div>
                  <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6 gap-2">
                      <div><h4 className="text-xl font-bold text-slate-900">Software Engineer Intern</h4><p className="text-orange-600 font-bold text-sm mt-1">BOSCH Global Software Technologies</p></div>
                      <span className="text-xs font-bold text-slate-50 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 flex items-center gap-2"><Calendar className="w-3 h-3" /> Jul 2025 - Aug 2025</span>
                    </div>
                    <ul className="space-y-4 text-slate-600 text-sm leading-relaxed">
                      {[
                        "Developed scalable back-end services using Java and Spring Boot, implementing REST APIs for internal tool integration.",
                        "Engineered a custom alphanumeric serial generator (AAAA-AAAB) to index millions of records without collision.",
                        "Designed high-performance MySQL schemas enforcing strict referential integrity for complex data relationships.",
                        "Built automated pipelines to consolidate data from hundreds of documents into unified ML training datasets.",
                        "Performed debugging, stress testing, and refinements to improve reliability and reduce downtime."
                      ].map((point, i) => (
                        <motion.li key={i} variants={itemVariants} className="flex gap-3 items-start"><span className="text-orange-500 mt-1.5 text-[10px]">●</span><span>{point}</span></motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.section>

              {/* PROJECTS */}
              <motion.section id="projects" className="scroll-mt-32" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariants}>
                <div className="flex items-center gap-4 mb-10"><div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><CodeIcon className="w-5 h-5" /></div><h3 className="text-2xl font-bold text-slate-900 tracking-tight">Featured Projects</h3></div>
                <div className="grid gap-8">
                  {PROJECTS.map((project, i) => (
                    <motion.div key={i} variants={itemVariants} onClick={() => setActiveProject(project)} className={`group relative bg-white p-8 rounded-2xl border border-slate-100 shadow-sm transition-all duration-300 cursor-pointer overflow-hidden ${getThemeClasses(project.theme).border} hover:border border-l-4 ${getThemeClasses(project.theme).shadow} hover:-translate-y-1`}>
                      <div className={`absolute top-0 left-0 w-full h-1 ${getThemeClasses(project.theme).bg.replace('bg-', 'bg-').replace('50', '500')}`}></div>
                      <div className="flex flex-wrap justify-between items-start mb-4 gap-4">
                        <div><h4 className={`text-lg font-bold text-slate-900 transition-colors flex items-center gap-2 ${getThemeClasses(project.theme).text.replace('text-', 'group-hover:text-')}`}>{project.title}<ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" /></h4><p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">{project.role}</p></div>
                        <div className="flex gap-2">{project.tech.map(t => <span key={t} className={`px-2.5 py-1 text-[10px] font-bold rounded border transition-colors ${getThemeClasses(project.theme).bg} ${getThemeClasses(project.theme).badge}`}>{t}</span>)}</div>
                      </div>
                      <p className="text-sm text-slate-600 line-clamp-2 mb-4">{project.shortDesc}</p>
                      <div className={`flex items-center text-xs font-bold mt-2 opacity-0 group-hover:opacity-100 transition-opacity ${getThemeClasses(project.theme).text}`}>View Details <ArrowRight className="w-3 h-3 ml-1" /></div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="bg-slate-900 text-slate-400 py-12 mt-20 print:hidden relative z-10"><div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6"><div className="text-center md:text-left"><h5 className="text-white font-bold text-lg">Let's Connect</h5><p className="text-xs mt-1">Open for full-time opportunities.</p></div><div className="flex gap-6"><a href="https://github.com/DaranishT" className="hover:text-white hover:scale-110 transition-all"><Github className="w-6 h-6" /></a><a href="https://linkedin.com/in/T-Daranish" className="hover:text-white hover:scale-110 transition-all"><Linkedin className="w-6 h-6" /></a><a href="mailto:daranish01@gmail.com" className="hover:text-white hover:scale-110 transition-all"><Mail className="w-6 h-6" /></a></div><p className="text-[10px] opacity-50">© 2025 T. Daranish</p></div></footer>
    </div>
  );
};

export default LightMode;