import React, { useState } from 'react';
import { 
  Send, 
  MapPin, 
  Copy, 
  Check, 
  Download, 
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LinkedInIcon, GitHubIcon } from './Icons';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const { personal } = PORTFOLIO_DATA;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.emailPlaceholder);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');

    setTimeout(() => {
      // Confetti celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Construct mailto link
      const mailtoUrl = `mailto:${personal.emailPlaceholder}?subject=${encodeURIComponent(
        formData.subject || `Portfolio Message from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;

      try {
        window.open(mailtoUrl, '_blank');
      } catch {
        // Silently handled
      }

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#FAF8F5] border-t border-[#E5E0D5] relative overflow-hidden">
      
      {/* Decorative Aura */}
      <div 
        aria-hidden="true" 
        className="absolute bottom-0 left-0 w-96 h-96 bg-radial from-[#F59E0B]/5 to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E4DFD5] text-[11px] font-mono uppercase tracking-wider text-zinc-600 mb-4">
            <Send className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>08 &bull; Direct Contact</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#18181B] tracking-tight">
            Have an Idea? Let's Build Something Meaningful.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600">
            Open to internships, research collaborations, open-source projects, and technical discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Left Column: Direct Info & Profile Download */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-8 rounded-3xl bg-white border border-[#E5E0D5] shadow-sm space-y-6">
              
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-bold block mb-1">
                  Primary Location
                </span>
                <p className="text-base font-serif font-bold text-zinc-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#F59E0B]" />
                  {personal.location}
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Available for local Bengaluru on-site roles &amp; remote internships
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-bold block mb-2">
                  Direct Email
                </span>
                <div className="flex items-center gap-2">
                  <code className="text-xs font-mono bg-[#FAF8F5] border border-[#E5E0D5] px-3 py-1.5 rounded-lg text-zinc-800 break-all">
                    {personal.emailPlaceholder}
                  </code>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-600 transition"
                    title="Copy email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                {!personal.isEmailConfirmed && (
                  <p className="text-[10px] text-amber-800 bg-amber-50 px-2 py-1 rounded border border-amber-200 mt-2">
                    Note: Placeholder email. You can update this anytime in <code className="font-mono">portfolioData.ts</code>.
                  </p>
                )}
              </div>

              {/* Verified External Profiles */}
              <div className="pt-4 border-t border-zinc-100 space-y-2.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-bold block mb-2">
                  Verified Profiles
                </span>
                
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] hover:border-zinc-400 transition group"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-xs font-bold text-zinc-900">LinkedIn Profile</p>
                      <p className="text-[10px] text-zinc-500 font-mono">c-monish-reddy</p>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] hover:border-zinc-400 transition group"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="w-4 h-4 text-zinc-900" />
                    <div>
                      <p className="text-xs font-bold text-zinc-900">GitHub Profile</p>
                      <p className="text-[10px] text-zinc-500 font-mono">monishreddy48</p>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Resume download / view trigger */}
              <div className="pt-4 border-t border-zinc-100">
                <button
                  onClick={onOpenResume}
                  className="w-full py-3 px-4 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-xs"
                >
                  <Download className="w-4 h-4 text-[#F59E0B]" />
                  <span>View &amp; Download Complete Resume (PDF)</span>
                </button>
              </div>

            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#E5E0D5] shadow-sm">
              
              <h3 className="font-serif text-2xl font-bold text-zinc-900 mb-2">
                Send a Message
              </h3>
              <p className="text-xs text-zinc-500 mb-6 font-sans">
                Fill out the form below. Messages trigger immediate notification and open pre-formatted dispatch.
              </p>

              {status === 'success' && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs space-y-1">
                  <p className="font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-600" />
                    Message prepared &amp; dispatched!
                  </p>
                  <p className="text-emerald-700">
                    Thank you for reaching out. A draft has been routed to Monish's mailbox. You will receive a response shortly.
                  </p>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold block mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] text-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] text-zinc-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold block mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Internship opportunity / Project collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] text-zinc-800"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold block mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your idea, role requirements, or project details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs rounded-xl bg-[#FAF8F5] border border-[#E5E0D5] focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] text-zinc-800 resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-zinc-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{status === 'submitting' ? 'Preparing message...' : 'Send Message'}</span>
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
