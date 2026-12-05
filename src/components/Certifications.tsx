import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Award, 
  Building,
  Info
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { CertificationItem } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const { certifications } = PORTFOLIO_DATA;
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'Oracle':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Red Hat':
        return 'bg-red-50 text-red-800 border-red-200';
      case 'Cisco':
        return 'bg-sky-50 text-sky-800 border-sky-200';
      case 'VTU':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      default:
        return 'bg-zinc-50 text-zinc-800 border-zinc-200';
    }
  };

  return (
    <section id="certifications" className="py-24 sm:py-32 bg-[#F7F5F0] border-t border-[#E5E0D5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4DFD5] text-[11px] font-mono uppercase tracking-wider text-zinc-600 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>06 &bull; Verified Credentials &amp; Badges</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#18181B] tracking-tight">
            Certifications &amp; technical recognitions.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600">
            Validated credentials and institutional badges earned through academic coursework and technical assessments.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {certifications.map((cert) => {
            const badgeStyle = getBadgeColor(cert.badgeType);

            return (
              <div
                key={cert.id}
                className="p-6 rounded-3xl bg-white border border-[#E5E0D5] hover:border-zinc-400 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border font-bold ${badgeStyle}`}>
                      {cert.badgeType}
                    </span>
                    <Award className="w-4 h-4 text-zinc-300 group-hover:text-[#F59E0B] transition-colors" />
                  </div>

                  <h3 className="font-serif text-lg font-bold text-zinc-900 group-hover:text-[#F59E0B] transition-colors mb-1">
                    {cert.title}
                  </h3>
                  
                  <div className="flex items-center gap-1.5 text-xs text-zinc-600 font-medium mb-3">
                    <Building className="w-3 h-3 text-zinc-400" />
                    <span>{cert.organization}</span>
                  </div>

                  <p className="text-xs text-zinc-500 leading-relaxed font-sans mb-4">
                    {cert.notes}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{cert.issueDate}</span>
                  </div>

                  <button
                    onClick={() => setActiveCert(cert)}
                    className="text-[11px] font-mono text-zinc-400 hover:text-zinc-950 underline underline-offset-4"
                  >
                    Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Editable helper strip */}
        <div className="mt-12 p-4 rounded-2xl bg-white/70 border border-[#E5E0D5] text-left max-w-2xl">
          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 text-[#F59E0B] mt-0.5 shrink-0" />
            <p className="text-xs text-zinc-600">
              <strong className="text-zinc-900">Customizable credentials:</strong> Each entry supports credential IDs, verification URLs, and issuing organizations. Monish can paste verification URLs directly into <code className="bg-zinc-200/60 px-1 py-0.5 rounded font-mono">portfolioData.ts</code>.
            </p>
          </div>
        </div>

      </div>

      {/* Details Modal */}
      {activeCert && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/70 backdrop-blur-sm animate-in fade-in"
          onClick={() => setActiveCert(null)}
        >
          <div 
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-[#E5E0D5] shadow-2xl text-left space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-zinc-900 text-white font-bold">
                {activeCert.badgeType}
              </span>
              <button 
                onClick={() => setActiveCert(null)}
                className="text-xs text-zinc-400 hover:text-zinc-900"
              >
                Close &times;
              </button>
            </div>

            <h3 className="font-serif text-2xl font-bold text-zinc-900">
              {activeCert.title}
            </h3>

            <p className="text-xs font-semibold text-[#F59E0B] font-mono">
              Issuing Body: {activeCert.organization}
            </p>

            <p className="text-xs text-zinc-600 leading-relaxed">
              {activeCert.notes}
            </p>

            <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
              <span>Status: Verified Technical Badge</span>
              <span className="text-emerald-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Confirmed
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
