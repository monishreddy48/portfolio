import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  Download, 
  Mail, 
  Check, 
  MapPin
} from 'lucide-react';
import { LinkedInIcon, GitHubIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { personal, heroMetrics } = PORTFOLIO_DATA;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.emailPlaceholder);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[95vh] lg:min-h-screen pt-24 sm:pt-28 pb-0 flex flex-col justify-between overflow-hidden bg-[#F7F5F0]"
    >
      {/* 1. Oversized Editorial Typographic Watermark (Exact Match to Reference Screenshot) */}
      <div 
        aria-hidden="true" 
        className="absolute top-16 sm:top-14 left-0 right-0 pointer-events-none select-none overflow-hidden z-0"
      >
        <span className="font-serif font-black text-[17vw] sm:text-[15vw] tracking-tight text-[#18181B]/[0.038] whitespace-nowrap block leading-none pl-4 sm:pl-10">
          {personal.name}
        </span>
      </div>

      {/* 2. Main Launch Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center pt-2 sm:pt-6 pb-6 lg:pb-0">
          
          {/* LEFT SIDE: Name, Title, Socials, CTA, Quote */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Status / Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#E4DFD5] shadow-2xs text-xs font-medium text-zinc-700 w-fit mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{personal.statusBadge}</span>
              <span className="text-zinc-300">&bull;</span>
              <span className="text-zinc-500 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-zinc-400" /> Bengaluru
              </span>
            </div>

            {/* Prominent Serif Name (Exact Bodoni / Playfair Typography from Reference) */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold text-[#18181B] tracking-[-0.03em] leading-[1.02]">
              {personal.name}
            </h1>

            {/* Subtitle: Tracked Uppercase */}
            <p className="mt-3 text-xs sm:text-sm font-semibold tracking-[0.24em] text-[#71717A] uppercase font-sans">
              AI &amp; ML STUDENT &nbsp;|&nbsp; ASPIRING AI ENGINEER &amp; SOFTWARE DEVELOPER
            </p>

            {/* Social Icons Row (Matching in, f, insta, yt, oracle row) */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-6">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-full bg-white/90 border border-[#E4DFD5] text-zinc-800 hover:text-white hover:bg-zinc-950 hover:border-zinc-950 shadow-2xs flex items-center justify-center transition"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-full bg-white/90 border border-[#E4DFD5] text-zinc-800 hover:text-white hover:bg-zinc-950 hover:border-zinc-950 shadow-2xs flex items-center justify-center transition"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>

              <button
                onClick={handleCopyEmail}
                title="Copy contact email placeholder"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-[#E4DFD5] text-xs font-mono text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 shadow-2xs transition"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Mail className="w-3.5 h-3.5 text-zinc-400" />}
                <span>{copiedEmail ? 'Copied Email!' : personal.emailPlaceholder}</span>
                {!personal.isEmailConfirmed && (
                  <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded font-sans font-semibold">
                    [Edit]
                  </span>
                )}
              </button>

              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#18181B] text-zinc-200 tracking-wider uppercase font-mono">
                NCET &bull; VTU
              </span>
            </div>

            {/* CTA Buttons Row: Golden Button + Let's Connect */}
            <div className="flex flex-wrap items-center gap-3.5 mt-7">
              {/* Golden Yellow Accent CTA (Matching DOWNLOAD PROFILE button in screenshot) */}
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 bg-[#F59E0B] hover:bg-[#EAA228] text-zinc-950 font-bold px-6 sm:px-7 py-3 rounded-full shadow-lg shadow-amber-500/25 active:scale-95 transition-all text-xs sm:text-sm tracking-wider uppercase"
              >
                <div className="w-5 h-5 rounded-full bg-zinc-950/20 flex items-center justify-center">
                  <Download className="w-3 h-3 text-zinc-950 transition-transform group-hover:translate-y-0.5" />
                </div>
                <span>EXPLORE MY WORK</span>
                <span className="bg-zinc-950 text-white px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-normal">
                  PDF
                </span>
              </a>

              {/* Let's Connect Pill */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-white/95 hover:bg-zinc-900 hover:text-white text-zinc-800 font-semibold px-5 py-3 rounded-full border border-[#E4DFD5] shadow-xs active:scale-95 transition-all text-xs sm:text-sm"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              {/* View CV link */}
              <button
                onClick={onOpenResume}
                className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 underline underline-offset-4 transition py-2"
              >
                View Full CV
              </button>
            </div>

            {/* Quote Callout (Matching the reference layout) */}
            <div className="mt-8 pt-6 border-t border-[#E5E0D5] max-w-xl">
              <div className="flex items-start gap-3">
                <span 
                  aria-hidden="true" 
                  className="font-serif text-4xl sm:text-5xl text-zinc-900 leading-none select-none font-bold"
                >
                  “
                </span>
                <div>
                  <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-sans font-normal">
                    {personal.heroIntro}
                  </p>
                  <div className="mt-2 text-[11px] font-semibold text-zinc-500 tracking-wide">
                    <span>— {personal.name} &bull; NCET Bengaluru</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: User's Real Photograph */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-end relative">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg">
              
              {/* Subtle background glow */}
              <div 
                aria-hidden="true"
                className="absolute inset-0 bg-radial from-[#F59E0B]/10 via-transparent to-transparent rounded-full blur-3xl transform scale-95 translate-y-12 pointer-events-none"
              />

              {/* Main Portrait Frame with bottom gradient blend */}
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E5E0D5] bg-gradient-to-b from-white/60 via-[#F7F5F0]/80 to-[#F7F5F0] shadow-xl shadow-zinc-900/5">
                
                {/* Photo Element */}
                <img
                  src={personal.portraitUrl}
                  alt={personal.portraitAlt}
                  className="w-full h-auto object-cover object-top max-h-[500px] sm:max-h-[560px] transform transition-transform duration-700 ease-out hover:scale-[1.02]"
                  loading="eager"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('profile.jpg')) {
                      target.src = '/profile.jpg';
                    }
                  }}
                />

                {/* Soft bottom blend fading into the Impact bar below */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F7F5F0] via-[#F7F5F0]/70 to-transparent pointer-events-none" />

                {/* Floating Institutional Badge */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md border border-[#E4DFD5] rounded-xl p-2.5 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <div>
                      <p className="text-xs font-bold text-zinc-900 leading-tight">Monish Reddy</p>
                      <p className="text-[10px] text-zinc-500 font-sans">B.E. CSE (AI &amp; ML) &bull; NCET</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                    Grad 2028
                  </span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* 3. Bottom Bar: "Impact at a glance" (Exact Replica of Reference Screenshot) */}
      <div className="w-full border-t border-[#E5E0D5] bg-[#FAF8F5]/95 backdrop-blur-xs relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch">
          
          {/* Black Card: "— SINCE 2024 / Impact at a glance" */}
          <div className="bg-[#18181B] text-white p-6 sm:p-7 md:w-80 shrink-0 flex flex-col justify-center text-left">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-zinc-400 font-mono">
              — SINCE 2024
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
              Impact at a glance
            </h3>
          </div>

          {/* Metric Columns */}
          <div className="grid grid-cols-2 lg:grid-cols-4 flex-1 divide-y md:divide-y-0 md:divide-x divide-[#E5E0D5]">
            {heroMetrics.map((metric, idx) => (
              <div key={idx} className="p-5 sm:p-6 flex flex-col justify-center text-left bg-[#FAF8F5]">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight">
                    {metric.value}
                  </span>
                  {idx === 0 && (
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                  )}
                </div>
                <p className="text-xs sm:text-sm font-bold text-zinc-800 mt-1">
                  {metric.label}
                </p>
                <p className="text-[11px] text-zinc-500 font-sans mt-0.5">
                  {metric.subtext}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
};
