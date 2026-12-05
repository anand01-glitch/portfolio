import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  FaArrowUp,
  FaCheck,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMoon,
  FaPaperPlane,
  FaSun,
  FaWhatsapp,
} from 'react-icons/fa';
import { FiArrowUpRight, FiCpu, FiLayers, FiTerminal, FiUser } from 'react-icons/fi';
import { MdSchool } from 'react-icons/md';

const personal = {
  name: 'Anand T K',
  title: 'Software Developer & AI Enthusiast',
  education: 'B.Tech Computer Science & Data Science (2023–2027)',
  college: 'Jawaharlal College of Engineering and Technology',
  location: 'Kerala, India',
  email: 'anandsivadas123@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/anand-tk-770719287',
  github: 'https://github.com/anand01-glitch',
  whatsapp: '918891525301',
  whatsappDisplay: '+91 88915 25301',
};

const typedPhrases = [
  'Software Developer',
  'React & Frontend Specialist',
  'AI-Powered Solutions Builder',
  'CS & Data Science Student',
];

const marqueeItems = [
  'REACT.JS',
  'PYTHON',
  'AI SYSTEMS',
  'TAILWIND CSS',
  'JAVASCRIPT ES6+',
  'FLUTTER',
  'DATA SCIENCE',
  'SQL & DATABASES',
  'UI ARCHITECTURE',
  'FRAMER MOTION',
];

const skills = [
  {
    category: 'Frontend Engineering',
    items: [
      { name: 'React', level: 90 },
      { name: 'JavaScript (ES6+)', level: 88 },
      { name: 'HTML5 & Semantic Web', level: 92 },
      { name: 'Tailwind CSS & Styling', level: 90 },
    ],
  },
  {
    category: 'Backend & Core Languages',
    items: [
      { name: 'Python', level: 86 },
      { name: 'Java', level: 82 },
      { name: 'C++', level: 78 },
      { name: 'REST APIs & Systems', level: 84 },
    ],
  },
  {
    category: 'Databases & Mobile',
    items: [
      { name: 'SQL & Relational DBs', level: 84 },
      { name: 'Flutter & Dart', level: 80 },
      { name: 'Android Studio', level: 80 },
      { name: 'Data Structures & Algorithms', level: 82 },
    ],
  },
  {
    category: 'Tools & Workflow',
    items: [
      { name: 'Git & Version Control', level: 90 },
      { name: 'GitHub Collaboration', level: 90 },
      { name: 'VS Code & Productivity', level: 88 },
      { name: 'Figma & UI Prototyping', level: 82 },
    ],
  },
];

const projects = [
  {
    id: '01',
    name: 'VALORA',
    tagline: 'AI-Powered Personal Finance & Budget Management',
    description:
      'A comprehensive financial intelligence platform featuring automated expense categorisation, SMS transaction parsing, predictive budget health analytics, and interactive data visualisations.',
    technologies: ['React', 'Tailwind CSS', 'Python', 'AI Analytics', 'Chart.js'],
    github: 'https://github.com/anand01-glitch/valora',
    live: 'https://anand01-glitch.github.io/valora',
    category: 'Full-Stack / AI Application',
    visualType: 'finance',
  },
  {
    id: '02',
    name: 'AIRA',
    tagline: 'Intelligent Voice & Task Automation Assistant',
    description:
      'Advanced personal virtual assistant inspired by modern cognitive architectures. Integrates natural voice interaction, contextual command parsing, multi-step automation, and hybrid online/offline tool execution.',
    technologies: ['JavaScript', 'Python', 'Voice UI', 'Automation', 'Speech API'],
    github: 'https://github.com/anand01-glitch/aira',
    live: 'https://anand01-glitch.github.io/aira',
    category: 'AI / Voice Assistant',
    visualType: 'voice',
  },
  {
    id: '03',
    name: 'Task Manager',
    tagline: 'High-Velocity Productivity & Task Management Suite',
    description:
      'A modern developer productivity tool featuring dynamic drag-and-drop workflow organisation, priority filtering, state persistence, celebration animations, and keyboard-first accessibility.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'UX'],
    github: 'https://github.com/anand01-glitch/task-manager',
    live: 'https://anand01-glitch.github.io/task-manager',
    category: 'Web Application / UX',
    visualType: 'tasks',
  },
];

const stats = [
  { value: '12+', label: 'Projects Built' },
  { value: '08+', label: 'Certifications' },
  { value: '2027', label: 'Graduation Year' },
  { value: '100%', label: 'Commitment to Quality' },
];

