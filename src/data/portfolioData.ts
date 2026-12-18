export type ProjectCategory = 'All' | 'UI/UX Design' | 'Web Dev' | 'Robotics';
export type ProjectDiscipline = Exclude<ProjectCategory, 'All'>;
export type AmbienceMode = 'Siang' | 'Senja' | 'Malam' | 'Hujan';

export interface SkillPillar {
  id: string;
  title: string;
  shortLabel: string;
  accentColor: '#52FF00' | '#F04438' | '#FDB022';
  accentName: 'lime' | 'coral' | 'amber';
  tagline: string;
  description: string;
  capabilities: string[];
  tools: string[];
}

export interface FeaturedProjectFeature {
  title: string;
  detail: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  roles: string[];
  imageUrl: string;
  imageAlt: string;
  summary: string;
  highlights: FeaturedProjectFeature[];
  liveDemoUrl: string;
  sourceUrl: string;
  caseStudy: {
    overview: string;
    challenge: string;
    designDirection: string;
    architecture: string[];
    metrics: Array<{ label: string; value: string }>;
  };
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectDiscipline;
  year: string;
  accentColor: '#52FF00' | '#F04438' | '#FDB022';
  imageUrl: string;
  imageAlt: string;
  summary: string;
  roles: string[];
  stack: string[];
  deliverables: string[];
  problem: string;
  solution: string;
  demoUrl: string;
  sourceUrl: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram' | 'email';
  label: string;
  handle: string;
  href: string;
  accentColor: string;
}

