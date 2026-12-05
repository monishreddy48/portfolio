import React from 'react';
import { 
  Sparkles, 
  GraduationCap, 
  Brain, 
  Hammer, 
  Rocket, 
  CheckCircle2
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  const { personal, aboutPillars } = PORTFOLIO_DATA;

  const pillarIcons = [
    GraduationCap,
    Brain,
    Hammer,
    Rocket
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#FAF8F5] border-t border-[#E5E0D5] relative overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div 
        aria-hidden="true" 
        className="absolute top-0 right-0 w-96 h-96 bg-radial from-[#F59E0B]/5 to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4DFD5] text-[11px] font-mono uppercase tracking-wider text-zinc-600 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>01 &bull; Personal Narrative</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#18181B] tracking-tight">
            Curious by nature, driven by code &amp; emerging intelligence.
          </h2>
        </div>

        {/* Editorial Split: Story on Left, Core Pillars on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Narrative paragraphs & Philosophy */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="p-8 rounded-3xl bg-white border border-[#E5E0D5] shadow-sm relative">
              <span className="font-serif text-6xl text-[#F59E0B]/30 absolute top-4 right-6 font-bold select-none">
                “
              </span>
              <p className="text-base sm:text-lg text-zinc-800 leading-relaxed font-sans font-medium mb-5">
                {personal.aboutNarrative[0]}
              </p>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-5">
                {personal.aboutNarrative[1]}
              </p>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {personal.aboutNarrative[2]}
              </p>

              {/* Learning Philosophy Callout */}
              <div className="mt-8 pt-6 border-t border-[#E5E0D5]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F59E0B] font-mono">
                  <Hammer className="w-3.5 h-3.5" />
                  <span>Learning Philosophy</span>
                </div>
                <p className="mt-2 text-sm text-zinc-700 italic">
                  "{personal.learningPhilosophy}"
                </p>
              </div>
            </div>

            {/* Quick Facts Strip */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-[#E5E0D5]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">Location</span>
                <p className="text-sm font-bold text-zinc-900 mt-1">Bengaluru, Karnataka</p>
                <p className="text-xs text-zinc-500">India's Tech Capital</p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E5E0D5]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">Graduation</span>
                <p className="text-sm font-bold text-zinc-900 mt-1">Class of 2028</p>
                <p className="text-xs text-zinc-500">Undergraduate Degree</p>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Pillar Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutPillars.map((pillar, idx) => {
              const IconComponent = pillarIcons[idx % pillarIcons.length];
              return (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-[#E5E0D5] hover:border-zinc-400 transition-all duration-300 hover:shadow-md flex flex-col justify-between text-left group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#F7F5F0] border border-[#E5E0D5] flex items-center justify-center text-zinc-800 group-hover:bg-zinc-900 group-hover:text-[#F59E0B] transition-colors">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 border border-zinc-200">
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-zinc-900 mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#F59E0B] mb-2 font-mono">
                      {pillar.subtitle}
                    </p>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-zinc-100 flex items-center gap-1.5 text-[11px] font-semibold text-zinc-400 group-hover:text-zinc-900 transition-colors">
                    <span>Verified Academic Track</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
