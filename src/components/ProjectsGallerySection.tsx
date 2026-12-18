import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  portfolioData,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';

interface ProjectsGallerySectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'UI/UX Design', 'Web Dev', 'Robotics'];

export function ProjectsGallerySection({ onSelectProject }: ProjectsGallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(portfolioData.moreProjects, selectedCategory);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-16 py-16 sm:py-24 bg-[#F5F0E6] border-b-2 border-[#222222]"
      aria-labelledby="more-projects-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-bold text-[#F04438] mb-2">Selected Archive</p>
            <h2
              id="more-projects-heading"
              className="text-3xl sm:text-4xl text-[#1E1E1E] [text-wrap:balance]"
              style={{ fontFamily: 'var(--font-slab)' }}
            >
              More Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`px-4 py-2 text-sm font-bold border-2 border-[#222222] transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#1E1E1E] text-[#FFFDF9] shadow-[2px_2px_0px_#F04438] translate-x-[1px] translate-y-[1px]'
                      : 'bg-[#FFFDF9] text-[#1E1E1E] shadow-[4px_4px_0px_#222222] hover:bg-[#FDB022]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count Line */}
        <p
          className="text-xs font-bold text-[#1E1E1E]/75 mb-6 tabular-nums"
          data-testid="project-filter-count"
        >
          Showing {visibleProjects.length} of {portfolioData.moreProjects.length} projects ·{' '}
          {selectedCategory}
        </p>

        {/* Project Cards Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          data-testid="more-projects-grid"
        >
          {visibleProjects.map((project) => (
            <motion.article
              key={project.id}
              layout="position"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="brutal-card brutal-card-interactive flex flex-col overflow-hidden bg-[#FFFDF9]"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#222222] bg-[#E9E2D2]">
                {!failedImages[project.id] ? (
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(project.id)}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.04]"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
                    style={{ backgroundColor: project.accentColor }}
                  >
                    <span
                      className="text-xl text-[#1E1E1E]"
                      style={{ fontFamily: 'var(--font-slab)' }}
                    >
                      {project.title}
                    </span>
                  </div>
                )}

                {/* Crisp Corner Accent Bar */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-2.5 w-full border-b-2 border-[#222222]"
                  style={{ backgroundColor: project.accentColor }}
                />
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1E1E1E]/70 mb-2 tabular-nums">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>
                  <h3
                    className="text-xl text-[#1E1E1E] mb-2.5 leading-snug"
                    style={{ fontFamily: 'var(--font-slab)' }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#1E1E1E]/80 leading-relaxed mb-4">
                    {project.summary}
                  </p>
                  <p className="text-xs font-semibold text-[#1E1E1E]/70">
                    {project.stack.join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-[#222222]/15">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="brutal-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFFDF9] text-[#1E1E1E] text-sm font-bold hover:bg-[#52FF00] cursor-pointer"
                  >
                    <span>Inspect {project.title}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
