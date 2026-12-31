import React, { useState } from 'react';
import { HeroSection } from '@/components/hero/HeroSection';
import { DigitalTwinPresenter } from '@/components/digital-twin/DigitalTwinPresenter';
import { AboutSection } from '@/components/about/AboutSection';
import { ExpertiseSection } from '@/components/expertise/ExpertiseSection';
import { ProjectsSection } from '@/components/projects/ProjectsSection';
import { AILabSection } from '@/components/ai-lab/AILabSection';
import { ExperienceSection } from '@/components/experience/ExperienceSection';
import { ContactSection } from '@/components/contact/ContactSection';
import { ProjectItem } from '@/types/portfolio';

export const Home: React.FC = () => {
  const [presentedProject, setPresentedProject] = useState<ProjectItem | null>(null);

  const handlePresentProject = (project: ProjectItem) => {
    setPresentedProject(project);
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <HeroSection
        digitalTwinSlot={
          <DigitalTwinPresenter
            externalProject={presentedProject}
            onClearExternalProject={() => setPresentedProject(null)}
          />
        }
      />
      <AboutSection />
      <ExpertiseSection />
      <ProjectsSection onPresentProject={handlePresentProject} />
      <AILabSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
};
