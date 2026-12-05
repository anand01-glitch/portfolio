export const personal = {
  name: 'ANAND T K',
  shortName: 'Anand T K',
  roleLine: 'Software Developer | Frontend Developer | CSE with Data Science',
  college: 'Jawaharlal College of Engineering and Technology',
  degree: 'B.Tech in Computer Science & Engineering (Data Science)',
  period: '2023 – 2027',
  location: 'Kerala, India',
  email: 'anandsivadas123@gmail.com',
  phone: '8891525301',
  phoneDisplay: '+91 88915 25301',
  linkedIn: 'https://www.linkedin.com/in/anand-tk-770719287/',
  github: 'https://github.com/anand01-glitch',
  portfolio: 'https://portfolio-u72c.vercel.app/',
};

export const interests = [
  'Frontend development',
  'Full-stack development',
  'Artificial intelligence',
  'Data-driven applications',
  'UI implementation',
  'Software engineering',
];

export const skillGroups = [
  {
    index: '01',
    title: 'Programming',
    subtitle: 'Core languages & data querying',
    items: [
      { name: 'JavaScript', note: 'ES6+, async flows & DOM' },
      { name: 'Python', note: 'Scripting, AI & data pipelines' },
      { name: 'Java', note: 'Object-oriented systems' },
      { name: 'C++', note: 'Algorithms & foundational logic' },
      { name: 'SQL', note: 'Relational schemas & queries' },
    ],
  },
  {
    index: '02',
    title: 'Frontend',
    subtitle: 'Web & cross-platform interfaces',
    items: [
      { name: 'HTML', note: 'Semantic, accessible markup' },
      { name: 'CSS', note: 'Responsive layout & motion' },
      { name: 'React', note: 'Component architecture & state' },
      { name: 'Flutter', note: 'Cross-platform mobile UI' },
    ],
  },
  {
    index: '03',
    title: 'Tools',
    subtitle: 'Workflow, version control & design',
    items: [
      { name: 'Git', note: 'Branching & commit history' },
      { name: 'GitHub', note: 'Collaboration & repositories' },
      { name: 'VS Code', note: 'Primary development environment' },
      { name: 'Figma', note: 'Wireframing & UI handoff' },
      { name: 'Canva', note: 'Visual communication assets' },
      { name: 'Android Studio', note: 'Mobile build & debugging' },
    ],
  },
];

export const projects = [
  {
    id: '01',
    slug: 'valora',
    name: 'VALORA',
    category: 'FinTech / AI Automation',
    shortDesc:
      'An AI-powered personal financial tracking application that automates expense tracking using SMS messages.',
    architectureSummary:
      'Parses transactional SMS alerts into structured ledger entries, categorises spending patterns automatically, and surfaces clear monthly budget insights without manual entry.',
    highlights: [
      'Automated SMS transaction parsing and merchant extraction',
      'Categorised expense ledger with real-time budget telemetry',
      'Clean visual breakdown of inflows, outflows, and savings trends',
    ],
    stack: ['React', 'Python', 'JavaScript', 'AI / NLP', 'SQL'],
    github: 'https://github.com/anand01-glitch/valora',
    live: 'https://anand01-glitch.github.io/valora',
    artwork: 'valora',
  },
  {
    id: '02',
    slug: 'violet',
    name: 'VIOLET',
    category: 'Desktop AI / Local-First',
    shortDesc:
      'A local-first intelligent desktop AI assistant designed for voice interaction, productivity and computer assistance.',
    architectureSummary:
      'Built around a privacy-conscious local-first pipeline that listens for voice commands, resolves user intent, and executes desktop productivity actions with minimal latency.',
    highlights: [
      'Voice-activated command recognition and spoken feedback loop',
      'Local-first execution prioritising speed and desktop utility',
      'Modular command routing for system tasks and daily workflows',
    ],
    stack: ['Python', 'JavaScript', 'Voice UI', 'Desktop Automation'],
    github: null,
    live: null,
    artwork: 'violet',
  },
  {
    id: '03',
    slug: 'flowcast',
    name: 'FLOWCAST',
    category: 'Data Science / Forecasting',
    shortDesc:
      'A project focused on traffic forecasting and visualisation.',
    architectureSummary:
      'Analyses temporal traffic density signals to forecast congestion windows and present route-level patterns through clear, readable visualisations.',
    highlights: [
      'Time-series modelling of traffic volume and peak intervals',
      'Visual corridor heatmaps and trend comparison views',
      'Designed to make urban mobility data immediately interpretable',
    ],
    stack: ['Python', 'Data Visualisation', 'Time-Series Forecasting', 'SQL'],
    github: null,
    live: null,
    artwork: 'flowcast',
  },
  {
    id: '04',
    slug: 'customer-behavior-prediction',
    name: 'CUSTOMER BEHAVIOR PREDICTION',
    category: 'Machine Learning / Analytics',
    shortDesc:
      'A machine-learning project focused on analysing and predicting customer behaviour.',
    architectureSummary:
      'Applies exploratory data analysis, feature engineering, and supervised classification models to uncover purchasing drivers and anticipate customer actions.',
    highlights: [
      'Structured preprocessing and feature importance evaluation',
      'Behavioural segmentation to surface actionable patterns',
      'Model evaluation comparing predictive accuracy across cohorts',
    ],
    stack: ['Python', 'Machine Learning', 'Data Science', 'SQL'],
    github: null,
    live: null,
    artwork: 'behavior',
  },
  {
    id: '05',
    slug: 'task-manager',
    name: 'TASK MANAGER',
    category: 'Web Application / React UI',
    shortDesc:
      'A React-based task management application with task organisation, priorities and progress tracking.',
    architectureSummary:
      'A focused productivity interface built in React featuring structured task creation, priority tagging, state transitions, and real-time completion progress.',
    highlights: [
      'Priority-based task organisation and status filtering',
      'Responsive, keyboard-friendly React component state',
      'Visual progress tracking for active vs. completed items',
    ],
    stack: ['React', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/anand01-glitch/task-manager',
    live: 'https://anand01-glitch.github.io/task-manager',
    artwork: 'taskmanager',
  },
];

export const experiences = [
  {
    index: '01',
    organisation: 'Code Me Hub',
    role: 'MERN Stack Internship',
    type: 'Internship',
    date: 'Verified Internship',
    description:
      'Worked on full-stack JavaScript web development fundamentals using MongoDB, Express, React, and Node.js patterns.',
  },
  {
    index: '02',
    organisation: 'Edu-versity',
    role: 'Full Stack Web Development Internship',
    type: 'Internship',
    date: 'Verified Internship',
    description:
      'Built responsive web interfaces and practiced end-to-end frontend-to-backend integration workflows.',
  },
  {
    index: '03',
    organisation: 'Cuewell',
    role: 'AI Internship',
    type: 'Internship',
    date: 'Verified Internship',
    description:
      'Explored applied artificial intelligence concepts, model workflows, and practical problem-solving with Python.',
  },
  {
    index: '04',
    organisation: 'Ideathon 2025',
    role: 'Selected Participant',
    type: 'Achievement',
    date: '2025',
    description:
      'Selected in Ideathon 2025 for presenting a structured, technology-driven solution concept.',
  },
  {
    index: '05',
    organisation: 'NIYOJANAM Mega Job Fair',
    role: 'Event Volunteer',
    type: 'Volunteering',
    date: '2026',
    description:
      'Contributed as a volunteer supporting coordination and candidate flow at the NIYOJANAM Mega Job Fair 2026.',
  },
];

