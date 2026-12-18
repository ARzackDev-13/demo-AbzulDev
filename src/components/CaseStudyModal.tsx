import { useEffect, useState } from 'react';
import {
  Check,
  ExternalLink,
  Github,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  portfolioData,
  type AmbienceMode,
  type PortfolioProject,
} from '../data/portfolioData';
import { formatPomodoroClock, getAmbiencePreset } from '../utils/portfolioLogic';

interface RuangFokusModalProps {
  isOpen: boolean;
  initialTab: 'overview' | 'demo';
  onClose: () => void;
}

const DEMO_MODES: AmbienceMode[] = ['Siang', 'Senja', 'Malam', 'Hujan'];

export function RuangFokusModal({
  isOpen,
  initialTab,
  onClose,
}: RuangFokusModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'demo'>(initialTab);
  const [demoAmbience, setDemoAmbience] = useState<AmbienceMode>('Malam');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [agendaItems, setAgendaItems] = useState([
    { id: '1', label: 'Finalize Ruang Fokus UI typography', done: true },
    { id: '2', label: 'Test Javanese Weton calendar calculation', done: false },
    { id: '3', label: 'Calibrate ESP32 ultrasonic rover loop', done: false },
  ]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!timerRunning || !isOpen) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, isOpen]);

  if (!isOpen) return null;

  const { featuredProject } = portfolioData;
  const preset = getAmbiencePreset(demoAmbience);

  const toggleAgendaItem = (id: string) => {
    setAgendaItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E1E1E]/75 backdrop-blur-xs"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ruang-fokus-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFDF9] border-2 border-[#222222] shadow-[8px_8px_0px_#222222]"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-[#0E172A] text-[#FFFDF9] px-5 sm:px-7 py-4 border-b-2 border-[#222222] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#FDE68A]">
              Case Study · {featuredProject.roles.join(' · ')}
            </p>
            <h3
              id="ruang-fokus-modal-title"
              className="text-xl sm:text-2xl text-[#FFFDF9] mt-0.5"
              style={{ fontFamily: 'var(--font-slab)' }}
            >
              {featuredProject.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Ruang Fokus case study modal"
            className="w-10 h-10 inline-flex items-center justify-center bg-[#FDB022] text-[#1E1E1E] border-2 border-[#222222] hover:bg-[#F04438] hover:text-[#FFFDF9] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-5 sm:px-7 py-3 bg-[#F5F0E6] border-b-2 border-[#222222] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2" role="tablist" aria-label="Case study views">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-1.5 text-sm font-bold border-2 border-[#222222] cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[#1E1E1E] text-[#FFFDF9]'
                  : 'bg-[#FFFDF9] text-[#1E1E1E] hover:bg-[#FDB022]'
              }`}
            >
              Case Study Breakdown
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'demo'}
              onClick={() => setActiveTab('demo')}
              className={`px-4 py-1.5 text-sm font-bold border-2 border-[#222222] cursor-pointer ${
                activeTab === 'demo'
                  ? 'bg-[#1E1E1E] text-[#FFFDF9]'
                  : 'bg-[#FFFDF9] text-[#1E1E1E] hover:bg-[#52FF00]'
              }`}
            >
              Interactive Mini Workspace
            </button>
          </div>

          <a
            href={featuredProject.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E1E1E] hover:text-[#F04438]"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>Repository</span>
          </a>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7">
          {activeTab === 'overview' ? (
            <div className="space-y-6">
              <div className="overflow-hidden border-2 border-[#222222] bg-[#0E172A]">
                <img
                  src={featuredProject.imageUrl}
                  alt={featuredProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[340px] object-cover"
                />
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {featuredProject.caseStudy.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-4 bg-[#F5F0E6] border-2 border-[#222222]"
                  >
                    <p className="text-xs font-bold text-[#1E1E1E]/70">{metric.label}</p>
                    <p
                      className="text-xl text-[#1E1E1E] mt-1 tabular-nums"
                      style={{ fontFamily: 'var(--font-slab)' }}
                    >
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-base font-extrabold text-[#1E1E1E] mb-2">
                    Concept &amp; Vision
                  </h4>
                  <p className="text-sm text-[#1E1E1E]/85 leading-relaxed mb-4">
                    {featuredProject.caseStudy.overview}
                  </p>
                  <h4 className="text-base font-extrabold text-[#1E1E1E] mb-2">
                    Design Challenge
                  </h4>
                  <p className="text-sm text-[#1E1E1E]/85 leading-relaxed">
                    {featuredProject.caseStudy.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-base font-extrabold text-[#1E1E1E] mb-2">
                    Visual &amp; UI Direction
                  </h4>
                  <p className="text-sm text-[#1E1E1E]/85 leading-relaxed mb-4">
                    {featuredProject.caseStudy.designDirection}
                  </p>
                  <h4 className="text-base font-extrabold text-[#1E1E1E] mb-2">
                    Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {featuredProject.caseStudy.architecture.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-[#1E1E1E]/85"
                      >
                        <span className="mt-1 w-2 h-2 bg-[#F04438] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            /* Interactive Mini Ruang Fokus Workspace Simulation */
            <div className="bg-[#0E172A] text-[#FFFDF9] border-2 border-[#222222] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAB308]/30">
                <div>
                  <p className="text-xs font-bold text-[#FDE68A]">
                    Ruang Fokus · Interactive Sandbox
                  </p>
                  <p className="text-sm text-slate-300 mt-0.5 tabular-nums">
                    {preset.timeLabel} · {preset.weatherLabel} · {preset.wetonLabel} (Neptu{' '}
                    {preset.neptu})
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {DEMO_MODES.map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setDemoAmbience(mode)}
                      className={`px-3 py-1 text-xs font-bold border border-[#EAB308]/40 cursor-pointer ${
                        demoAmbience === mode
                          ? 'bg-[#EAB308] text-[#0E172A]'
                          : 'bg-[#16223D] text-slate-200 hover:bg-[#1F3157]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Interactive Pomodoro Widget */}
                <div className="bg-[#16223D] border border-[#EAB308]/45 p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#FDE68A] tracking-wide">
                      Pomodoro Focus Timer
                    </p>
                    <p className="text-5xl font-extrabold text-[#FFFDF9] mt-3 tabular-nums tracking-tight">
                      {formatPomodoroClock(secondsLeft)}
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      Scene: {preset.mode} · Javanese Calendar: {preset.wetonLabel}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 mt-5">
                    <button
                      type="button"
                      onClick={() => setTimerRunning((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#EAB308] text-[#0E172A] text-xs font-extrabold hover:bg-[#52FF00] transition-colors cursor-pointer"
                    >
                      {timerRunning ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Pause Timer</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Start Focus</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setSecondsLeft(25 * 60);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0E172A] text-slate-200 border border-[#EAB308]/40 text-xs font-bold hover:text-[#FDE68A] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                {/* Interactive Daily Agenda Widget */}
                <div className="bg-[#16223D] border border-[#EAB308]/45 p-5">
                  <p className="text-xs font-bold text-[#FDE68A] tracking-wide mb-3">
                    Daily Agenda Checklist
                  </p>
                  <ul className="space-y-2.5">
                    {agendaItems.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => toggleAgendaItem(item.id)}
                          aria-pressed={item.done}
                          className="w-full text-left flex items-center gap-3 p-2.5 bg-[#0E172A]/80 border border-[#EAB308]/25 hover:border-[#EAB308] transition-colors cursor-pointer"
                        >
                          <span
                            className={`w-4 h-4 flex items-center justify-center border ${
                              item.done
                                ? 'bg-[#52FF00] border-[#52FF00] text-[#0E172A]'
                                : 'border-[#EAB308]'
                            }`}
                          >
                            {item.done && <Check className="w-3 h-3" strokeWidth={3} />}
                          </span>
                          <span
                            className={`text-xs sm:text-sm font-medium ${
                              item.done ? 'line-through text-slate-400' : 'text-slate-100'
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E1E1E]/75 backdrop-blur-xs"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFFDF9] border-2 border-[#222222] shadow-[8px_8px_0px_#222222]"
      >
        <div
          className="px-6 py-4 border-b-2 border-[#222222] flex items-center justify-between gap-4"
          style={{ backgroundColor: project.accentColor }}
        >
          <div>
            <p
              className={`text-xs font-bold ${
                project.accentColor === '#F04438' ? 'text-[#FFFDF9]/90' : 'text-[#1E1E1E]/80'
              }`}
            >
              {project.category} · {project.year}
            </p>
            <h3
              id="project-detail-title"
              className={`text-xl sm:text-2xl mt-0.5 ${
                project.accentColor === '#F04438' ? 'text-[#FFFDF9]' : 'text-[#1E1E1E]'
              }`}
              style={{ fontFamily: 'var(--font-slab)' }}
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} details`}
            className="w-10 h-10 inline-flex items-center justify-center bg-[#FFFDF9] text-[#1E1E1E] border-2 border-[#222222] hover:bg-[#1E1E1E] hover:text-[#FFFDF9] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="overflow-hidden border-2 border-[#222222] aspect-[16/10] bg-[#E9E2D2]">
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-base font-medium text-[#1E1E1E] leading-relaxed">
            {project.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-4 bg-[#F5F0E6] border-2 border-[#222222]">
              <h4 className="text-sm font-extrabold text-[#1E1E1E] mb-1.5">Problem</h4>
              <p className="text-sm text-[#1E1E1E]/80 leading-relaxed">{project.problem}</p>
            </div>
            <div className="p-4 bg-[#F5F0E6] border-2 border-[#222222]">
              <h4 className="text-sm font-extrabold text-[#1E1E1E] mb-1.5">Approach</h4>
              <p className="text-sm text-[#1E1E1E]/80 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-extrabold text-[#1E1E1E] mb-2">Key Deliverables</h4>
            <ul className="space-y-1.5">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#1E1E1E]/85">
                  <span className="mt-1.5 w-2 h-2 bg-[#1E1E1E] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t-2 border-[#222222]/15 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-bold text-[#1E1E1E]/75">
              {project.stack.join(' · ')}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="brutal-btn inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E1E1E] text-[#FFFDF9] text-xs font-bold hover:bg-[#F04438]"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Project Repo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
