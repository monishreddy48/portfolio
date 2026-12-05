import React, { useState, useEffect } from 'react';
import { 
  Home, 
  User, 
  GraduationCap, 
  Layers, 
  FolderGit2, 
  Award, 
  ShieldCheck, 
  Route, 
  Download, 
  Send, 
  LayoutGrid
} from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenQuickMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenQuickMenu }) => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'education', 'skills', 'projects', 'leadership', 'certifications', 'journey', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, isAnchor: true },
    { id: 'about', label: 'About', icon: User, isAnchor: true },
    { id: 'education', label: 'Education', icon: GraduationCap, isAnchor: true },
    { id: 'skills', label: 'Skills', icon: Layers, isAnchor: true },
    { id: 'projects', label: 'Projects', icon: FolderGit2, isAnchor: true },
    { id: 'leadership', label: 'Leadership', icon: Award, isAnchor: true },
    { id: 'certifications', label: 'Credentials', icon: ShieldCheck, isAnchor: true },
    { id: 'journey', label: 'Journey', icon: Route, isAnchor: true },
    { id: 'resume', label: 'Resume', icon: Download, action: onOpenResume },
    { id: 'contact', label: 'Contact', icon: Send, isAnchor: true },
  ];

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-8 transition-all duration-300 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
          
          {/* Main Floating Pill Navigation (Matching Reference Screenshot) */}
          <nav 
            aria-label="Main Navigation"
            className="bg-zinc-950/95 backdrop-blur-md text-zinc-100 rounded-full px-3 py-1.5 shadow-xl shadow-zinc-950/15 border border-zinc-800/80 flex items-center gap-1 sm:gap-2 transition-all hover:bg-zinc-950"
          >
            {/* Home pill button */}
            <a
              href="#home"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeSection === 'home'
                  ? 'bg-zinc-800 text-white shadow-xs'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Home</span>
            </a>

            {/* Other icon links */}
            <div className="flex items-center gap-0.5 sm:gap-1 pl-1">
              {navItems.slice(1).map((item) => {
                const IconComponent = item.icon;
                const isActive = activeSection === item.id;

                if (item.action) {
                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      title={item.label}
                      className="p-1.5 sm:p-2 rounded-full text-zinc-400 hover:text-[#F59E0B] hover:bg-zinc-800/60 transition group relative"
                    >
                      <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-zinc-200 text-[10px] font-sans px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap border border-zinc-800 shadow-md">
                        {item.label}
                      </span>
                    </button>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    title={item.label}
                    className={`p-1.5 sm:p-2 rounded-full transition group relative ${
                      isActive 
                        ? 'text-[#F59E0B] bg-zinc-800/90' 
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                    }`}
                  >
                    <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-zinc-200 text-[10px] font-sans px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap border border-zinc-800 shadow-md">
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Quick Menu Button (Matching Reference Screenshot's 4-dots circular button) */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenQuickMenu}
              aria-label="Open quick navigation directory"
              title="Quick Directory & Info"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 text-zinc-900 border border-zinc-200/90 shadow-md hover:shadow-lg hover:border-zinc-400 hover:bg-zinc-950 hover:text-white transition flex items-center justify-center group active:scale-95"
            >
              <LayoutGrid className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:rotate-45" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Bar Navigation */}
      <div className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 bg-zinc-950/95 backdrop-blur-lg border border-zinc-800/80 rounded-full px-4 py-2 flex items-center gap-3 shadow-2xl">
        <a href="#home" className={`text-xs ${activeSection === 'home' ? 'text-[#F59E0B] font-semibold' : 'text-zinc-400'}`}>Home</a>
        <span className="text-zinc-700">&bull;</span>
        <a href="#about" className={`text-xs ${activeSection === 'about' ? 'text-[#F59E0B] font-semibold' : 'text-zinc-400'}`}>About</a>
        <span className="text-zinc-700">&bull;</span>
        <a href="#projects" className={`text-xs ${activeSection === 'projects' ? 'text-[#F59E0B] font-semibold' : 'text-zinc-400'}`}>Projects</a>
        <span className="text-zinc-700">&bull;</span>
        <a href="#skills" className={`text-xs ${activeSection === 'skills' ? 'text-[#F59E0B] font-semibold' : 'text-zinc-400'}`}>Skills</a>
        <span className="text-zinc-700">&bull;</span>
        <a href="#contact" className={`text-xs ${activeSection === 'contact' ? 'text-[#F59E0B] font-semibold' : 'text-zinc-400'}`}>Contact</a>
      </div>
    </>
  );
};
