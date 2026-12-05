import React from 'react';
import { 
  Route, 
  Code2, 
  Database, 
  Brain, 
  Eye, 
  Sparkles, 
  Users
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const LearningJourney: React.FC = () => {
  const { learningJourney } = PORTFOLIO_DATA;

  const milestoneIcons = [
    Code2,
    Database,
    Brain,
    Eye,
    Sparkles,
    Users
  ];

  return (
    <section id="journey" className="py-24 sm:py-32 bg-[#FAF8F5] border-t border-[#E5E0D5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4DFD5] text-[11px] font-mono uppercase tracking-wider text-zinc-600 mb-4">
            <Route className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>07 &bull; Engineering Progression</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#18181B] tracking-tight">
            How my technical capabilities are evolving.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600">
            An authentic, progressive journey from core procedural programming to real-world AI applications and team leadership.
          </p>
        </div>

        {/* Timeline Roadmap */}
        <div className="relative">
          
          {/* Subtle vertical spine on desktop */}
          <div 
            aria-hidden="true" 
            className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-px bg-[#E5E0D5] -translate-x-1/2" 
          />

          <div className="space-y-8 sm:space-y-12">
            {learningJourney.map((milestone, idx) => {
              const IconComp = milestoneIcons[idx % milestoneIcons.length];
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={milestone.step}
                  className={`flex flex-col lg:flex-row items-center gap-6 lg:gap-12 text-left ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  
                  {/* Card Content */}
                  <div className={`w-full lg:w-[calc(50%-3rem)] ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="p-7 rounded-3xl bg-white border border-[#E5E0D5] hover:border-zinc-400 hover:shadow-lg transition-all group">
                      
                      <div className={`flex items-center gap-2 mb-2 ${isEven ? 'lg:justify-end' : 'justify-start'}`}>
                        <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 font-bold">
                          Phase {milestone.step} &bull; {milestone.phase}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-zinc-900 group-hover:text-[#F59E0B] transition-colors mb-2">
                        {milestone.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-4">
                        {milestone.summary}
                      </p>

                      {/* Skills applied pills */}
                      <div className={`flex flex-wrap gap-1.5 ${isEven ? 'lg:justify-end' : 'justify-start'}`}>
                        {milestone.skillsApplied.map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#FAF8F5] text-zinc-700 border border-[#E5E0D5]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                  {/* Center Node / Icon Indicator */}
                  <div className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-white border-2 border-[#18181B] shadow-md flex items-center justify-center text-[#18181B]">
                    <IconComp className="w-5 h-5 text-[#F59E0B]" />
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden lg:block w-[calc(50%-3rem)]" />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
