import React from 'react';
import { ArrowUp } from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#18181B] text-zinc-400 py-16 border-t border-zinc-800 relative z-10 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-zinc-800">
          
          <div>
            <span className="font-serif text-2xl font-bold text-white tracking-tight">
              {personal.name}
            </span>
            <p className="text-xs text-zinc-400 font-sans mt-1">
              {personal.title}
            </p>
            <p className="text-[11px] text-zinc-500 font-mono mt-0.5">
              {personal.institution} &bull; Class of {personal.expectedGraduation}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white hover:border-[#F59E0B] flex items-center justify-center transition"
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white hover:border-[#F59E0B] flex items-center justify-center transition"
              aria-label="GitHub Profile"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-[#F59E0B] hover:border-[#F59E0B] flex items-center justify-center transition"
              aria-label="Back to top"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            &copy; {currentYear} {personal.name}. All rights reserved. Built with React, TypeScript &amp; Tailwind CSS.
          </p>

          <p className="flex items-center gap-1 text-[11px]">
            <span>Crafted with editorial precision for AI &amp; Software Engineering</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