const achievements = [
  'Professional certifications in Full-Stack Web Development, Data Science & AI fundamentals.',
  'Active open-source builder delivering production-grade web applications and tools.',
  'Consistent milestone completions in modern algorithmic problem solving and system design.',
];

/* Animated SVG Graphics for Project Cards */
function ProjectGraphic({ type, isDark }) {
  if (type === 'finance') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-sky-500/5 to-transparent p-4 flex items-center justify-center">
        <svg viewBox="0 0 260 100" className="w-full h-full">
          <defs>
            <linearGradient id="valoraGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00dc82" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#00dc82" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Grid Lines */}
          {[20, 45, 70].map((y) => (
            <line
              key={y}
              x1="10"
              y1={y}
              x2="250"
              y2={y}
              stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}
              strokeDasharray="4 4"
            />
          ))}
          {/* Area Fill */}
          <motion.path
            d="M15 80 Q 55 75, 80 55 T 145 48 T 205 25 L 245 18 L 245 90 L 15 90 Z"
            fill="url(#valoraGrad)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />
          {/* Animated Trend Line */}
          <motion.path
            d="M15 80 Q 55 75, 80 55 T 145 48 T 205 25 L 245 18"
            fill="none"
            stroke="#00dc82"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
          {/* Pulsing Nodes */}
          {[
            { cx: 80, cy: 55 },
            { cx: 145, cy: 48 },
            { cx: 205, cy: 25 },
            { cx: 245, cy: 18 },
          ].map((pt, i) => (
            <motion.circle
              key={i}
              cx={pt.cx}
              cy={pt.cy}
              r="4"
              fill="#00dc82"
              animate={{ r: [3.5, 5.5, 3.5], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.35 }}
            />
          ))}
        </svg>
        <span className="absolute top-2.5 right-3 font-mono text-[10px] text-emerald-500 uppercase tracking-wider">
          +24.8% Insights
        </span>
      </div>
    );
  }

  if (type === 'voice') {
    const bars = [26, 48, 72, 42, 85, 58, 92, 44, 76, 52, 34, 64, 40, 22];
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-br from-sky-500/10 via-emerald-500/5 to-transparent p-4 flex items-center justify-center gap-1.5">
        {bars.map((height, i) => (
          <motion.div
            key={i}
            className="w-2 rounded-full bg-gradient-to-t from-[#00dc82] to-[#0ea5e9]"
            animate={{
              height: [`${height * 0.4}%`, `${height}%`, `${height * 0.5}%`],
              opacity: [0.65, 1, 0.65],
            }}
            transition={{
              duration: 1.2 + (i % 4) * 0.25,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.08,
            }}
          />
        ))}
        <span className="absolute top-2.5 right-3 font-mono text-[10px] text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00dc82] animate-ping" />
          Voice Neural Active
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-40 w-full overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent p-4 flex flex-col justify-center gap-2.5">
      {[
        { label: 'Architecture & UI', pct: '100%', done: true },
        { label: 'Drag & Drop Sync', pct: '85%', done: true },
        { label: 'Analytics Pipeline', pct: '68%', done: false },
      ].map((task, idx) => (
        <motion.div
          key={task.label}
          initial={{ x: -16, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.18, duration: 0.5 }}
          className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-mono ${
            isDark
              ? 'border-slate-800 bg-[#0d1117]/80 text-slate-200'
              : 'border-slate-200 bg-white/80 text-slate-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] ${
                task.done ? 'bg-[#00dc82] text-[#06080b]' : 'border border-[#00dc82] text-[#00dc82]'
              }`}
            >
              {task.done ? '✓' : '•'}
            </span>
            <span>{task.label}</span>
          </div>
          <span className="text-[#00dc82] font-bold">{task.pct}</span>
        </motion.div>
      ))}
    </div>
  );
}

/* Hero Orbital Constellation Graphic */
function HeroOrbitalGraphic({ isDark, typedText }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className={`relative flex flex-col items-center justify-between rounded-3xl border p-6 sm:p-8 overflow-hidden ${
        isDark
          ? 'border-slate-800/90 bg-[#0d1117]/85 shadow-editorial-dark'
          : 'border-slate-200 bg-white/90 shadow-editorial'
      }`}
    >
      {/* Ambient Radial Glow */}
      <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#00dc82]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#0ea5e9]/15 blur-3xl" />

      {/* Top Terminal Header */}
      <div className="w-full flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#00dc82]" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
          anand.sys // v2.6
        </span>
      </div>

      {/* Animated Orbital SVG */}
      <div className="relative flex h-56 w-56 items-center justify-center my-2">
        <motion.svg
          viewBox="0 0 220 220"
          className="absolute inset-0 h-full w-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="110"
            cy="110"
            r="96"
            fill="none"
            stroke="url(#orbitGrad1)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <circle cx="110" cy="14" r="5" fill="#00dc82" />
          <circle cx="110" cy="206" r="4" fill="#0ea5e9" />
          <defs>
            <linearGradient id="orbitGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00dc82" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </motion.svg>

        <motion.svg
          viewBox="0 0 220 220"
          className="absolute inset-0 h-full w-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="110"
            cy="110"
            r="68"
            fill="none"
            stroke="#0ea5e9"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="10 6"
          />
          <circle cx="178" cy="110" r="4.5" fill="#00dc82" />
          <circle cx="42" cy="110" r="3.5" fill="#0ea5e9" />
        </motion.svg>

        {/* Center Core Badge */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#00dc82]/50 bg-gradient-to-br from-[#00dc82]/20 to-[#0ea5e9]/15 backdrop-blur-md shadow-accent-glow"
        >
          <FiCpu className="h-7 w-7 text-[#00dc82]" />
          <span className="mt-1 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-900 dark:text-white">
            AI + WEB
          </span>
        </motion.div>

        {/* Floating Orbiting Tags */}
        <motion.span
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-3 top-10 rounded-full border border-emerald-500/30 bg-[#0d1117]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#00dc82] shadow-sm"
        >
          React
        </motion.span>
        <motion.span
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-2 bottom-12 rounded-full border border-sky-500/30 bg-[#0d1117]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-sky-400 shadow-sm"
        >
          Python
        </motion.span>
      </div>

      {/* Live Typed Console Readout */}
      <div
        className={`w-full mt-4 rounded-2xl border p-4 font-mono text-xs ${
          isDark
            ? 'border-slate-800 bg-[#06080b]/90 text-slate-300'
            : 'border-slate-200 bg-slate-50 text-slate-700'
        }`}
      >
        <div className="flex items-center gap-2 text-slate-400 mb-1">
          <FiTerminal className="h-3.5 w-3.5 text-[#00dc82]" />
          <span>status --active</span>
        </div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
          <span className="text-[#00dc82] mr-1.5">$</span>
          {typedText}
          <span className="animate-pulse text-[#00dc82] font-bold">_</span>
        </p>
      </div>
    </motion.div>
  );
}

function App() {
  const [theme, setTheme] = useState('dark');
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [typeIndex, setTypeIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 20 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored) setTheme(stored);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 360);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentPhrase = typedPhrases[typeIndex % typedPhrases.length];
      const nextText = isDeleting
        ? currentPhrase.slice(0, typedText.length - 1)
        : currentPhrase.slice(0, typedText.length + 1);
      setTypedText(nextText);
      if (!isDeleting && nextText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && nextText === '') {
        setIsDeleting(false);
        setTypeIndex((prev) => prev + 1);
      }
    }, isDeleting ? 55 : 95);
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, typeIndex]);

  useEffect(() => {
    const sections = ['home', 'about', 'work', 'capabilities', 'timeline', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root: null, rootMargin: '-30% 0px -40% 0px', threshold: 0 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleThemeToggle = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const isDark = theme === 'dark';

  return (
    <div
      className={`relative min-h-screen transition-colors duration-300 overflow-x-clip ${
        isDark
          ? 'bg-[#06080b] text-[#f1f5f9] grid-pattern-dark'
          : 'bg-[#f7faf9] text-[#0f172a] grid-pattern-light'
      }`}
    >
      {/* Interactive Cursor Ambient Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          background: isDark
            ? `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(0, 220, 130, 0.08), transparent 45%)`
            : `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(5, 150, 105, 0.06), transparent 45%)`,
        }}
      />

      {/* Spring-Damped Top Scroll Progress Bar */}
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#00dc82] via-[#0ea5e9] to-[#00dc82]"
        style={{ scaleX }}
      />

      {/* Floating Capsule Header */}
      <header className="sticky top-5 z-40 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={`flex items-center justify-between rounded-full border px-5 py-3 backdrop-blur-xl transition-all ${
            isDark
              ? 'border-slate-800/80 bg-[#0d1117]/80 shadow-editorial-dark'
              : 'border-slate-200/90 bg-white/85 shadow-editorial'
          }`}
        >
          {/* Brand Monogram & Status */}
          <div className="flex items-center gap-3">
            <button onClick={() => scrollTo('home')} className="group flex items-center gap-2.5 text-left">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#00dc82] to-[#0ea5e9] font-mono text-sm font-black text-[#06080b] transition-transform group-hover:scale-110 group-hover:rotate-6">
                A
              </span>
              <div>
                <span className="text-sm font-bold tracking-tight uppercase">{personal.name}</span>
                <span className="ml-1 text-[10px] font-mono font-bold text-[#00dc82]">●</span>
              </div>
            </button>

            <div className="hidden lg:flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-[#00dc82]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00dc82] animate-ping" />
              <span>Available for Hire</span>
            </div>
          </div>

          {/* Center Navigation Links */}
          <div className="hidden md:flex items-center gap-1 rounded-full border border-slate-200/70 dark:border-slate-800/80 bg-slate-100/60 dark:bg-slate-900/60 p-1 text-xs font-mono tracking-wider uppercase">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'work', label: 'Work' },
              { id: 'capabilities', label: 'Skills' },
              { id: 'timeline', label: 'Timeline' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`rounded-full px-3.5 py-1.5 transition-all duration-200 ${
                  activeSection === item.id
                    ? 'bg-[#00dc82] text-[#06080b] font-bold shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action CTAs & Theme Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleThemeToggle}
              aria-label="Toggle Theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 transition hover:border-[#00dc82] hover:text-[#00dc82]"
            >
              {isDark ? <FaSun className="h-3.5 w-3.5" /> : <FaMoon className="h-3.5 w-3.5" />}
            </button>

            <button
              onClick={() => setIsResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-mono font-medium uppercase tracking-wider text-slate-800 dark:text-slate-200 transition hover:border-[#00dc82] hover:text-[#00dc82]"
            >
              Resume
            </button>

            <button
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#00dc82] px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-[#06080b] shadow-sm transition hover:bg-[#00f593] hover:shadow-accent-glow"
            >
              <span>Let&apos;s Talk</span>
              <FiArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 md:hidden"
              aria-label="Toggle navigation menu"
            >
              <div className="space-y-1.5">
                <span
                  className={`block h-0.5 w-4 bg-current transition-transform ${
                    isMobileMenuOpen ? 'translate-y-2 rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 bg-current transition-opacity ${
                    isMobileMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 bg-current transition-transform ${
                    isMobileMenuOpen ? '-translate-y-2 -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mt-2 overflow-hidden rounded-2xl border p-4 md:hidden ${
                isDark
                  ? 'border-slate-800 bg-[#0d1117]/95 shadow-xl'
                  : 'border-slate-200 bg-white/95 shadow-xl'
              }`}
            >
              <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-wider">
                {[
                  { id: 'home', label: '01 / Home' },
                  { id: 'about', label: '02 / About' },
                  { id: 'work', label: '03 / Selected Works' },
                  { id: 'capabilities', label: '04 / Capabilities' },
                  { id: 'timeline', label: '05 / Timeline' },
                  { id: 'contact', label: '06 / Get In Touch' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`rounded-xl px-4 py-3 text-left transition ${
                      activeSection === item.id
                        ? 'bg-[#00dc82] text-[#06080b] font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setIsResumeOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="mt-2 rounded-xl border border-[#00dc82] py-3 text-center font-bold text-[#00dc82]"
                >
                  View Printable Resume
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-24 space-y-24 sm:space-y-32">
        {/* ================= HERO SECTION ================= */}
        <section id="home" className="pt-6 sm:pt-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Editorial Headline */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 space-y-7"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-[#00dc82]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00dc82]" />
                  Software Developer & AI Builder
                </span>
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                  Based in {personal.location}
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black uppercase tracking-tight leading-[0.98] text-slate-900 dark:text-white">
                CRAFTING{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00dc82] via-teal-400 to-[#0ea5e9]">
                  INTELLIGENT
                </span>{' '}
                <br className="hidden sm:inline" />
                DIGITAL PRODUCTS.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                I am <strong className="text-slate-900 dark:text-white">Anand T K</strong>, a
                Computer Science & Data Science engineer building high-performance web applications,
                voice-interactive AI systems, and sleek user experiences.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollTo('work')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#00dc82] px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-[#06080b] shadow-accent-glow transition hover:bg-[#00f593]"
                >
                  <span>Explore Works</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 px-6 py-3.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 transition hover:border-[#00dc82] hover:text-[#00dc82]"
                >
                  <span>Resume / CV</span>
                </motion.button>
              </div>
            </motion.div>

            {/* Right Interactive Orbital Graphic */}
            <div className="lg:col-span-5">
              <HeroOrbitalGraphic isDark={isDark} typedText={typedText} />
            </div>
          </div>

          {/* Stats Bento Strip */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className={`group rounded-2xl border p-6 transition-all duration-300 ${
                  isDark
                    ? 'border-slate-800/80 bg-[#0d1117]/70 hover:border-[#00dc82]/50'
                    : 'border-slate-200 bg-white/80 hover:border-[#00dc82]/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                    0{idx + 1} //
                  </span>
                  <div className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700 group-hover:bg-[#00dc82] transition-colors" />
                </div>
                <div className="mt-4">
                  <p className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white group-hover:text-[#00dc82] transition-colors">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= KINETIC MARQUEE TICKER ================= */}
        <div
          className={`relative -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden border-y py-4 ${
            isDark
              ? 'border-slate-800/80 bg-[#0d1117]/70'
              : 'border-slate-200 bg-white/70'
          }`}
        >
          <div className="flex w-max animate-marquee items-center gap-8 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <div key={i} className="flex items-center gap-8 shrink-0">
                <span className="hover:text-[#00dc82] transition-colors">{item}</span>
                <span className="text-[#00dc82]">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= ABOUT SECTION ================= */}
        <section id="about" className="space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#00dc82]">
                • 01 / BACKGROUND & PHILOSOPHY
              </p>
              <h2 className="mt-2 text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-white">
                ABOUT ANAND T K
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-500 uppercase tracking-wider">
              Computer Science & Data Science
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`lg:col-span-7 rounded-3xl border p-8 sm:p-10 space-y-6 ${
                isDark ? 'border-slate-800/80 bg-[#0d1117]/70' : 'border-slate-200 bg-white/90'
              }`}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00dc82]/30 bg-[#00dc82]/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-[#00dc82]">
                <FiUser className="h-3 w-3" />
                <span>The Story</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
                Building intuitive digital systems where kinetic design meets engineering depth.
              </h3>

              <div className="space-y-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  I am a final-year Computer Science & Data Science undergraduate at{' '}
                  <strong className="text-slate-900 dark:text-white">
                    Jawaharlal College of Engineering and Technology
                  </strong>{' '}
                  (JCET). I specialize in modern frontend architectures, responsive interfaces, and
                  AI-driven tooling that solve real human problems.
                </p>
                <p>
                  From designing automated financial trackers (
                  <strong className="text-slate-900 dark:text-white">VALORA</strong>) to building
                  voice-interactive autonomous agents (
                  <strong className="text-slate-900 dark:text-white">AIRA</strong>), my work centers
                  on clean, scalable code and delightful user experiences.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-4 font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                <div>
                  <span className="text-slate-400 dark:text-slate-600">Location: </span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    Kerala, India
                  </span>
                </div>
                <div>•</div>
                <div>
                  <span className="text-slate-400 dark:text-slate-600">Degree: </span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    B.Tech CS & Data Science
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-4"
            >
              <div
                className={`rounded-3xl border p-6 sm:p-8 space-y-4 ${
                  isDark ? 'border-slate-800/80 bg-[#0d1117]/70' : 'border-slate-200 bg-white/90'
                }`}
              >
                <p className="font-mono text-xs uppercase tracking-widest text-[#00dc82]">
                  Academic Journey
                </p>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00dc82]/15 text-[#00dc82]">
                    <MdSchool className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      B.Tech in CS & Data Science
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {personal.college} (2023–2027)
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-3xl border p-6 sm:p-8 space-y-3 ${
                  isDark ? 'border-slate-800/80 bg-[#0d1117]/70' : 'border-slate-200 bg-white/90'
                }`}
              >
                <p className="font-mono text-xs uppercase tracking-widest text-[#00dc82]">
                  Core Philosophy
                </p>
                <ul className="space-y-2.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                  <li className="flex items-center gap-2">
                    <span className="text-[#00dc82]">✔</span>
                    <span>Performance first: snappy, lightweight bundles</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#00dc82]">✔</span>
                    <span>Accessible, responsive & mobile-optimized layouts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#00dc82]">✔</span>
                    <span>Clean modular React components & Tailwind CSS</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#00dc82]">✔</span>
                    <span>Proactive experimentation with AI models & tools</span>
                  </li>
                </ul>
              </div>

              <a
                href={`https://wa.me/${personal.whatsapp}?text=Hi%20Anand%2C%20I%20am%20interested%20in%20your%20software%20engineering%20portfolio.`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 p-5 font-mono text-xs uppercase tracking-wider transition hover:bg-[#00dc82] hover:text-[#06080b] dark:hover:bg-[#00dc82] dark:hover:text-[#06080b]"
              >
                <div className="flex items-center gap-2.5">
                  <FaWhatsapp className="h-4 w-4 text-[#00dc82] group-hover:text-[#06080b]" />
                  <span>Chat directly on WhatsApp</span>
                </div>
                <FiArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* ================= SELECTED WORKS / PROJECTS SECTION ================= */}
        <section id="work" className="space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#00dc82]">
                • 02 / SELECTED WORKS
              </p>
              <h2 className="mt-2 text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-white">
                FEATURED PROJECTS
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-500 uppercase tracking-wider">
              {projects.length} Production Showcases
            </p>
          </div>

          <div className="space-y-10">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className={`group rounded-3xl border overflow-hidden transition-all duration-300 ${
                  isDark
                    ? 'border-slate-800 bg-[#0d1117]/80 hover:border-[#00dc82]/60 hover:shadow-accent-glow'
                    : 'border-slate-200 bg-white hover:border-[#00dc82]/60 hover:shadow-editorial'
                }`}
              >
                <div className="grid lg:grid-cols-12 gap-0">
                  {/* Left Column: Interactive SVG Preview */}
                  <div
                    className={`lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r ${
                      isDark
                        ? 'border-slate-800 bg-slate-900/40'
                        : 'border-slate-200 bg-slate-50/70'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#00dc82]">
                          PROJECT {project.id} //
                        </span>
                        <span className="rounded-full border border-slate-300 dark:border-slate-700 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="mt-5 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-white group-hover:text-[#00dc82] transition-colors">
                        {project.name}
                      </h3>
                      <p className="mt-2 font-mono text-xs text-slate-500 uppercase tracking-wider">
                        {project.tagline}
                      </p>
                    </div>

                    <ProjectGraphic type={project.visualType} isDark={isDark} />
                  </div>

                  {/* Right Column: Details & Links */}
                  <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-8">
                    <div className="space-y-6">
                      <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        {project.description}
                      </p>

                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                          Technologies Used
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/70 px-3 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-4">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#00dc82] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#06080b] transition hover:bg-[#00f593]"
                      >
                        <span>Live Preview</span>
                        <FiArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 transition hover:border-[#00dc82] hover:text-[#00dc82]"
                      >
                        <FaGithub className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ================= CAPABILITIES / SKILLS SECTION ================= */}
        <section id="capabilities" className="space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#00dc82]">
                • 03 / CAPABILITIES & STACK
              </p>
              <h2 className="mt-2 text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-white">
                TECHNICAL SKILLS
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-500 uppercase tracking-wider">
              Engineering Expertise
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {skills.map((cat, idx) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className={`rounded-3xl border p-8 space-y-6 transition hover:border-[#00dc82]/40 ${
                  isDark ? 'border-slate-800/80 bg-[#0d1117]/70' : 'border-slate-200 bg-white/90'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#00dc82]">0{idx + 1} //</span>
                    <h3 className="font-bold uppercase tracking-tight text-slate-900 dark:text-white">
                      {cat.category}
                    </h3>
                  </div>
                  <FiLayers className="h-4 w-4 text-slate-400" />
                </div>

                <div className="space-y-4">
                  {cat.items.map((skill, sIdx) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-slate-700 dark:text-slate-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-[#00dc82] font-bold">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-[#00dc82] to-[#0ea5e9]"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: sIdx * 0.08, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= TIMELINE & EDUCATION SECTION ================= */}
        <section id="timeline" className="space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#00dc82]">
                • 04 / TIMELINE & MILESTONES
              </p>
              <h2 className="mt-2 text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-slate-900 dark:text-white">
                EDUCATION & HONORS
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-500 uppercase tracking-wider">
              2023 — Present
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`lg:col-span-7 rounded-3xl border p-8 space-y-8 ${
                isDark ? 'border-slate-800/80 bg-[#0d1117]/70' : 'border-slate-200 bg-white/90'
              }`}
            >
              <div className="relative pl-8 border-l border-slate-300 dark:border-slate-800 space-y-8">
                <div className="relative">
                  <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-[#06080b] bg-[#00dc82]" />
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#00dc82]">
                    2023 — 2027 (Ongoing)
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                    B.Tech in Computer Science & Data Science
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {personal.college}
                  </p>
                  <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    Undergraduate program concentrating on modern software development, data
                    analytics, machine learning principles, database architectures, and distributed
                    computing.
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-[#06080b] bg-[#0ea5e9]" />
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
                    2024 — Present
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                    Independent Software Engineering & AI Projects
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Open Source & Applied Development
                  </p>
                  <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    Building modular React applications, AI automation tools, and backend services
                    focused on responsive, recruiter-ready software architecture.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`lg:col-span-5 rounded-3xl border p-8 space-y-6 ${
                isDark ? 'border-slate-800/80 bg-[#0d1117]/70' : 'border-slate-200 bg-white/90'
              }`}
            >
              <p className="font-mono text-xs uppercase tracking-widest text-[#00dc82]">
                Key Highlights
              </p>
              <div className="space-y-4">
                {achievements.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200/70 dark:border-slate-800/70 p-4"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00dc82]/15 text-[#00dc82] text-xs">
                      <FaCheck className="h-2.5 w-2.5" />
                    </span>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 py-3.5 font-mono text-xs font-bold uppercase tracking-wider transition hover:bg-[#00dc82] hover:text-[#06080b] dark:hover:bg-[#00dc82] dark:hover:text-[#06080b]"
                >
                  <span>Open Full Resume Modal</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <section id="contact" className="space-y-12">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#00dc82]">
              • 05 / GET IN TOUCH
            </p>
            <h2 className="mt-2 text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
              HAVE A PROJECT OR OPPORTUNITY? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00dc82] to-[#0ea5e9]">
                LET&apos;S TALK.
              </span>
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div
              className={`lg:col-span-7 rounded-3xl border p-8 sm:p-10 ${
                isDark ? 'border-slate-800/80 bg-[#0d1117]/70' : 'border-slate-200 bg-white/90'
              }`}
            >
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="font-mono text-xs uppercase tracking-wider text-slate-500">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      className={`w-full rounded-2xl border px-4 py-3.5 text-sm transition outline-none ${
                        isDark
                          ? 'border-slate-800 bg-[#131922] text-white focus:border-[#00dc82]'
                          : 'border-slate-300 bg-slate-50 text-slate-900 focus:border-[#00dc82]'
                      }`}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-xs uppercase tracking-wider text-slate-500">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      className={`w-full rounded-2xl border px-4 py-3.5 text-sm transition outline-none ${
                        isDark
                          ? 'border-slate-800 bg-[#131922] text-white focus:border-[#00dc82]'
                          : 'border-slate-300 bg-slate-50 text-slate-900 focus:border-[#00dc82]'
                      }`}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Your Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Tell me about your project, timeline, or engineering opportunity..."
                    className={`w-full rounded-2xl border px-4 py-3.5 text-sm transition outline-none resize-none ${
                      isDark
                        ? 'border-slate-800 bg-[#131922] text-white focus:border-[#00dc82]'
                        : 'border-slate-300 bg-slate-50 text-slate-900 focus:border-[#00dc82]'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#00dc82] py-4 font-mono text-xs font-bold uppercase tracking-wider text-[#06080b] transition hover:bg-[#00f593] hover:shadow-accent-glow"
                >
                  <FaPaperPlane className="h-3.5 w-3.5" />
                  <span>Send Message</span>
                </button>

                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-[#00dc82]/40 bg-[#00dc82]/10 p-4 font-mono text-xs text-[#00dc82] text-center"
                  >
                    Thank you! Your message has been received. I will respond shortly.
                  </motion.div>
                )}
              </form>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div
                className={`rounded-3xl border p-8 space-y-6 ${
                  isDark ? 'border-slate-800/80 bg-[#0d1117]/70' : 'border-slate-200 bg-white/90'
                }`}
              >
                <p className="font-mono text-xs uppercase tracking-widest text-[#00dc82]">
                  Direct Channels
                </p>

                <div className="space-y-4 font-mono text-xs">
                  <div className="p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-800/70 space-y-1">
                    <span className="text-slate-400">Email Address</span>
                    <div>
                      <a
                        href={`mailto:${personal.email}`}
                        className="text-sm font-bold text-slate-900 dark:text-white hover:text-[#00dc82] dark:hover:text-[#00dc82] transition"
                      >
                        {personal.email}
                      </a>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-800/70 space-y-1">
                    <span className="text-slate-400">WhatsApp Messaging</span>
                    <div>
                      <a
                        href={`https://wa.me/${personal.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-bold text-slate-900 dark:text-white hover:text-[#00dc82] dark:hover:text-[#00dc82] transition"
                      >
                        {personal.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-800/70 space-y-1">
                    <span className="text-slate-400">LinkedIn Profile</span>
                    <div>
                      <a
                        href={personal.linkedIn}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-bold text-slate-900 dark:text-white hover:text-[#00dc82] dark:hover:text-[#00dc82] transition"
                      >
                        linkedin.com/in/anand-tk
                      </a>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-800/70 space-y-1">
                    <span className="text-slate-400">GitHub Repositories</span>
                    <div>
                      <a
                        href={personal.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-bold text-slate-900 dark:text-white hover:text-[#00dc82] dark:hover:text-[#00dc82] transition"
                      >
                        github.com/anand01-glitch
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${personal.whatsapp}?text=Hi%20Anand%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20collaborate.`}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white py-4 font-mono text-xs font-bold uppercase tracking-wider transition shadow-sm"
              >
                <FaWhatsapp className="h-4 w-4" />
                <span>Quick WhatsApp Message</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200 dark:border-slate-800/80 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#00dc82] to-[#0ea5e9] font-mono text-xs font-black text-[#06080b]">
              A
            </span>
            <span className="font-mono text-xs uppercase tracking-wider font-bold">
              {personal.name} © 2026
            </span>
          </div>

          <p className="font-mono text-xs text-slate-500 uppercase tracking-wider text-center sm:text-right">
            Built with React, Framer Motion & Tailwind CSS
          </p>

          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 hover:border-[#00dc82] transition text-slate-600 dark:text-slate-400 hover:text-[#00dc82]"
            >
              <FaGithub className="h-3.5 w-3.5" />
            </a>
            <a
              href={personal.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 hover:border-[#00dc82] transition text-slate-600 dark:text-slate-400 hover:text-[#00dc82]"
            >
              <FaLinkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 hover:border-[#00dc82] transition text-slate-600 dark:text-slate-400 hover:text-[#00dc82]"
            >
              <FaEnvelope className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Scroll To Top Button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            aria-label="Scroll to top"
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#00dc82] text-[#06080b] shadow-accent-glow transition-transform hover:scale-110 hover:bg-[#00f593]"
          >
            <FaArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Printable Resume Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <div
            id="print-resume-modal"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative flex flex-col w-full max-w-4xl max-h-[90vh] rounded-3xl bg-white text-slate-900 shadow-2xl overflow-hidden font-sans"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#00dc82]" />
                  <span className="font-mono text-xs uppercase font-bold tracking-wider text-slate-800">
                    Anand T K — Resume Document
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="rounded-full bg-[#00dc82] hover:bg-[#00f593] text-[#06080b] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition"
                  >
                    Print / Save PDF
                  </button>
                  <button
                    onClick={() => setIsResumeOpen(false)}
                    className="rounded-full bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition"
                  >
                    Close
                  </button>
                </div>
              </div>

              <div id="printable-resume" className="flex-1 overflow-y-auto p-8 sm:p-12 text-slate-900 bg-white">
                <div className="max-w-3xl mx-auto space-y-8 text-left">
                  <div className="border-b-2 border-slate-950 pb-6 text-center space-y-2">
                    <h1 className="text-4xl font-black uppercase tracking-tight text-slate-950">
                      {personal.name}
                    </h1>
                    <p className="font-mono text-sm uppercase font-bold tracking-widest text-emerald-600">
                      {personal.title}
                    </p>
                    <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono text-xs text-slate-600 pt-2">
                      <span>{personal.email}</span>
                      <span>•</span>
                      <span>{personal.whatsappDisplay}</span>
                      <span>•</span>
                      <span>{personal.location}</span>
                      <span>•</span>
                      <a href={personal.github} className="underline text-emerald-600">
                        GitHub
                      </a>
                      <span>•</span>
                      <a href={personal.linkedIn} className="underline text-emerald-600">
                        LinkedIn
                      </a>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-mono text-xs uppercase font-bold tracking-widest text-slate-400 border-b border-slate-200 pb-1">
                      Education
                    </h2>
                    <div className="flex justify-between items-baseline">
                      <div>
                        <h3 className="font-bold text-base text-slate-950">
                          B.Tech in Computer Science & Data Science
                        </h3>
                        <p className="text-sm text-slate-700">{personal.college}</p>
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-600">
                        2023 – 2027
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-mono text-xs uppercase font-bold tracking-widest text-slate-400 border-b border-slate-200 pb-1">
                      Technical Capabilities
                    </h2>
                    <div className="grid gap-2 text-sm">
                      {skills.map((s) => (
                        <div
                          key={s.category}
                          className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-1 sm:gap-4"
                        >
                          <span className="font-mono text-xs font-bold text-slate-800">
                            {s.category}:
                          </span>
                          <span className="text-slate-700">
                            {s.items.map((i) => i.name).join(', ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h2 className="font-mono text-xs uppercase font-bold tracking-widest text-slate-400 border-b border-slate-200 pb-1">
                      Featured Projects
                    </h2>
                    {projects.map((p) => (
                      <div key={p.name} className="space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h3 className="font-bold text-base text-slate-950">{p.name}</h3>
                          <span className="font-mono text-xs text-emerald-600 font-semibold">
                            {p.technologies.join(' / ')}
                          </span>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">{p.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-mono text-xs uppercase font-bold tracking-widest text-slate-400 border-b border-slate-200 pb-1">
                      Key Highlights & Accomplishments
                    </h2>
                    <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                      {achievements.map((ach, idx) => (
                        <li key={idx}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
