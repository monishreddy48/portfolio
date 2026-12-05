import React, { useState } from 'react';
import { 
  FolderGit2, 
  Eye
} from 'lucide-react';
import { GitHubIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filterOptions = ['All', 'Full Stack', 'Database', 'Computer Vision', 'Generative AI'];

  const filteredProjects = projects.filter(p => {
    if (activeFilter === 'All') return true;
    return p.category === activeFilter;
  });

  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#F7F5F0] border-t border-[#E5E0D5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 text-left">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4DFD5] text-[11px] font-mono uppercase tracking-wider text-zinc-600 mb-4">
              <FolderGit2 className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>04 &bull; Featured Implementations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#18181B] tracking-tight">
              Selected engineering &amp; AI projects.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-600">
              Real problem statements addressed through relational data modeling, computer vision pipelines, and modern LLM orchestration.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-full border border-[#E4DFD5] w-fit">
            {filterOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setActiveFilter(opt)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  activeFilter === opt
                    ? 'bg-[#18181B] text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {filteredProjects.map((project, index) => {
            const isDev = project.status === 'In Active Development';
            return (
              <div
                key={project.id}
                className="rounded-3xl bg-white border border-[#E5E0D5] p-7 sm:p-9 flex flex-col justify-between hover:border-zinc-400 hover:shadow-xl hover:shadow-zinc-900/5 transition-all duration-300 group relative"
              >
                <div>
                  {/* Top Bar: Category, Status, Number */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E5E0D5] text-zinc-700 font-semibold">
                        {project.category}
                      </span>
                      <span className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border flex items-center gap-1.5 ${
                        isDev 
                          ? 'bg-amber-50 text-amber-800 border-amber-200' 
                          : project.status === 'Completed'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-blue-50 text-blue-800 border-blue-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${isDev ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
                        <span>{project.status}</span>
                      </span>
                    </div>

                    <span className="font-serif text-sm font-bold text-zinc-300">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#18181B] group-hover:text-[#F59E0B] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#F59E0B] font-mono mt-1 mb-4">
                    {project.subtitle}
                  </p>

                  {/* Problem & Solution Synopsis */}
                  <div className="space-y-3 mb-6">
                    <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] text-xs text-zinc-700 leading-relaxed">
                      <strong className="text-zinc-900 block font-semibold mb-0.5">Problem:</strong>
                      {project.problem}
                    </div>

                    <div className="p-3.5 rounded-xl bg-white border border-[#E5E0D5] text-xs text-zinc-700 leading-relaxed">
                      <strong className="text-zinc-900 block font-semibold mb-0.5">Solution:</strong>
                      {project.solution}
                    </div>
                  </div>

                  {/* Contribution Highlight */}
                  <div className="mb-6">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-bold block mb-1">
                      My Contribution
                    </span>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      {project.contribution}
                    </p>
                  </div>
                </div>

                {/* Bottom: Tech stack pills & Links */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-zinc-100">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#FAF8F5] text-zinc-700 border border-[#E5E0D5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold bg-[#18181B] hover:bg-zinc-800 text-white px-4 py-2.5 rounded-full transition shadow-xs"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>GitHub Repo</span>
                    </a>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 hover:text-zinc-950 px-3 py-2 rounded-full border border-[#E4DFD5] hover:border-zinc-400 transition bg-white"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>Deep Dive</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Development Note */}
        <div className="mt-12 text-center text-xs text-zinc-500">
          <p>
            All repositories are maintained on Monish Reddy's official GitHub account: <a href="https://github.com/monishreddy48" target="_blank" rel="noopener noreferrer" className="font-semibold text-zinc-800 underline underline-offset-4">github.com/monishreddy48</a>
          </p>
        </div>

      </div>

      {/* Modal Dialog */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
