import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroPoster } from './components/HeroPoster';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { FeaturedProjectSection } from './components/FeaturedProjectSection';
import { ProjectsGallerySection } from './components/ProjectsGallerySection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { ProjectDetailModal, RuangFokusModal } from './components/CaseStudyModal';
import { CvModal } from './components/CvModal';
import type { PortfolioProject } from './data/portfolioData';

export default function App() {
  const [caseStudyState, setCaseStudyState] = useState<{
    open: boolean;
    tab: 'overview' | 'demo';
  }>({ open: false, tab: 'overview' });
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1E1E1E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#FDB022] focus:text-[#1E1E1E] focus:border-2 focus:border-[#222222] focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroPoster onOpenCv={() => setCvModalOpen(true)} />
        <AboutSkillsSection />
        <FeaturedProjectSection
          onOpenCaseStudy={(tab = 'overview') =>
            setCaseStudyState({ open: true, tab })
          }
        />
        <ProjectsGallerySection
          onSelectProject={(project) => setSelectedProject(project)}
        />
      </main>

      <ContactFooterSection />

      {/* Interactive Modals */}
      <RuangFokusModal
        isOpen={caseStudyState.open}
        initialTab={caseStudyState.tab}
        onClose={() => setCaseStudyState((prev) => ({ ...prev, open: false }))}
      />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
