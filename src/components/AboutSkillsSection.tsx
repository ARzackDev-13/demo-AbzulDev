import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Code2, Cpu, Palette } from 'lucide-react';
import { portfolioData, type SkillPillar } from '../data/portfolioData';

function PillarIcon({ id }: { id: string }) {
  if (id === 'ui-ux') return <Palette className="w-6 h-6 text-[#1E1E1E]" aria-hidden="true" />;
  if (id === 'web-dev') return <Code2 className="w-6 h-6 text-[#FFFDF9]" aria-hidden="true" />;
  return <Cpu className="w-6 h-6 text-[#1E1E1E]" aria-hidden="true" />;
}

export function AboutSkillsSection() {
  const [activePillarId, setActivePillarId] = useState<string>(portfolioData.skillPillars[0].id);
  const [aboutImgError, setAboutImgError] = useState(false);

  const { profile, skillPillars } = portfolioData;

  return (
    <section
      id="about"
      className="scroll-mt-16 py-16 sm:py-24 bg-[#F5F0E6] border-b-2 border-[#222222]"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial About Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16">
          {/* Halftone Portrait Cutout Card */}
          <div className="lg:col-span-4 flex">
            <div className="brutal-card relative w-full min-h-[300px] sm:min-h-[340px] bg-[#FFFDF9] overflow-hidden flex items-end justify-center p-4">
              <div
                aria-hidden="true"
                className="absolute inset-0 zine-grid-bg opacity-80"
              />
              {/* Accent Corner Block */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-24 h-24 bg-[#FDB022] border-l-2 border-b-2 border-[#222222]"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-4 w-16 h-4 bg-[#52FF00] border-2 border-[#222222]"
              />
              {!aboutImgError ? (
                <img
                  src={profile.aboutPortraitUrl}
                  alt={profile.aboutPortraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setAboutImgError(true)}
                  className="relative z-10 w-full max-w-[290px] h-[290px] object-contain object-bottom drop-shadow-[4px_4px_0px_rgba(34,34,34,0.2)]"
                />
              ) : (
                <div className="relative z-10 my-auto text-center">
                  <p
                    className="text-2xl text-[#1E1E1E]"
                    style={{ fontFamily: 'var(--font-slab)' }}
                  >
                    {profile.fullName}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* About Copy */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <p className="text-sm font-bold tracking-wide text-[#F04438] mb-3">
              About &amp; Multidisciplinary Craft
            </p>
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#1E1E1E] mb-5 [text-wrap:balance]"
              style={{ fontFamily: 'var(--font-slab)' }}
            >
              Bridging bold visual interfaces, resilient web software, and hands-on robotics.
            </h2>
            <p className="text-lg sm:text-xl font-semibold text-[#1E1E1E] leading-relaxed mb-4 max-w-3xl">
              {profile.aboutLead}
            </p>
            <p className="text-base text-[#1E1E1E]/80 leading-relaxed max-w-3xl mb-6">
              {profile.aboutBody}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[#1E1E1E]/85 pt-4 border-t-2 border-[#222222]/15">
              <span>{profile.availability}</span>
              <span aria-hidden="true">·</span>
              <span>Based in {profile.location}</span>
              <span aria-hidden="true">·</span>
              <span>Design · Code · Hardware</span>
            </div>
          </div>
        </div>

        {/* 3 Interactive Neo-Brutalist Skill Cards */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-[#1E1E1E]/70">Core Disciplines</p>
            <h3
              className="text-2xl sm:text-3xl text-[#1E1E1E] mt-1"
              style={{ fontFamily: 'var(--font-slab)' }}
            >
              Three Pillars of Work
            </h3>
          </div>
          <p className="text-sm font-medium text-[#1E1E1E]/75">
            Select a pillar to inspect workflow capabilities and stack.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillPillars.map((pillar: SkillPillar) => {
            const isSelected = activePillarId === pillar.id;
            const isDarkHeaderText = pillar.accentName !== 'coral';

            return (
              <motion.article
                key={pillar.id}
                layout="position"
                className={`brutal-card brutal-card-interactive flex flex-col justify-between overflow-hidden ${
                  isSelected ? 'ring-2 ring-[#222222] ring-offset-2 ring-offset-[#F5F0E6]' : ''
                }`}
              >
                {/* Solid Accent Top Header Strip */}
                <div
                  className="px-6 py-4 border-b-2 border-[#222222] flex items-center justify-between gap-4"
                  style={{ backgroundColor: pillar.accentColor }}
                >
                  <div>
                    <p
                      className={`text-xs font-bold ${
                        isDarkHeaderText ? 'text-[#1E1E1E]/80' : 'text-[#FFFDF9]/90'
                      }`}
                    >
                      {pillar.shortLabel}
                    </p>
                    <h4
                      className={`text-xl sm:text-2xl mt-0.5 ${
                        isDarkHeaderText ? 'text-[#1E1E1E]' : 'text-[#FFFDF9]'
                      }`}
                      style={{ fontFamily: 'var(--font-slab)' }}
                    >
                      {pillar.title}
                    </h4>
                  </div>
                  <div
                    className={`w-11 h-11 border-2 border-[#222222] flex items-center justify-center shrink-0 ${
                      isDarkHeaderText ? 'bg-[#FFFDF9]' : 'bg-[#1E1E1E]'
                    }`}
                  >
                    <PillarIcon id={pillar.id} />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-sm font-bold text-[#1E1E1E] mb-2">{pillar.tagline}</p>
                    <p className="text-sm text-[#1E1E1E]/80 leading-relaxed mb-5">
                      {pillar.description}
                    </p>

                    <ul className="space-y-2">
                      {pillar.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-sm font-semibold text-[#1E1E1E]"
                        >
                          <span
                            className="mt-0.5 w-4 h-4 border border-[#222222] flex items-center justify-center shrink-0"
                            style={{ backgroundColor: pillar.accentColor }}
                          >
                            <Check
                              className={`w-3 h-3 ${
                                isDarkHeaderText ? 'text-[#1E1E1E]' : 'text-[#FFFDF9]'
                              }`}
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Toolkit Toggle / Focus Footer */}
                  <div className="pt-4 border-t-2 border-[#222222]/15">
                    <div className="text-xs font-semibold text-[#1E1E1E]/75 mb-3">
                      {pillar.tools.join(' · ')}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePillarId(pillar.id)}
                      aria-pressed={isSelected}
                      className={`w-full px-4 py-2 text-xs font-bold border-2 border-[#222222] transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1E1E1E] text-[#FFFDF9]'
                          : 'bg-[#F5F0E6] text-[#1E1E1E] hover:bg-[#FDB022]'
                      }`}
                    >
                      {isSelected ? 'Highlighted Discipline' : `Focus on ${pillar.title}`}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
