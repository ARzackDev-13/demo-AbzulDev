import type {
  AmbienceMode,
  FeaturedProject,
  PortfolioProject,
  ProjectCategory,
  SkillPillar,
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  projectType: 'UI/UX Design' | 'Web Development' | 'Robotics / IoT' | 'Full Collaboration';
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export interface AmbiencePreset {
  mode: AmbienceMode;
  timeLabel: string;
  weatherLabel: string;
  wetonLabel: string;
  neptu: number;
  overlayClass: string;
  accentHex: string;
}

export const AMBIENCE_PRESETS: Record<AmbienceMode, AmbiencePreset> = {
  Siang: {
    mode: 'Siang',
    timeLabel: '13:20 WIB',
    weatherLabel: 'Cerah · 30°C',
    wetonLabel: 'Jumat Pahing',
    neptu: 15,
    overlayClass: 'bg-amber-300/12 mix-blend-screen',
    accentHex: '#FDB022',
  },
  Senja: {
    mode: 'Senja',
    timeLabel: '17:45 WIB',
    weatherLabel: 'Senja Hangat · 27°C',
    wetonLabel: 'Jumat Pahing',
    neptu: 15,
    overlayClass: 'bg-orange-500/20 mix-blend-color',
    accentHex: '#F04438',
  },
  Malam: {
    mode: 'Malam',
    timeLabel: '21:42 WIB',
    weatherLabel: 'Langit Cerah · 24°C',
    wetonLabel: 'Sabtu Pon',
    neptu: 16,
    overlayClass: 'bg-indigo-950/15',
    accentHex: '#EAB308',
  },
  Hujan: {
    mode: 'Hujan',
    timeLabel: '22:15 WIB',
    weatherLabel: 'Hujan Ringan · 22°C',
    wetonLabel: 'Sabtu Pon',
    neptu: 16,
    overlayClass: 'bg-sky-900/28 mix-blend-multiply',
    accentHex: '#52FF00',
  },
};

export function filterProjects(
  projects: readonly PortfolioProject[],
  category: ProjectCategory
): PortfolioProject[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.projectType) {
    errors.projectType = 'Please choose a project type.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Tell me a bit about your idea (at least 10 characters).';
  }

  return errors;
}

export function hasFormErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getAmbiencePreset(mode: AmbienceMode): AmbiencePreset {
  return AMBIENCE_PRESETS[mode];
}

export function formatPomodoroClock(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function buildCvDocument(
  fullName: string,
  headline: string,
  email: string,
  aboutLead: string,
  pillars: readonly SkillPillar[],
  featured: FeaturedProject,
  projects: readonly PortfolioProject[]
): string {
  const pillarLines = pillars
    .map(
      (p) =>
        `- ${p.title}: ${p.capabilities.join(', ')} (${p.tools.join(' · ')})`
    )
    .join('\n');

  const projectLines = [
    `- ${featured.title} (${featured.year}) [${featured.roles.join(' / ')}]: ${featured.summary}`,
    ...projects.map(
      (proj) =>
        `- ${proj.title} (${proj.year}) [${proj.category}]: ${proj.summary}`
    ),
  ].join('\n');

  return [
    `${fullName.toUpperCase()} — CURRICULUM VITAE`,
    headline,
    `Contact: ${email}`,
    '',
    'PROFILE',
    aboutLead,
    '',
    'CORE PILLARS',
    pillarLines,
    '',
    'SELECTED PROJECTS',
    projectLines,
  ].join('\n');
}
