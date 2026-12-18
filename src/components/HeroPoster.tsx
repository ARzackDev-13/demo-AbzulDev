import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileDown } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface HeroPosterProps {
  onOpenCv: () => void;
}

export function HeroPoster({ onOpenCv }: HeroPosterProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Math.max(-14, Math.min(14, relX * 22)),
      y: Math.max(-10, Math.min(10, relY * 16)),
    });
  };

  const handlePointerLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const { profile } = portfolioData;

  return (
    <section
      id="home"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#F5F0E6] border-b-2 border-[#222222]"
      aria-label="Hero Portfolio Poster"
    >
      {/* Sweeping Animated Wavy SVG Ribbons (Direct adaptation of Image 1) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 780"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full select-none"
      >
        {/* Coral Red Sweeping Ribbon */}
        <motion.path
          d="M -40 190 C 90 270, 120 350, 260 320 C 400 290, 410 470, 480 650 C 520 755, 650 720, 610 580 C 570 430, 810 490, 910 380 C 1020 260, 1140 140, 1340 -30"
          fill="none"
          stroke="#F04438"
          strokeWidth="34"
          strokeLinecap="round"
          initial={{ pathLength: 0.92, opacity: 0.9 }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Coral Red Upper Mid-Loop */}
        <motion.path
          d="M 730 145 C 820 120, 910 190, 835 280 C 765 365, 690 270, 740 200"
          fill="none"
          stroke="#F04438"
          strokeWidth="28"
          strokeLinecap="round"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Neon Lime Sweeping Ribbon */}
        <motion.path
          d="M 110 -20 C 170 120, 320 170, 430 280 C 540 390, 680 200, 795 300 C 890 380, 770 540, 960 560 C 1140 580, 1270 620, 1365 790"
          fill="none"
          stroke="#52FF00"
          strokeWidth="34"
          strokeLinecap="round"
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Main Poster Container */}
      <div className="relative z-10 max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 lg:pt-6 lg:pb-8 min-h-[calc(100vh-4rem)] flex flex-col justify-between">
        {/* DESKTOP LAYERED GRAPHIC POSTER (lg+) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:items-stretch relative flex-1 min-h-[600px]">
          {/* LEFT COLUMN: Massive "PORT" + Bottom-Left SKILL List */}
          <div className="col-span-5 relative z-10 flex flex-col justify-between py-2">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="select-none pt-1"
            >
              <span
                className="poster-word-port block text-[12rem] xl:text-[14.2rem] uppercase origin-top-left scale-y-[1.3] tracking-[-0.03em]"
                aria-hidden="true"
              >
                PORT
              </span>
            </motion.div>

            {/* Bottom-Left Editorial SKILL List (Direct from Image 1) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mt-12 pl-2 pb-2"
            >
              <p
                className="text-3xl xl:text-[2.2rem] text-[#1E1E1E] tracking-wide mb-2"
                style={{ fontFamily: 'var(--font-slab)' }}
              >
                SKILL
              </p>
              <ul className="space-y-1 text-lg xl:text-xl italic font-medium text-[#1E1E1E]">
                {profile.heroSkills.map((skill) => (
                  <li key={skill} className="leading-snug">
                    - {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* CENTERPIECE: Cutout Portrait overlapping between PORT and FOLIO (Waist-Up Crop like Image 1) */}
          <div className="col-span-3 relative z-20 flex items-end justify-center self-stretch pointer-events-none">
            <motion.div
              animate={{
                x: parallax.x,
                y: parallax.y,
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 18, mass: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="pointer-events-auto relative w-[430px] xl:w-[500px] h-[590px] xl:h-[630px] -mx-28 flex items-end justify-center overflow-hidden"
            >
              {!portraitFailed ? (
                <img
                  src={profile.heroPortraitUrl}
                  alt={profile.heroPortraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-[215%] max-w-none h-[168%] object-contain object-top translate-y-[32%] translate-x-[2%] drop-shadow-[0_16px_24px_rgba(30,30,30,0.34)] select-none"
                />
              ) : (
                <div className="w-full h-[460px] brutal-card flex flex-col items-center justify-center p-6 text-center bg-[#FFFDF9]">
                  <span
                    className="text-3xl text-[#F04438]"
                    style={{ fontFamily: 'var(--font-slab)' }}
                  >
                    ARYA RANDANI
                  </span>
                  <span className="mt-2 text-sm font-medium text-[#1E1E1E]/75">
                    Cutout Portrait Frame
                  </span>
                </div>
              )}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Stacked Yellow/Red Notched Ribbons + Massive "FOLIO" */}
          <div className="col-span-4 relative z-10 flex flex-col justify-between items-end py-1">
            {/* Stacked Notched Amber Ribbons: ARYA & RANDANI */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-start self-end mr-1"
            >
              <h1 className="sr-only">
                Arya Randani Portfolio — UI/UX Design, Web Developer, Robotics Engineer
              </h1>
              <div
                aria-hidden="true"
                className="ribbon-notch-left bg-[#FDB022] pl-10 pr-8 py-1.5 shadow-[4px_4px_0px_rgba(34,34,34,0.16)]"
              >
                <span
                  className="block text-[3.1rem] xl:text-[3.85rem] leading-[0.95] text-[#F04438] tracking-wide"
                  style={{ fontFamily: 'var(--font-slab)' }}
                >
                  {profile.firstName}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="ribbon-notch-right bg-[#FDB022] pl-5 pr-11 py-1.5 -mt-1.5 ml-3 shadow-[4px_4px_0px_rgba(34,34,34,0.16)]"
              >
                <span
                  className="block text-[3.1rem] xl:text-[3.85rem] leading-[0.95] text-[#F04438] tracking-wide"
                  style={{ fontFamily: 'var(--font-slab)' }}
                >
                  {profile.lastName}
                </span>
              </div>
            </motion.div>

            {/* Massive "FOLIO" in Charcoal + Coral Red Stroke */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="select-none mt-4 pb-6 pr-1"
            >
              <span
                className="poster-word-folio block text-[11.5rem] xl:text-[13.8rem] uppercase origin-bottom-right scale-y-[1.28] tracking-[-0.03em]"
                aria-hidden="true"
              >
                FOLIO
              </span>
            </motion.div>
          </div>
        </div>

        {/* MOBILE & TABLET RESPONSIVE POSTER STACK (< lg) */}
        <div className="lg:hidden flex flex-col items-center text-center pt-2 pb-6 gap-5">
          {/* Stacked Amber/Red Notched Ribbons */}
          <div className="flex flex-col items-center">
            <h1 className="sr-only">
              Arya Randani Portfolio — UI/UX Design, Web Developer, Robotics Engineer
            </h1>
            <div
              aria-hidden="true"
              className="ribbon-notch-left bg-[#FDB022] pl-8 pr-6 py-1"
            >
              <span
                className="block text-4xl sm:text-5xl leading-none text-[#F04438]"
                style={{ fontFamily: 'var(--font-slab)' }}
              >
                {profile.firstName}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="ribbon-notch-right bg-[#FDB022] pl-6 pr-9 py-1 -mt-1"
            >
              <span
                className="block text-4xl sm:text-5xl leading-none text-[#F04438]"
                style={{ fontFamily: 'var(--font-slab)' }}
              >
                {profile.lastName}
              </span>
            </div>
          </div>

          {/* Unified Split Stroked PORTFOLIO Lockup */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-2 select-none py-1"
          >
            <span className="poster-word-port text-[4.3rem] sm:text-[6.8rem] uppercase leading-none">
              PORT
            </span>
            <span className="poster-word-folio text-[4.3rem] sm:text-[6.8rem] uppercase leading-none">
              FOLIO
            </span>
          </div>

          {/* Framed Cutout Portrait */}
          <div className="relative w-64 sm:w-72 h-72 sm:h-80 brutal-card bg-[#FFFDF9] overflow-hidden flex items-end justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 zine-grid-bg opacity-70"
            />
            {!portraitFailed ? (
              <img
                src={profile.heroPortraitUrl}
                alt={profile.heroPortraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="relative z-10 w-[195%] max-w-none h-[160%] object-contain object-top translate-y-[26%] translate-x-[2%] drop-shadow-[0_10px_14px_rgba(30,30,30,0.28)]"
              />
            ) : (
              <span
                className="relative z-10 my-auto text-2xl text-[#F04438]"
                style={{ fontFamily: 'var(--font-slab)' }}
              >
                ARYA RANDANI
              </span>
            )}
          </div>

          {/* Clean SKILL Card on Mobile */}
          <div className="w-full max-w-sm brutal-card px-5 py-4 text-left">
            <p
              className="text-xl text-[#1E1E1E] mb-1.5"
              style={{ fontFamily: 'var(--font-slab)' }}
            >
              SKILL
            </p>
            <ul className="space-y-1 text-base italic font-medium text-[#1E1E1E]">
              {profile.heroSkills.map((skill) => (
                <li key={skill}>- {skill}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* BOTTOM CTA BAR & SCROLL INDICATOR */}
        <div className="relative z-20 pt-4 border-t-2 border-[#222222]/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="#projects"
              className="brutal-btn inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1E1E1E] text-[#FFFDF9] text-sm sm:text-base font-bold hover:bg-[#F04438] whitespace-nowrap"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenCv}
              className="brutal-btn inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FFFDF9] text-[#1E1E1E] text-sm sm:text-base font-bold hover:bg-[#FDB022] whitespace-nowrap cursor-pointer"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>Download CV</span>
            </button>
          </div>

          <a
            href="#about"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-[#1E1E1E] hover:text-[#F04438] transition-colors whitespace-nowrap"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border-2 border-[#222222] bg-[#52FF00]"
            >
              <ArrowDown className="w-4 h-4 text-[#1E1E1E]" aria-hidden="true" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
