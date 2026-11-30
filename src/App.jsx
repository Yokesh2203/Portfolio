import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import ApproachSkills from './components/ApproachSkills';
import EducationCredentials from './components/EducationCredentials';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import { resumeData } from './data/resumeData';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="page-shell">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <Projects />
        <Experience />
        <ApproachSkills />
        <EducationCredentials />
        <Contact />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            &copy; {new Date().getFullYear()} {resumeData.personal.name}. Built with React &amp;
            Vite.
          </span>
          <span>{resumeData.personal.roles.join(' · ')}</span>
        </div>
      </footer>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
