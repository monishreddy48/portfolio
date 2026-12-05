import React from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  Terminal
} from 'lucide-react';
import { GitHubIcon } from './Icons';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-[#FAF8F5] border border-[#E5E0D5] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="sticky top-0 bg-[#FAF8F5]/95 backdrop-blur-md px-6 sm:px-8 py-5 border-b border-[#E5E0D5] flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-zinc-900 text-white font-bold">
              {project.category}
            </span>
            <span className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${
              project.status === 'Completed' 
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                : project.status === 'In Active Development'
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-blue-50 text-blue-800 border-blue-200'
            }`}>
              {project.status}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-white border border-[#E4DFD5] text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-900">
              {project.title}
            </h3>
            <p className="text-sm font-semibold text-[#F59E0B] font-mono mt-1">
              {project.subtitle}
            </p>
          </div>

          {/* Problem Statement Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E5E0D5]">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold mb-2 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
              <span>Problem Statement</span>
            </h4>
            <p className="text-sm text-zinc-700 leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* Proposed Solution Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E5E0D5]">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Architected Solution</span>
            </h4>
            <p className="text-sm text-zinc-700 leading-relaxed">
              {project.solution}
            </p>
          </div>

          {/* Student Contribution */}
          <div className="p-5 rounded-2xl bg-white border border-[#E5E0D5]">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold mb-2 flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>My Technical Contribution</span>
            </h4>
            <p className="text-sm text-zinc-700 leading-relaxed">
              {project.contribution}
            </p>
          </div>

          {/* Key Architecture Highlights */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold mb-3">
              Implementation Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-1.5 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold mb-3">
              Technologies Utilized
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span 
                  key={tech}
                  className="px-3 py-1 rounded-full bg-white border border-[#E5E0D5] text-xs font-semibold text-zinc-800 shadow-2xs font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-6 border-t border-[#E5E0D5] flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white px-5 py-2.5 rounded-full text-xs font-bold transition shadow-sm"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Inspect Source Code on GitHub</span>
            </a>

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F59E0B] hover:text-[#D97706] transition"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="text-[11px] text-zinc-400 italic">
                Local deployment / GitHub code verification
              </span>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
