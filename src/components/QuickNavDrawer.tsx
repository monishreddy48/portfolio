import React from 'react';
import { 
  X, 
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
  MapPin
} from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface QuickNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export const QuickNavDrawer: React.FC<QuickNavDrawerProps> = ({ isOpen, onClose, onOpenResume }) => {
  if (!isOpen) return null;

  const { personal } = PORTFOLIO_DATA;

  const menuItems = [
    { label: '00. Launch Page', href: '#home', icon: Home },
    { label: '01. Personal Narrative & Philosophy', href: '#about', icon: User },
    { label: '02. Formal Education (NCET)', href: '#education', icon: GraduationCap },
    { label: '03. Technical Competencies', href: '#skills', icon: Layers },
    { label: '04. Featured Implementations', href: '#projects', icon: FolderGit2 },
    { label: '05. Technical Leadership', href: '#leadership', icon: Award },
    { label: '06. Verified Credentials', href: '#certifications', icon: ShieldCheck },
    { label: '07. Learning Progression', href: '#journey', icon: Route },
    { label: '08. Direct Contact', href: '#contact', icon: Send },
  ];

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/60 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl border-l border-[#E5E0D5] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#E5E0D5]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              <span className="font-serif text-lg font-bold text-zinc-900">
                Quick Directory
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close drawer"
              className="w-8 h-8 rounded-full bg-white border border-[#E5E0D5] text-zinc-500 hover:text-zinc-950 flex items-center justify-center transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Profile Summary */}
          <div className="py-6 border-b border-[#E5E0D5]">
            <h3 className="font-serif text-xl font-bold text-zinc-900">
              {personal.name}
            </h3>
            <p className="text-xs font-semibold text-[#F59E0B] font-mono mt-0.5">
              {personal.shortTitle}
            </p>
            <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-zinc-400" />
              {personal.location}
            </p>
          </div>

          {/* Navigation Links List */}
          <nav className="py-6 space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block mb-3">
              Section Index
            </span>
            {menuItems.map((item) => {
              const IconComp = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold text-zinc-700 hover:text-zinc-950 hover:bg-white border border-transparent hover:border-[#E5E0D5] transition group"
                >
                  <div className="flex items-center gap-3">
                    <IconComp className="w-4 h-4 text-zinc-400 group-hover:text-[#F59E0B] transition-colors" />
                    <span>{item.label}</span>
                  </div>
                  <span className="text-zinc-300 group-hover:text-zinc-900 transition-colors">&rarr;</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Drawer Actions */}
        <div className="pt-6 border-t border-[#E5E0D5] space-y-3">
          <button
            onClick={() => { onClose(); onOpenResume(); }}
            className="w-full py-2.5 px-4 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Open Curriculum Vitae (PDF)</span>
          </button>

          <div className="flex items-center justify-center gap-4 pt-2">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-zinc-500 hover:text-zinc-900 flex items-center gap-1"
            >
              <LinkedInIcon className="w-3.5 h-3.5 text-blue-600" /> LinkedIn
            </a>
            <span className="text-zinc-300">&bull;</span>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-zinc-500 hover:text-zinc-900 flex items-center gap-1"
            >
              <GitHubIcon className="w-3.5 h-3.5 text-zinc-900" /> GitHub
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