export const portfolioData = {
  profile: {
    firstName: 'ARYA',
    lastName: 'RANDANI',
    fullName: 'Arya Randani',
    brandMark: 'ARYA.',
    location: 'Indonesia',
    availability: 'Open for Freelance & Collaborative Engineering',
    heroSkills: ['UI/UX Design', 'Web Developer', 'Robotics Engineer'],
    heroPortraitUrl: '/assets/aistudio/1000003950-removebg-preview_e1d338f1.png',
    heroPortraitAlt: 'Cutout portrait of Arya Randani wearing a beanie, glasses, olive utility vest, and backpack',
    aboutPortraitUrl: '/assets/aistudio/Gemini_Generated_Image_2qve2h2qve2h2qve__1__03a94c28.png',
    aboutPortraitAlt: 'Monochrome halftone zine portrait of Arya Randani',
    aboutLead:
      'I design expressive interfaces, engineer fast web applications, and wire embedded robotics prototypes that turn ideas into tangible systems.',
    aboutBody:
      'Sitting at the intersection of visual craft, full-stack web engineering, and physical computing, I enjoy taking a product from rough notebook sketches and Figma design systems all the way to clean TypeScript architectures and ESP32-powered hardware.',
    cvSummary: {
      headline: 'UI/UX Designer · Full-Stack Web Developer · Robotics Engineer',
      email: 'arya.randani@studio-portfolio.dev',
      education: 'Electrical & Robotics Engineering — Interface Systems & Applied Computing',
      focusAreas: [
        'Human-centered UI/UX systems, interactive prototypes, and editorial web art direction',
        'React, TypeScript, Tailwind CSS, Node.js, and real-time browser workspaces',
        'ESP32 & Arduino firmware, sensor fusion, PID control, and IoT telemetry dashboards',
      ],
    },
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About & Skills', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  skillPillars: [
    {
      id: 'ui-ux',
      title: 'UI/UX Design',
      shortLabel: '01. Visual & Interaction',
      accentColor: '#52FF00',
      accentName: 'lime',
      tagline: 'Clear flows with unmistakable editorial personality.',
      description:
        'Crafting end-to-end digital experiences—from discovery wireframes and clickable prototypes to resilient component systems and bold visual direction.',
      capabilities: [
        'Wireframing & User Flows',
        'Interactive Prototyping',
        'Scalable Design Systems',
        'Visual & Art Direction',
      ],
      tools: ['Figma', 'Design Tokens', 'Interaction Specs', 'Usability Testing'],
    },
    {
      id: 'web-dev',
      title: 'Web Development',
      shortLabel: '02. Full-Stack Engineering',
      accentColor: '#F04438',
      accentName: 'coral',
      tagline: 'Responsive software built for speed and craft.',
      description:
        'Shipping responsive web applications, interactive productivity workspaces, and data-rich dashboards backed by modular frontend and backend architecture.',
      capabilities: [
        'Responsive Web Apps',
        'Interactive Dashboards',
        'Modern Frontend Architecture',
        'Backend APIs & State Sync',
      ],
      tools: ['React & TypeScript', 'Tailwind CSS', 'Node.js & Express', 'Framer Motion'],
    },
    {
      id: 'robotics',
      title: 'Robotics Engineering',
      shortLabel: '03. Embedded & Hardware',
      accentColor: '#FDB022',
      accentName: 'amber',
      tagline: 'Code that senses, moves, and reacts in the real world.',
      description:
        'Prototyping autonomous robots and connected IoT devices combining microcontroller firmware, multi-sensor integration, and custom mechanical builds.',
      capabilities: [
        'Embedded Systems Firmware',
        'ESP32 & Arduino Control',
        'Sensor & Actuator Integration',
        'Mechanical-Software Prototyping',
      ],
      tools: ['ESP32 / Arduino', 'C++ / MicroPython', 'Ultrasonic & IMU', 'MQTT & Telemetry'],
    },
  ] satisfies SkillPillar[],

  featuredProject: {
    id: 'ruang-fokus',
    title: 'Ruang Fokus — Interactive Pixel-Art Productivity Hub',
    subtitle: 'Featured Project Spotlight',
    year: '2026',
    roles: ['UI/UX Design', 'Web Development'],
    imageUrl: '/src/assets/images/ruang_fokus_hub_1797607462738.jpg',
    imageAlt:
      'Ruang Fokus dark navy and antique gold pixel-art desktop productivity workspace featuring a cozy study desk, Pomodoro clock, Javanese calendar dial, daily agenda, and desktop shortcuts',
    summary:
      'A dark navy-and-gold interactive desktop workspace that pairs cozy 16-bit pixel-art room ambience with real-time productivity instruments—designed to make deep work sessions calm, personal, and culturally grounded.',
    highlights: [
      {
        title: 'Live Weather & Time Sync',
        detail: 'Dynamic pixel scenery shifts across Siang, Senja, Malam, and Hujan states.',
      },
      {
        title: 'Pomodoro Focus Timer',
        detail: 'Customizable focus/break cycles with subtle audio cues and session counters.',
      },
      {
        title: 'Javanese Calendar (Weton/Neptu)',
        detail: 'Built-in Pasaran & Neptu calculator woven right into the desk widget.',
      },
      {
        title: 'Daily Agenda & Quick Journal',
        detail: 'Frictionless checklist and distraction-free daily reflection scratchpad.',
      },
      {
        title: 'Target Countdown',
        detail: 'Milestone tracker keeping upcoming launches and exam deadlines in sight.',
      },
      {
        title: 'Desktop Shortcut Area',
        detail: 'Customizable pixel-icon dock for instant access to study tools and bookmarks.',
      },
    ],
    liveDemoUrl: '#ruang-fokus-demo',
    sourceUrl: 'https://github.com/aryarandani/ruang-fokus',
    caseStudy: {
      overview:
        'Most productivity dashboards feel clinical and exhausting. Ruang Fokus reimagines the study desk as an atmospheric midnight-navy and warm-gold pixel sanctuary where every widget earns its screen space.',
      challenge:
        'Balancing rich illustrated ambience with crisp, legible UI typography and zero-lag timers—while integrating traditional Javanese Weton/Neptu calendar math alongside modern Pomodoro workflows.',
      designDirection:
        'A restrained midnight navy canvas (#0E172A) paired with warm antique gold borders (#EAB308), custom pixel iconography, and clear tabular numerals so focus controls remain readable even during late-night study sessions.',
      architecture: [
        'Modular widget window manager with persisted local layout preferences',
        'Time-of-day & weather engine syncing ambient layers (Siang / Senja / Malam / Hujan)',
        'Deterministic Javanese Weton & Neptu computation utility with zero external API latency',
        'Drift-compensated Pomodoro interval timer with keyboard shortcuts',
      ],
      metrics: [
        { label: 'Ambience Modes', value: '4 Live Scenes' },
        { label: 'Core Desk Widgets', value: '6 Modular Tools' },
        { label: 'Calendar Engine', value: 'Weton + Gregorian' },
      ],
    },
  } satisfies FeaturedProject,

  moreProjects: [
    {
      id: 'karsa-ui-system',
      title: 'Karsa Mobile Design System',
      category: 'UI/UX Design',
      year: '2026',
      accentColor: '#52FF00',
      imageUrl: '/src/assets/images/project_uiux_app_1797607464374.jpg',
      imageAlt:
        'Karsa Mobile Design System showcased on two matte smartphones over architectural blueprint sheets',
      summary:
        'A tactile component library and habit-finance mobile interface kit built with warm charcoal contrast, amber action tokens, and accessible touch ergonomics.',
      roles: ['UI/UX Design', 'Design System'],
      stack: ['Figma Variables', 'Interactive Prototypes', 'WCAG AA Audit', 'Component Specs'],
      deliverables: [
        '48+ reusable mobile UI components & dark-surface contrast tokens',
        'Interactive gesture-driven onboarding & daily budget flow',
        'Developer handoff documentation with spacing & radius scale',
      ],
      problem:
        'Personal productivity and finance apps frequently overwhelm mobile users with dense tables and inconsistent button hierarchy.',
      solution:
        'Established a clear 8pt spatial rhythm, unified amber focal cues for primary actions, and streamlined card layouts tested across 12 user sessions.',
      demoUrl: '#project-karsa-ui-system',
      sourceUrl: 'https://github.com/aryarandani',
    },
    {
      id: 'lumen-telemetry-web',
      title: 'Lumen Live Telemetry Portal',
      category: 'Web Dev',
      year: '2025',
      accentColor: '#F04438',
      imageUrl: '/src/assets/images/project_webdev_platform_1797607462805.jpg',
      imageAlt:
        'Lumen Live Telemetry Portal web dashboard running on a sleek black laptop on a wooden studio desk',
      summary:
        'A responsive full-stack web dashboard for monitoring connected lab devices, visualizing real-time sensor streams, and exporting diagnostic reports.',
      roles: ['Web Development', 'Frontend Architecture'],
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'WebSockets'],
      deliverables: [
        'Real-time multi-channel analytics dashboard with tabular numerals',
        'Role-based workspace filtering and instant CSV diagnostics export',
        'Responsive desktop-to-tablet layout built for low-latency updates',
      ],
      problem:
        'Lab teams struggled to inspect live device metrics across fragmented serial monitors and static spreadsheets.',
      solution:
        'Engineered a browser-based telemetry console streaming structured JSON payloads into responsive chart views with clear threshold alerts.',
      demoUrl: '#project-lumen-telemetry-web',
      sourceUrl: 'https://github.com/aryarandani',
    },
    {
      id: 'kinetix-esp32-rover',
      title: 'Kinetix Autonomous ESP32 Rover',
      category: 'Robotics',
      year: '2025',
      accentColor: '#FDB022',
      imageUrl: '/src/assets/images/project_robotics_rover_1797607465550.jpg',
      imageAlt:
        'Custom autonomous ESP32 robotics rover with matte charcoal aluminum chassis, ultrasonic sensors, and neatly routed red and yellow wiring',
      summary:
        'A compact four-wheel autonomous rover powered by ESP32 firmware, dual ultrasonic obstacle sensing, PID motor control, and a Wi-Fi telemetry bridge.',
      roles: ['Robotics Engineering', 'Embedded Firmware'],
      stack: ['ESP32', 'C++ Firmware', 'HC-SR04 Ultrasonic', 'PID Motor Control', 'Wi-Fi MQTT'],
      deliverables: [
        'Custom aluminum chassis layout & clean power distribution harness',
        'Autonomous obstacle-avoidance state machine running at 50Hz',
        'Browser-connected Wi-Fi telemetry & manual override controller',
      ],
      problem:
        'Entry-level mobile robot platforms often suffer from noisy sensor readings, jerky steering, and tangled maintenance wiring.',
      solution:
        'Implemented median-filtered ultrasonic ranging paired with closed-loop PID wheel control and a modular top-deck PCB layout for rapid debugging.',
      demoUrl: '#project-kinetix-esp32-rover',
      sourceUrl: 'https://github.com/aryarandani',
    },
  ] satisfies PortfolioProject[],

  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@aryarandani',
      href: 'https://github.com/aryarandani',
      accentColor: '#52FF00',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/arya-randani',
      href: 'https://linkedin.com/in/arya-randani',
      accentColor: '#FDB022',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@aryarandani.work',
      href: 'https://instagram.com/aryarandani',
      accentColor: '#F04438',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'arya.randani@studio-portfolio.dev',
      href: 'mailto:arya.randani@studio-portfolio.dev',
      accentColor: '#52FF00',
    },
  ] satisfies SocialLink[],
};
