import React, { useState, useRef } from 'react';
import { 
  X, 
  Printer, 
  Edit3, 
  Check, 
  RotateCcw,
  Info
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const resumeRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const { personal, education } = PORTFOLIO_DATA;

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    if (window.confirm("Revert all edits back to the original resume data?")) {
      setResetKey(prev => prev + 1);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-[#27272A] rounded-2xl max-w-4xl w-full max-h-[96vh] flex flex-col shadow-2xl border border-zinc-700 relative text-left overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Control Bar */}
        <div className="bg-zinc-900 text-white px-5 sm:px-7 py-3 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0 print:hidden">
          
          <div className="flex items-center gap-2.5">
            <span className="font-serif text-base sm:text-lg font-bold text-white">
              One-Page Curriculum Vitae
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#F59E0B] text-zinc-950 font-extrabold">
              1-Page ATS Ready
            </span>
            {isEditing && (
              <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded animate-pulse">
                Live Edit Mode Active
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Live Edit Toggle */}
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                isEditing 
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm' 
                  : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700'
              }`}
              title="Click to edit any text directly on the resume"
            >
              {isEditing ? <Check className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" />}
              <span>{isEditing ? 'Done Editing' : 'Edit Text In-Place'}</span>
            </button>

            {isEditing && (
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs border border-zinc-700 transition"
                title="Reset edits to original profile data"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}

            {/* Print / Save as PDF */}
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-zinc-950 text-xs font-bold transition shadow-xs"
              title="Print or save as 1-page PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="w-7 h-7 rounded-full bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 flex items-center justify-center transition ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Edit Helper Banner */}
        {isEditing && (
          <div className="bg-amber-950/60 border-b border-amber-800/60 px-5 py-2 text-xs text-amber-200 flex items-center gap-2 print:hidden shrink-0">
            <Info className="w-4 h-4 text-[#F59E0B] shrink-0" />
            <span>
              <strong>Editable Mode:</strong> Click any section, title, bullet, phone number, or email below to edit directly. When finished, click <strong>"Print / Save as PDF"</strong> to export!
            </span>
          </div>
        )}

        {/* Scrollable Container with Pristine One-Page A4 Sheet */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-6 bg-[#3F3F46] flex justify-center">
          
          {/* Printable 1-Page Document Container */}
          <div
            key={resetKey}
            ref={resumeRef}
            id="printable-one-page-resume"
            contentEditable={isEditing}
            suppressContentEditableWarning={true}
            className={`w-full max-w-[210mm] min-h-[297mm] bg-white text-zinc-900 p-8 sm:p-10 shadow-2xl relative transition-all text-left font-sans select-text ${
              isEditing ? 'outline-2 outline-dashed outline-[#F59E0B]/70' : ''
            }`}
            style={{
              fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
              lineHeight: 1.35
            }}
          >
            {/* Header: Name & Contact Details */}
            <div className="border-b-2 border-zinc-900 pb-3 mb-3 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 uppercase">
                  {personal.name}
                </h1>
                <span className="text-[11px] font-mono font-bold text-zinc-600 tracking-wider">
                  B.E. Computer Science (AI &amp; ML) &bull; Class of 2028
                </span>
              </div>

              <p className="text-xs font-semibold text-zinc-700 uppercase tracking-widest mt-0.5">
                AI &amp; ML Student &bull; Aspiring AI Engineer &bull; Software Developer
              </p>

              {/* Contact & Social Links Strip */}
              <div className="flex flex-wrap items-center justify-start gap-x-4 gap-y-1 text-[11px] text-zinc-600 mt-2 font-sans">
                <span>📍 {personal.location}</span>
                <span>•</span>
                <span>📧 {personal.emailPlaceholder}</span>
                <span>•</span>
                <span>📱 +91 [Enter Phone Number]</span>
                <span>•</span>
                <span>🔗 linkedin.com/in/c-monish-reddy</span>
                <span>•</span>
                <span>💻 github.com/monishreddy48</span>
              </div>
            </div>

            {/* Summary */}
            <div className="mb-3">
              <h2 className="text-[11px] font-mono uppercase tracking-widest font-extrabold text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
                Executive Profile
              </h2>
              <p className="text-[11.5px] text-zinc-800 leading-snug">
                Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at NCET Bengaluru. Passionate about engineering intelligent software, training computer vision models, and building scalable full-stack applications with Python, Flask, and relational databases. Recognized student leader with a strong drive for learning by building.
              </p>
            </div>

            {/* Education */}
            <div className="mb-3">
              <h2 className="text-[11px] font-mono uppercase tracking-widest font-extrabold text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
                Education
              </h2>
              <div className="flex justify-between items-baseline text-xs">
                <div>
                  <span className="font-bold text-zinc-950">{education.institution}</span>
                  <span className="text-zinc-600 text-[11px]"> — {education.location}</span>
                </div>
                <span className="font-mono text-[11px] font-semibold text-zinc-600">{education.period} (Expected)</span>
              </div>
              <div className="flex justify-between items-baseline text-[11.5px] mt-0.5">
                <span className="font-medium text-zinc-800">{education.degree}</span>
                <span className="text-[10.5px] text-zinc-500 font-mono">Affiliated to VTU Belagavi</span>
              </div>
              <p className="text-[10.5px] text-zinc-600 mt-0.5">
                <strong>Key Coursework:</strong> Data Structures &amp; Algorithms, Object-Oriented Design (Java/Python), Database Management Systems (MySQL), Machine Learning Fundamentals, Computer Networks.
              </p>
            </div>

            {/* Technical Skills */}
            <div className="mb-3">
              <h2 className="text-[11px] font-mono uppercase tracking-widest font-extrabold text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
                Technical Competencies
              </h2>
              <div className="space-y-0.5 text-[11px] text-zinc-800">
                <p>
                  <strong className="text-zinc-950 font-semibold">Programming Languages:</strong> Python, C, Java, SQL
                </p>
                <p>
                  <strong className="text-zinc-950 font-semibold">AI &amp; Machine Learning:</strong> ML &amp; Deep Learning Fundamentals, Computer Vision (OpenCV), Generative AI, LangChain, Groq API, Data Science Fundamentals
                </p>
                <p>
                  <strong className="text-zinc-950 font-semibold">Web Development &amp; Frameworks:</strong> Flask, Streamlit, HTML5, CSS3, JavaScript
                </p>
                <p>
                  <strong className="text-zinc-950 font-semibold">Databases &amp; Developer Tools:</strong> MySQL (Relational Schema Design), NoSQL, Git, GitHub, VS Code
                </p>
              </div>
            </div>

            {/* Featured Projects */}
            <div className="mb-3">
              <h2 className="text-[11px] font-mono uppercase tracking-widest font-extrabold text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
                Featured Projects
              </h2>

              <div className="space-y-2">
                {/* Project 1 */}
                <div>
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="font-bold text-zinc-950">
                      Zero Hunger Mission <span className="font-normal text-zinc-600 text-[11px]">| Python, Flask, MySQL, HTML, CSS, JavaScript</span>
                    </span>
                    <a href="https://github.com/monishreddy48/zero-hunger-mission" className="text-[10px] font-mono font-bold text-zinc-800 underline">
                      github.com/monishreddy48/zero-hunger-mission
                    </a>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-[11px] text-zinc-700 leading-tight space-y-0.5 mt-0.5">
                    <li>Engineered a centralized food redistribution platform connecting restaurants with verified community NGOs to distribute surplus edible meals.</li>
                    <li>Designed normalized MySQL database schema for inventory logging, expiry windows, and role-based donor vs. distributor views.</li>
                  </ul>
                </div>

                {/* Project 2 */}
                <div>
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="font-bold text-zinc-950">
                      Hospital Management System <span className="font-normal text-zinc-600 text-[11px]">| Python, Flask, MySQL</span>
                    </span>
                    <a href="https://github.com/monishreddy48/hospital_managment_system" className="text-[10px] font-mono font-bold text-zinc-800 underline">
                      github.com/monishreddy48/hospital_managment_system
                    </a>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-[11px] text-zinc-700 leading-tight space-y-0.5 mt-0.5">
                    <li>Architected clinical record management software centralizing patient admissions, doctor appointments, diagnosis history, and billing.</li>
                    <li>Implemented referential integrity constraints preventing appointment collision and structured query optimization for reporting.</li>
                  </ul>
                </div>

                {/* Project 3 */}
                <div>
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="font-bold text-zinc-950">
                      Real-Time Object Detection <span className="font-normal text-zinc-600 text-[11px]">| Python, OpenCV, Computer Vision [Active Development]</span>
                    </span>
                    <span className="text-[10px] font-mono text-amber-800 font-semibold">github.com/monishreddy48</span>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-[11px] text-zinc-700 leading-tight space-y-0.5 mt-0.5">
                    <li>Constructing real-time video stream capture loop with frame resizing, color transformations, and bounding box visualization.</li>
                    <li>Benchmarking detection latency, frame rate trade-offs, and threshold filters across variable lighting environments.</li>
                  </ul>
                </div>

                {/* Project 4 */}
                <div>
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="font-bold text-zinc-950">
                      JARVIS – Personal AI Assistant <span className="font-normal text-zinc-600 text-[11px]">| Python, Streamlit, LangChain, Groq API</span>
                    </span>
                    <span className="text-[10px] font-mono text-zinc-700 font-semibold">github.com/monishreddy48</span>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-[11px] text-zinc-700 leading-tight space-y-0.5 mt-0.5">
                    <li>Integrated Groq API's ultra-low latency inference engine with LangChain memory orchestration for interactive context retention.</li>
                    <li>Developed responsive conversational interface in Streamlit supporting prompt directives and dynamic query resolution.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Leadership & Activities */}
            <div className="mb-3">
              <h2 className="text-[11px] font-mono uppercase tracking-widest font-extrabold text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
                Leadership &amp; Technical Activities
              </h2>
              <div className="space-y-1.5 text-[11px]">
                <div>
                  <div className="flex justify-between font-semibold text-zinc-900">
                    <span>Google Student Ambassador &bull; NCET Campus</span>
                    <span className="font-mono text-[10.5px] text-zinc-600 font-normal">Active Engagement</span>
                  </div>
                  <p className="text-zinc-700 leading-tight">
                    Advocating peer learning on Google developer technologies, Google Cloud, and practical AI tooling across undergraduate cohorts.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between font-semibold text-zinc-900">
                    <span>Team Leader &bull; SAMSHODHANA (VTU VRIF Initiative)</span>
                    <span className="font-mono text-[10.5px] text-zinc-600 font-normal">Research Initiative</span>
                  </div>
                  <p className="text-zinc-700 leading-tight">
                    Leading a dedicated 5-member engineering team under Visvesvaraya Technological University Research and Innovation Foundation.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between font-semibold text-zinc-900">
                    <span>Technical Training &bull; Torii Minds &amp; Technical Hub</span>
                    <span className="font-mono text-[10.5px] text-zinc-600 font-normal">Advanced Program</span>
                  </div>
                  <p className="text-zinc-700 leading-tight">
                    Completing immersive enterprise software development and algorithmic problem solving under expert mentor guidance.
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications & Badges */}
            <div>
              <h2 className="text-[11px] font-mono uppercase tracking-widest font-extrabold text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
                Certifications &amp; Credentials
              </h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[11px] text-zinc-800">
                <p>• <strong>Oracle Technical Credential</strong> — Oracle Learning Track</p>
                <p>• <strong>Red Hat Certified Badge</strong> — Enterprise Linux &amp; Software</p>
                <p>• <strong>Cisco Networking Academy Badge</strong> — Computational Logic &amp; Networks</p>
                <p>• <strong>SAMSHODHANA Recognition</strong> — VTU Research &amp; Innovation Foundation</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
