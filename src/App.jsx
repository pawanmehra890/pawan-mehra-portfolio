import ParticleField from './components/ParticleField';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import EducationCertsSection from './components/EducationCertsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#0b1120] via-[#0f172a] to-[#090d16] text-slate-100">
      <ParticleField />
      <Navbar />
      <main>
        <Hero />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationCertsSection />
        <ContactSection />
      </main>
      <footer className="relative z-10 border-t border-white/10 bg-[#090d16]/90 py-8 text-center backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p className="font-mono">
            © {new Date().getFullYear()} PAWAN MEHRA • Built with React.js, Tailwind CSS &amp; Framer Motion
          </p>
          <p className="font-mono text-cyan-300">Full Stack Engineer • Noida, India</p>
        </div>
      </footer>
    </div>
  );
}
