import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Leadership } from './components/Leadership';
import { Certifications } from './components/Certifications';
import { LearningJourney } from './components/LearningJourney';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { QuickNavDrawer } from './components/QuickNavDrawer';

export function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isQuickNavOpen, setIsQuickNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#18181B] selection:bg-[#F59E0B]/20 selection:text-[#18181B] flex flex-col font-sans">
      {/* Floating Pill Navbar & Quick Nav Drawer Button */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenQuickMenu={() => setIsQuickNavOpen(true)}
      />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 00. Hero / Launch Page (Direct reference match) */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* 01. About Me & Personal Narrative */}
        <About />

        {/* 02. Formal Education (NCET B.E. AI & ML) */}
        <Education />

        {/* 03. Technical Competencies & Skills */}
        <Skills />

        {/* 04. Featured Projects Showcase */}
        <Projects />

        {/* 05. Experience, Leadership & Activities */}
        <Leadership />

        {/* 06. Certifications & Badges */}
        <Certifications />

        {/* 07. My Learning Progression */}
        <LearningJourney />

        {/* 08. Direct Contact & Collaboration */}
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Modal with Printable View */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Slide-over Quick Navigation Drawer */}
      <QuickNavDrawer
        isOpen={isQuickNavOpen}
        onClose={() => setIsQuickNavOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
      />
    </div>
  );
}

export default App;
