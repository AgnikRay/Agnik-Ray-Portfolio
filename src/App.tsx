import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROJECTS, type ProjectRecord } from './data/projects';
import { HudNavbar } from './components/layout/HudNavbar';
import { HeroSection } from './components/sections/HeroSection';
import { HangarSection } from './components/sections/HangarSection';
import { SpecInspectorModal } from './components/sections/SpecInspectorModal';
import { HalSpotlight } from './components/sections/HalSpotlight';
import { TimelineSection } from './components/sections/TimelineSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ResumeFooter } from './components/sections/ResumeFooter';
import { PrintCv } from './components/sections/PrintCv';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleNavigateModal = useCallback((direction: 'prev' | 'next') => {
    setSelectedProject((current) => {
      if (!current) return null;
      const idx = PROJECTS.findIndex((p) => p.id === current.id);
      if (idx === -1) return current;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % PROJECTS.length
          : (idx - 1 + PROJECTS.length) % PROJECTS.length;
      return PROJECTS[nextIdx];
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="no-print min-h-screen bg-carbon-950 text-[#f3efe6]">
        <HudNavbar />
        <main>
          <HeroSection />
          <HangarSection onSelectProject={setSelectedProject} />
          <HalSpotlight />
          <TimelineSection />
          <SkillsSection />
        </main>
        <ResumeFooter />
        <SpecInspectorModal
          project={selectedProject}
          onClose={handleCloseModal}
          onNavigate={handleNavigateModal}
        />
      </div>
      <PrintCv />
    </MotionConfig>
  );
}

export default App;
