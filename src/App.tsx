import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { DigitalMarketingSection } from './components/DigitalMarketingSection';
import { Footer } from './components/Footer';
import { GraphicDesignSection } from './components/GraphicDesignSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { VideoEditingSection } from './components/VideoEditingSection';
import type { ProjectItem } from './data/projects';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F5F7]">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AboutSection />
        <DigitalMarketingSection onSelectProject={setSelectedProject} />
        <GraphicDesignSection onSelectProject={setSelectedProject} />
        <VideoEditingSection onSelectProject={setSelectedProject} />
        <SkillsSection />
        <CertificationsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
