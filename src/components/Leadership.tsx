import React from 'react';
import { 
  Award, 
  CheckCircle2, 
  Edit3
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Leadership: React.FC = () => {
  const { leadership } = PORTFOLIO_DATA;

  return (
    <section id="leadership" className="py-24 sm:py-32 bg-[#FAF8F5] border-t border-[#E5E0D5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4DFD5] text-[11px] font-mono uppercase tracking-wider text-zinc-600 mb-4">
            <Award className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>05 &bull; Technical Initiatives &amp; Leadership</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#18181B] tracking-tight">
            Leadership, community advocacy &amp; team coordination.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600">
            Active roles driving peer learning, coordinating research cohorts, and building technical readiness.
          </p>
        </div>

        {/* Leadership Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          {leadership.map((item) => {
            const isTemplate = item.isEditableTemplate;

            return (
              <div
                key={item.id}
                className={`p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                  isTemplate 
                    ? 'bg-white/80 border-dashed border-[#F59E0B]/60 shadow-2xs hover:border-[#F59E0B]' 
                    : 'bg-white border-[#E5E0D5] shadow-sm hover:border-zinc-400 hover:shadow-md'
                }`}
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-zinc-900 text-white font-bold">
                      {item.type}
                    </span>
                    {isTemplate && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold border border-amber-200">
                        <Edit3 className="w-3 h-3" />
                        <span>Editable Entry</span>
                      </span>
                    )}
                  </div>

                  {/* Role & Organization */}
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-zinc-900 mb-1">
                    {item.role}
                  </h3>
                  <p className="text-xs font-semibold text-[#F59E0B] font-mono mb-2">
                    {item.organization}
                  </p>
                  <p className="text-[11px] font-mono text-zinc-400 mb-4">
                    {item.period}
                  </p>

                  <p className="text-xs text-zinc-600 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Responsibilities list */}
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold mb-2.5">
                      Key Responsibilities &amp; Focus:
                    </h4>
                    <ul className="space-y-2">
                      {item.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-zinc-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer status / edit note */}
                <div className="pt-6 mt-6 border-t border-zinc-100">
                  {isTemplate ? (
                    <div className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80 text-[11px] text-amber-800 font-sans">
                      <strong>Customizable:</strong> Update this block inside <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">portfolioData.ts</code> when you complete your next confirmed internship.
                    </div>
                  ) : (
                    <span className="text-[11px] font-medium text-emerald-700 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Confirmed Student Leadership
                    </span>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
