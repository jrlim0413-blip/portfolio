import React, { useState } from 'react';
import { Atom, Database, Github, FileText, X, QrCode, Ticket, Mail, Sun, Moon } from 'lucide-react';
import profilePic from './assets/profile.png'; 

const Portfolio = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Theme Toggle Function
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const projects = [
    {
      title: "QR Attendance & Payroll System",
      description: "A hybrid monitoring solution featuring QR-based check-ins for office staff and Geotagging for field agents, integrated with an automated payroll engine.",
      tech: ["React", "Node.js", "Supabase", "GeoLocation"],
      icon: <QrCode className={isDarkMode ? "text-blue-400" : "text-blue-600"} size={32} />
    },
    {
      title: "STL Betting System",
      description: "A secure digital platform for Small Town Lottery operations, managing real-time bets, ticket generation, and automated prize calculations.",
      tech: ["React", "Express.js", "PostgreSQL", "Tailwind"],
      icon: <Ticket className={isDarkMode ? "text-emerald-400" : "text-emerald-600"} size={32} />
    }
  ];

  const stack = [
    { name: "React", logo: "https://cdn.simpleicons.org/react/61DAFB" },
    { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs/339933" },
    { name: "Express", logo: isDarkMode ? "https://cdn.simpleicons.org/express/ffffff" : "https://cdn.simpleicons.org/express/000000" },
    { name: "PostgreSQL", logo: "https://cdn.simpleicons.org/postgresql/4169E1" },
    { name: "Supabase", logo: "https://cdn.simpleicons.org/supabase/3ECF8E" },
    { name: "Tailwind", logo: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
    { name: "JavaScript", logo: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans selection:bg-blue-500/30 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Navigation */}
      <nav className={`p-6 flex justify-between items-center max-w-7xl mx-auto sticky top-0 backdrop-blur-xl z-50 border-b transition-colors duration-500 ${isDarkMode ? 'bg-slate-950/80 border-slate-900/50' : 'bg-white/80 border-slate-200'}`}>
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="flex -space-x-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors ${isDarkMode ? 'bg-slate-900 border-blue-500/30 text-blue-400' : 'bg-white border-blue-200 text-blue-600'}`}>
              <Atom size={18} />
            </div>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors ${isDarkMode ? 'bg-slate-900 border-emerald-500/30 text-emerald-400' : 'bg-white border-emerald-200 text-emerald-600'}`}>
              <Database size={18} />
            </div>
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            <span className="uppercase tracking-tighter"></span>
            <span className="text-blue-500">.</span>
            <span className={`font-normal italic ml-1 transition-colors ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>dev</span>
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="space-x-8 hidden md:flex text-xs uppercase tracking-[0.2em] font-bold">
            <a href="#projects" className="hover:text-blue-500 transition-colors">Projects</a>
            <a href="#stack" className="hover:text-blue-500 transition-colors">Stack</a>
          </div>
          
          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme}
            className={`p-2.5 rounded-xl border transition-all duration-300 hover:scale-110 cursor-pointer ${isDarkMode ? 'bg-slate-900 border-slate-800 text-yellow-400 shadow-lg shadow-yellow-500/5' : 'bg-white border-slate-200 text-slate-600 shadow-sm'}`}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a href="mailto:jrlim0413@gmail.com" className="bg-blue-600 px-5 py-2.5 rounded-full hover:bg-blue-500 transition-all cursor-pointer shadow-lg shadow-blue-600/20 text-white font-bold text-xs uppercase tracking-widest no-underline hidden sm:block">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto mt-20 md:mt-32 px-6 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 text-center md:text-left">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-black tracking-[0.2em] uppercase mb-8 transition-colors ${isDarkMode ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : 'bg-blue-50 border-blue-100 text-blue-600'}`}>
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Full-Stack Engineer
          </div>
          <h2 className={`text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none transition-colors ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Engineering <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">Scalable Systems.</span>
          </h2>
          <p className={`max-w-2xl leading-relaxed text-xl mb-12 italic transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            "Turning complex business logic into seamless digital experiences."
          </p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
             {/* Button 1: View Resume */}
             <button 
              onClick={() => setIsModalOpen(true)} 
              className={`flex items-center gap-2 px-10 py-4 rounded-2xl font-black transition-all cursor-pointer shadow-xl active:scale-95 border ${isDarkMode ? 'bg-white text-slate-950 hover:bg-blue-400 border-transparent' : 'bg-slate-900 text-white hover:bg-slate-800 border-slate-900'}`}
             >
               <FileText size={20} /> VIEW RESUME
             </button>
             
             {/* Button 2: Let's Connect */}
             <a 
              href="mailto:jrlim0413@gmail.com" 
              className="flex items-center gap-2 bg-blue-600 text-white px-10 py-4 rounded-2xl font-black transition-all hover:bg-blue-500 shadow-xl shadow-blue-600/20 active:scale-95 no-underline"
             >
               <Mail size={20} /> LET'S CONNECT
             </a>
          </div>
        </div>
        
        <div className="relative group">
          <div className={`absolute -inset-4 rounded-[3rem] blur-2xl opacity-10 transition duration-1000 ${isDarkMode ? 'bg-blue-600 group-hover:opacity-20' : 'bg-blue-400 opacity-5'}`}></div>
          <div className={`relative w-72 h-72 md:w-96 md:h-96 rounded-[2.5rem] overflow-hidden border shadow-2xl transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
            <img src={profilePic} alt="Jay Ryan Lim" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" onError={(e) => { e.target.src = "https://via.placeholder.com/600"; }} />
          </div>
        </div>
      </header>

      {/* Arsenal (Stack) Section */}
      <section id="stack" className="max-w-7xl mx-auto mt-48 overflow-hidden">
        <div className="flex items-center gap-4 mb-16 px-6">
          <h4 className="text-2xl font-black tracking-tighter uppercase">My Arsenal</h4>
          <div className={`h-[1px] flex-grow transition-colors ${isDarkMode ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
        </div>
        
        <div className="relative flex overflow-hidden group">
          <div className="flex gap-8 py-4 animate-infinite-scroll">
            {[...stack, ...stack].map((item, index) => (
              <div 
                key={index} 
                className={`flex-shrink-0 px-10 py-8 rounded-3xl border text-center flex flex-col items-center gap-4 min-w-[180px] group/item transition-all duration-300 ${isDarkMode ? 'bg-slate-900/40 border-slate-900 hover:bg-slate-900 hover:border-blue-500/30' : 'bg-white border-slate-100 hover:shadow-xl hover:shadow-slate-200/50'}`}
              >
                <img src={item.logo} alt={item.name} className="w-12 h-12 object-contain group-hover/item:scale-110 transition-transform" />
                <p className={`text-[10px] font-black uppercase tracking-widest transition-all group-hover/item:text-blue-500 ${isDarkMode ? 'text-slate-500 group-hover/item:drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]' : 'text-slate-400'}`}>
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Projects Section */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-48">
        <h4 className="text-4xl font-black mb-16 tracking-tighter uppercase">Flagship Projects</h4>
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div key={index} className={`group rounded-[3rem] p-12 border transition-all duration-500 shadow-2xl ${isDarkMode ? 'bg-slate-900/30 border-slate-900 hover:border-blue-500/20 shadow-black/50' : 'bg-white border-slate-100 hover:border-blue-200 shadow-slate-200/50'}`}>
              <div className={`mb-8 p-4 w-fit rounded-2xl border transition-colors ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
                {project.icon}
              </div>
              <h5 className={`text-3xl font-black mb-4 tracking-tight transition-colors group-hover:text-blue-500 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{project.title}</h5>
              <p className={`mb-10 leading-relaxed text-lg font-medium italic transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>"{project.description}"</p>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((t) => (
                  <span key={t} className={`text-[10px] font-black tracking-widest uppercase px-4 py-2 rounded-full border transition-colors ${isDarkMode ? 'bg-blue-500/10 text-blue-400 border-blue-500/10' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className={`text-center py-24 border-t px-6 transition-colors ${isDarkMode ? 'border-slate-900 text-slate-600' : 'border-slate-200 text-slate-400'}`}>
        <div className="flex justify-center gap-6 mb-8">
           <a href="https://github.com/jrlim0413-blip" target="_blank" className="hover:text-blue-500 transition-colors"><Github size={20} /></a>
           <a href="mailto:jayryan@email.com" className="hover:text-blue-400 transition-colors"><Mail size={20} /></a>
        </div>
        <p className="font-mono text-[10px] tracking-[0.5em] uppercase mb-2">Jay Ryan Lim &copy; 2026</p>
        <p className="text-xs uppercase tracking-widest font-bold">Cotabato State University Alumnus</p>
      </footer>

      {/* Resume Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-4xl h-full max-h-[92vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col animate-in zoom-in duration-300">
            
            <div className="p-4 border-b flex justify-between items-center bg-slate-50">
              <div className="flex gap-1.5 ml-2">
                <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                <div className="w-3 h-3 rounded-full bg-slate-300"></div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-full text-slate-950 transition-colors cursor-pointer">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8 md:p-16 text-slate-900">
              <div className="border-b-8 border-slate-900 pb-8 mb-10">
                <h1 className="text-5xl font-black uppercase tracking-tighter leading-none mb-4">JAY RYAN <span className="text-blue-600">LIM</span></h1>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-black uppercase tracking-widest text-slate-500">
                  <span>Full-Stack Developer</span>
                  <span className="text-blue-600">📍 Tacurong City, PH</span>
                  <span>📧 jayryan@gmail.com</span>
                </div>
                <div className="mt-4 text-[10px] font-mono bg-slate-100 p-2 inline-block rounded text-slate-600">
                  🐙 github.com/jrlim0413-blip | 🌐 portfolio-vercel.app
                </div>
              </div>

              <div className="grid md:grid-cols-12 gap-10">
                <div className="md:col-span-8 space-y-10">
                  <section>
                    <h2 className="text-[10px] font-black tracking-[0.3em] uppercase text-blue-600 mb-4">Summary</h2>
                    <p className="text-lg font-bold leading-relaxed text-slate-800">
                      Results-oriented developer with a decade of foundation in IT since graduating from CSU in 2017. Specialized in building complex systems for local governance and enterprise operations.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-[10px] font-black tracking-[0.3em] uppercase text-blue-600 mb-6">Flagship Work</h2>
                    <div className="space-y-8">
                      <div className="pl-4 border-l-4 border-slate-900">
                        <h3 className="text-xl font-black uppercase">QR Attendance & Payroll System</h3>
                        <p className="text-xs font-bold text-blue-600 mb-2">React | Node.js | Supabase | GeoLocation API</p>
                        <p className="text-sm text-slate-600">Engineered a hybrid system that tracks internal staff via QR and field agents via Geotagging, linked to an automated payroll engine.</p>
                      </div>
                      <div className="pl-4 border-l-4 border-slate-900">
                        <h3 className="text-xl font-black uppercase">STL Betting System</h3>
                        <p className="text-xs font-bold text-blue-600 mb-2">React | PostgreSQL | Express</p>
                        <p className="text-sm text-slate-600">Developed a secure betting portal for lottery operations with real-time ticket generation and automated audit logging.</p>
                      </div>
                    </div>
                  </section>
                </div>

                <div className="md:col-span-4 space-y-10">
                  <section className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <h2 className="text-[10px] font-black tracking-[0.3em] uppercase text-blue-600 mb-4">Arsenal</h2>
                    <div className="space-y-4 text-xs font-bold">
                      <div><p className="text-slate-400 mb-1 font-black uppercase">UI/UX</p><p>React, Tailwind v4, Vite</p></div>
                      <div><p className="text-slate-400 mb-1 font-black uppercase">Core</p><p>Node.js, Express, JavaScript</p></div>
                      <div><p className="text-slate-400 mb-1 font-black uppercase">Data</p><p>PostgreSQL, Supabase</p></div>
                    </div>
                  </section>

                  <section className="pl-6 border-l-4 border-blue-600">
                    <h2 className="text-[10px] font-black tracking-[0.3em] uppercase text-blue-600 mb-4">Alma Mater</h2>
                    <p className="font-black uppercase text-sm leading-tight text-slate-900">BS in Information Technology</p>
                    <p className="text-xs font-bold text-slate-500 mt-1 uppercase">Cotabato State University</p>
                    <p className="text-[10px] font-black text-blue-600 mt-2">Class of 2017</p>
                  </section>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t flex justify-center">
              <a href="/Jay_Ryan_Lim_Resume.pdf" download className="bg-slate-950 text-white px-12 py-4 rounded-2xl font-black hover:bg-blue-600 transition-all flex items-center gap-3 decoration-none">
                <FileText size={20} /> DOWNLOAD CV (PDF)
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Custom Styles for Animation */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes infinite-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .animate-infinite-scroll { display: flex; width: max-content; animation: infinite-scroll 30s linear infinite; }
        .animate-infinite-scroll:hover { animation-play-state: paused; }
      `}} />

    </div>
  );
};

export default Portfolio;