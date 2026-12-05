import React from 'react';
import { 
  GraduationCap, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Building2,
  Sparkles
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Education: React.FC = () => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="py-24 sm:py-32 bg-[#F7F5F0] border-t border-[#E5E0D5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4DFD5] text-[11px] font-mono uppercase tracking-wider text-zinc-600 mb-4">
            <GraduationCap className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>02 &bull; Formal Education</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#18181B] tracking-tight">
            Academic foundation in Artificial Intelligence &amp; Computing.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600">
            Current undergraduate degree program blending computational theory with applied AI development.
          </p>
        </div>

        {/* Education Timeline Card */}
        <div className="bg-white rounded-3xl border border-[#E5E0D5] p-8 sm:p-12 shadow-sm text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Institution info & timeline */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E5E0D5] pb-8 lg:pb-0 lg:pr-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 mb-4 font-mono">
                <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>{education.period} &bull; Expected Graduation 2028</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-900">
                {education.institution}
              </h3>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500 mt-2">
                <MapPin className="w-4 h-4 text-zinc-400" />
                <span>{education.location}</span>
              </div>

              <div className="mt-4 pt-4 border-t border-zinc-100">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-700">
                  <Building2 className="w-4 h-4 text-[#F59E0B]" />
                  <span>{education.affiliation}</span>
                </div>
                <p className="text-xs text-zinc-500 mt-1">
                  Autonomous Institution under Government of Karnataka statutory guidelines.
                </p>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5]">
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Standing: Current Undergraduate Student</span>
                </div>
                <p className="text-[11px] text-zinc-500 mt-1 italic">
                  {education.note}
                </p>
              </div>
            </div>

            {/* Right: Degree & Core Curriculum */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold block mb-1">
                  Degree Program
                </span>
                <h4 className="font-serif text-xl sm:text-2xl font-bold text-zinc-900 leading-snug">
                  {education.degree}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-600 mt-2">
                  Specialized engineering curriculum integrating core computer science paradigms with advanced machine learning, neural networks, mathematical modeling, and real-time intelligent software architectures.
                </p>
              </div>

              {/* Coursework Tags */}
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold block mb-3">
                  Core Foundations &amp; Active Curriculum
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {education.coursework.map((course, idx) => (
                    <div 
                      key={idx}
                      className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] flex items-center gap-3 hover:border-zinc-400 transition"
                    >
                      <div className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                      <span className="text-xs font-semibold text-zinc-800">{course}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Academic Highlights */}
              <div className="pt-4 border-t border-zinc-100 flex flex-wrap items-center gap-4 text-xs text-zinc-500">
                <span className="flex items-center gap-1.5 font-medium text-zinc-700">
                  <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                  Active Technical Student Initiatives
                </span>
                <span className="text-zinc-300">&bull;</span>
                <span>Team Leader @ SAMSHODHANA (VTU VRIF)</span>
                <span className="text-zinc-300">&bull;</span>
                <span>Google Student Ambassador</span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
