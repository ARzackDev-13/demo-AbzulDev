import { useState } from 'react';
import {
  CloudRain,
  ExternalLink,
  Eye,
  Github,
  Moon,
  Sun,
  Sunset,
} from 'lucide-react';
import { portfolioData, type AmbienceMode } from '../data/portfolioData';
import { getAmbiencePreset } from '../utils/portfolioLogic';

interface FeaturedProjectSectionProps {
  onOpenCaseStudy: (initialTab?: 'overview' | 'demo') => void;
}

const AMBIENCE_MODES: AmbienceMode[] = ['Siang', 'Senja', 'Malam', 'Hujan'];

function AmbienceIcon({ mode }: { mode: AmbienceMode }) {
  if (mode === 'Siang') return <Sun className="w-3.5 h-3.5" aria-hidden="true" />;
  if (mode === 'Senja') return <Sunset className="w-3.5 h-3.5" aria-hidden="true" />;
  if (mode === 'Hujan') return <CloudRain className="w-3.5 h-3.5" aria-hidden="true" />;
  return <Moon className="w-3.5 h-3.5" aria-hidden="true" />;
}

export function FeaturedProjectSection({ onOpenCaseStudy }: FeaturedProjectSectionProps) {
  const [ambience, setAmbience] = useState<AmbienceMode>('Malam');
  const [imgError, setImgError] = useState(false);

  const { featuredProject } = portfolioData;
  const preset = getAmbiencePreset(ambience);

  return (
    <section
      id="projects"
      className="scroll-mt-16 py-16 sm:py-24 bg-[#FFFDF9] border-b-2 border-[#222222]"
      aria-labelledby="featured-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-bold text-[#F04438] mb-2">
              {featuredProject.subtitle}
            </p>
            <h2
              id="featured-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.12] text-[#1E1E1E] [text-wrap:balance]"
              style={{ fontFamily: 'var(--font-slab)' }}
            >
              {featuredProject.title}
            </h2>
          </div>

          <div className="text-sm font-bold text-[#1E1E1E]/80 whitespace-nowrap">
            {featuredProject.roles.join(' · ')} · {featuredProject.year}
          </div>
        </div>

        {/* Wide Standout Showcase Card */}
        <div className="brutal-card bg-[#F5F0E6] overflow-hidden">
          {/* Top Retro-Modern Browser Frame */}
          <div className="bg-[#0E172A] border-b-2 border-[#222222]">
            {/* Browser Top Bar with Interactive Ambience Switcher */}
            <div className="px-4 sm:px-6 py-3 border-b border-[#EAB308]/30 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-3 h-3 rounded-full bg-[#F04438] border border-[#0E172A]" />
                  <span className="w-3 h-3 rounded-full bg-[#FDB022] border border-[#0E172A]" />
                  <span className="w-3 h-3 rounded-full bg-[#52FF00] border border-[#0E172A]" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#FDE68A] tracking-wide">
                  ruang-fokus.app
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-[#EAB308]/40">
                  /
                </span>
                <span className="hidden sm:inline text-xs font-medium text-slate-300 tabular-nums">
                  {preset.timeLabel} · {preset.weatherLabel} · {preset.wetonLabel} (Neptu{' '}
                  {preset.neptu})
                </span>
              </div>

              {/* Interactive Ambience Mode Selector */}
              <div
                className="flex items-center gap-1 bg-[#16223D] p-1 border border-[#EAB308]/35"
                role="group"
                aria-label="Preview Ruang Fokus ambience mode"
              >
                {AMBIENCE_MODES.map((mode) => {
                  const isActive = ambience === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setAmbience(mode)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#EAB308] text-[#0E172A]'
                          : 'text-slate-200 hover:bg-[#1E2E52]'
                      }`}
                    >
                      <AmbienceIcon mode={mode} />
                      <span>{mode}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Pixel-Art Workspace Preview Container */}
            <div className="relative group overflow-hidden aspect-[16/9] max-h-[540px] w-full bg-[#0B1221]">
              {!imgError ? (
                <>
                  <img
                    src={featuredProject.imageUrl}
                    alt={featuredProject.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  {/* Dynamic Ambience Tint Layer */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-colors duration-300 ${preset.overlayClass}`}
                  />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#FDE68A]">
                  <p className="text-2xl font-bold" style={{ fontFamily: 'var(--font-slab)' }}>
                    Ruang Fokus Workspace
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Midnight Navy &amp; Gold Pixel-Art Productivity Hub
                  </p>
                </div>
              )}

              {/* Subtle Bottom Contrast Scrim + Inspect CTA Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1221]/90 via-[#0B1221]/45 to-transparent p-4 sm:p-6 flex flex-wrap items-end justify-between gap-4">
                <div className="text-left">
                  <p className="text-xs font-semibold text-[#FDE68A] tabular-nums">
                    Active Scene: {preset.mode} · {preset.wetonLabel} · Neptu {preset.neptu}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#FFFDF9] mt-0.5">
                    Cozy pixel-art ambience synchronized with live local weather &amp; focus blocks
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCaseStudy('overview')}
                  className="brutal-btn inline-flex items-center gap-2 px-4 py-2.5 bg-[#FDB022] text-[#1E1E1E] text-sm font-extrabold hover:bg-[#52FF00] whitespace-nowrap cursor-pointer"
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>Inspect Case Study</span>
                </button>
              </div>
            </div>
          </div>

          {/* Project Description, Highlights & Action Row */}
          <div className="p-6 sm:p-8 lg:p-10 bg-[#FFFDF9]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Summary + Primary Actions */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-bold text-[#1E1E1E]/70 mb-2">
                    {featuredProject.roles.join(' · ')}
                  </p>
                  <p className="text-base sm:text-lg font-medium text-[#1E1E1E] leading-relaxed">
                    {featuredProject.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy('demo')}
                    className="brutal-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1E1E] text-[#FFFDF9] text-sm font-bold hover:bg-[#F04438] whitespace-nowrap cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </button>

                  <a
                    href={featuredProject.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="brutal-btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFDF9] text-[#1E1E1E] text-sm font-bold hover:bg-[#52FF00] whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>View Source</span>
                  </a>
                </div>
              </div>

              {/* Structured 6-Feature Highlight Grid */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {featuredProject.highlights.map((item, idx) => (
                  <div
                    key={item.title}
                    className="p-4 bg-[#F5F0E6] border-2 border-[#222222]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-sm font-extrabold text-[#1E1E1E]">{item.title}</h3>
                      <span className="text-xs font-bold text-[#F04438] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#1E1E1E]/80 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
