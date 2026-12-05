import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowDown,
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiPhone,
  FiX,
} from 'react-icons/fi';
import {
  experiences,
  interests,
  personal,
  projects,
  skillGroups,
} from './data/portfolioData';
import {
  CharReveal,
  CustomCursor,
  LineReveal,
  MagneticButton,
  MaskReveal,
  ScrollProgress,
  SectionHeader,
} from './components/MotionPrimitives';
import HeroBlueprint from './components/HeroBlueprint';
import ProjectArtwork from './components/ProjectArtwork';
import CaseStudyModal from './components/CaseStudyModal';
import ResumeModal from './components/ResumeModal';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeSkillGroup, setActiveSkillGroup] = useState('All');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0 }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setFormSent(false), 5000);
  };

  const visibleSkillGroups =
    activeSkillGroup === 'All'
      ? skillGroups
      : skillGroups.filter((g) => g.title === activeSkillGroup);

  return (
    <div className="relative min-h-screen bg-[#0B0D10] text-[#F1F0EC] studio-grid">
      <ScrollProgress />
      <CustomCursor />

      {/* ================= INTELLIGENT STICKY NAVIGATION ================= */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#292D34] bg-[#0B0D10]/92 backdrop-blur-md py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Monogram & Identity */}
          <button
            onClick={() => scrollTo('home')}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center border border-[#292D34] bg-[#181C22] font-mono text-xs font-semibold text-[#F1F0EC] transition-colors group-hover:border-[#E58B55] group-hover:text-[#E58B55]">
              ATK
            </span>
            <div className="hidden sm:block">
              <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[#F1F0EC]">
                {personal.name}
              </span>
              <span className="block font-mono text-[10px] text-[#9298A1]">
                Software Developer
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'text-[#F1F0EC] font-semibold'
                      : 'text-[#9298A1] hover:text-[#F1F0EC]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-x-3.5 bottom-0.5 h-[1.5px] bg-[#E58B55]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <MagneticButton
              onClick={() => setIsResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 border border-[#292D34] bg-[#12151A] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F1F0EC] transition hover:border-[#E58B55] hover:text-[#E58B55]"
            >
              <FiDownload className="h-3.5 w-3.5" />
              <span>Resume</span>
            </MagneticButton>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center border border-[#292D34] bg-[#12151A] text-[#F1F0EC] md:hidden"
            >
              {mobileMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* ================= MOBILE NAVIGATION DRAWER ================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0D10] px-6 pt-24 pb-10 text-[#F1F0EC] md:hidden"
          >
            <div className="space-y-2">
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05 }}
                  onClick={() => scrollTo(item.id)}
                  className="flex w-full items-baseline justify-between border-b border-[#292D34] py-4 text-left"
                >
                  <span className="text-3xl font-bold tracking-tight">{item.label}</span>
                  <span className="font-mono text-xs text-[#E58B55]">0{idx + 1}</span>
                </motion.button>
              ))}
            </div>

            <div className="space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsResumeOpen(true);
                }}
                className="flex w-full items-center justify-center gap-2 border border-[#292D34] bg-[#181C22] py-3.5 font-mono text-xs uppercase tracking-widest text-[#F1F0EC]"
              >
                <FiDownload className="h-4 w-4" />
                <span>Download Resume</span>
              </button>
              <div className="flex justify-between font-mono text-[11px] text-[#9298A1]">
                <span>{personal.email}</span>
                <span>{personal.phoneDisplay}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= MAIN CONTENT ================= */}
      <main>
        {/* ================= 01. DRAMATIC MINIMAL HERO ================= */}
        <section
          id="home"
          className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-24 sm:pb-32"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-8">
              {/* Availability & Location */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-center gap-4"
              >
                <div className="inline-flex items-center gap-2.5 border border-[#292D34] bg-[#12151A] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F1F0EC]">
                  <span className="h-1.5 w-1.5 bg-[#E58B55]" />
                  <span>Available for Opportunities</span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9298A1]">
                  {personal.location}
                </span>
              </motion.div>

              {/* Name & Headline */}
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs sm:text-sm uppercase tracking-[0.22em]"
                >
                  <span className="text-[#E58B55] font-semibold">{personal.name}</span>
                  <span className="text-[#292D34]">/</span>
                  <span className="text-[#9298A1]">Software Developer</span>
                </motion.div>

                <h1 className="text-4xl sm:text-6xl xl:text-[4.5rem] font-bold leading-[1.01] tracking-editorial text-[#F1F0EC]">
                  <CharReveal text="Engineering ideas into" delay={0.14} />{' '}
                  <span className="font-serif italic font-normal text-[#E58B55]">
                    <CharReveal text="digital" delay={0.44} />
                  </span>{' '}
                  <CharReveal text="experiences." delay={0.58} />
                </h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.68 }}
                className="max-w-xl text-base sm:text-lg leading-relaxed text-[#9298A1]"
              >
                Frontend Developer &amp; Computer Science student specialising in Data Science.
                Focused on building practical software applications, clean interfaces, and
                data-driven tools.
              </motion.p>

              {/* CTA Group */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <MagneticButton
                  onClick={() => scrollTo('projects')}
                  className="inline-flex items-center gap-3 bg-[#E58B55] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0D10] transition-colors hover:bg-[#F1F0EC]"
                >
                  <span>View Projects</span>
                  <FiArrowDown className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollTo('contact')}
                  className="inline-flex items-center gap-2.5 border border-[#292D34] bg-[#12151A] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#F1F0EC] transition-colors hover:border-[#E58B55] hover:text-[#E58B55]"
                >
                  <span>Let&apos;s Connect</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#9298A1] underline underline-offset-4 transition-colors hover:text-[#F1F0EC]"
                >
                  <FiDownload className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </MagneticButton>
              </motion.div>
            </div>

            {/* Right Interactive 3D Geometry Schematic */}
            <div className="lg:col-span-5">
              <HeroBlueprint />
            </div>
          </div>
        </section>

        {/* ================= 02. ABOUT SECTION ================= */}
        <section id="about" className="border-t border-[#292D34] bg-[#12151A] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-16">
            <SectionHeader index="01" label="About & Background" />

            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-8">
                <LineReveal>
                  <h2 className="text-3xl sm:text-5xl font-bold leading-[1.08] tracking-editorial text-[#F1F0EC]">
                    Bridging{' '}
                    <span className="font-serif italic font-normal text-[#E58B55]">
                      interface craft
                    </span>{' '}
                    with practical engineering and data-driven thinking.
                  </h2>
                </LineReveal>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6 }}
                  className="text-base sm:text-lg leading-relaxed text-[#9298A1]"
                >
                  I am Anand T K, a Computer Science and Engineering student specialising in Data
                  Science at{' '}
                  <strong className="text-[#F1F0EC] font-medium">{personal.college}</strong>. I
                  build practical software applications, responsive web experiences, and
                  intelligent tools that solve real-world problems with clarity.
                </motion.p>

                {/* Architectural Metadata Table */}
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#292D34]">
                  <div className="border-b sm:border-r border-[#292D34] py-5 sm:pr-6">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9298A1]">
                      Institution
                    </span>
                    <span className="mt-1.5 block text-sm font-medium text-[#F1F0EC]">
                      {personal.college}
                    </span>
                  </div>
                  <div className="border-b border-[#292D34] py-5 sm:pl-6">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9298A1]">
                      Academic Track
                    </span>
                    <span className="mt-1.5 block text-sm font-medium text-[#F1F0EC]">
                      {personal.degree}
                    </span>
                  </div>
                  <div className="border-b sm:border-b-0 sm:border-r border-[#292D34] py-5 sm:pr-6">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9298A1]">
                      Timeline
                    </span>
                    <span className="mt-1.5 block font-mono text-sm font-medium text-[#F1F0EC]">
                      {personal.period}
                    </span>
                  </div>
                  <div className="py-5 sm:pl-6">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9298A1]">
                      Primary Focus
                    </span>
                    <span className="mt-1.5 block text-sm font-medium text-[#E58B55]">
                      Frontend, Full-Stack &amp; Applied AI
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Interests Index */}
              <div className="lg:col-span-5">
                <div className="border border-[#292D34] bg-[#181C22] p-7 sm:p-8">
                  <div className="flex items-center justify-between border-b border-[#292D34] pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9298A1]">
                      Core Interests
                    </span>
                    <span className="font-mono text-[11px] text-[#E58B55]">06 AREAS</span>
                  </div>

                  <ul className="divide-y divide-[#292D34]">
                    {interests.map((interest, idx) => (
                      <motion.li
                        key={interest}
                        initial={{ opacity: 0, x: 14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.06, duration: 0.45 }}
                        className="group flex items-center justify-between py-4"
                      >
                        <span className="text-base font-medium text-[#F1F0EC] transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#E58B55]">
                          {interest}
                        </span>
                        <span className="font-mono text-xs text-[#9298A1]">0{idx + 1}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 03. TECHNICAL SKILLS SECTION ================= */}
        <section id="skills" className="border-t border-[#292D34] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-14">
            <SectionHeader index="02" label="Technical Capabilities" />

            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <LineReveal>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-editorial text-[#F1F0EC]">
                  Tools &amp;{' '}
                  <span className="font-serif italic font-normal text-[#E58B55]">
                    Technologies
                  </span>
                </h2>
              </LineReveal>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
                {['All', ...skillGroups.map((g) => g.title)].map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={activeSkillGroup === tab}
                    onClick={() => setActiveSkillGroup(tab)}
                    className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      activeSkillGroup === tab
                        ? 'border-[#E58B55] bg-[#E58B55] text-[#0B0D10] font-semibold'
                        : 'border-[#292D34] bg-[#12151A] text-[#9298A1] hover:border-[#F1F0EC]/40 hover:text-[#F1F0EC]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {visibleSkillGroups.map((group) => (
                <motion.div
                  key={group.title}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                  className="border border-[#292D34] bg-[#181C22] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between border-b border-[#292D34] pb-4">
                      <div>
                        <span className="font-mono text-xs text-[#E58B55]">{group.index} //</span>
                        <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#F1F0EC]">
                          {group.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#9298A1]">
                        {group.items.length} Items
                      </span>
                    </div>
                    <p className="mt-3 font-mono text-[11px] text-[#9298A1]">{group.subtitle}</p>

                    <div className="mt-6 space-y-2.5">
                      {group.items.map((skill) => (
                        <div
                          key={skill.name}
                          className="group flex items-baseline justify-between border border-[#292D34] bg-[#12151A] px-4 py-3 transition-colors hover:border-[#E58B55]/60"
                        >
                          <span className="font-medium text-sm text-[#F1F0EC] group-hover:text-[#E58B55] transition-colors">
                            {skill.name}
                          </span>
                          <span className="font-mono text-[10px] text-[#9298A1] text-right ml-3">
                            {skill.note}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 04. SELECTED PROJECTS (DARK CASE STUDIES) ================= */}
        <section
          id="projects"
          className="border-t border-[#292D34] bg-[#12151A] py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-16">
            <SectionHeader index="03" label="Selected Works — Case Studies" />

            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <LineReveal>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-editorial text-[#F1F0EC]">
                  Featured{' '}
                  <span className="font-serif italic font-normal text-[#E58B55]">Projects</span>
                </h2>
              </LineReveal>
              <p className="max-w-md text-sm text-[#9298A1]">
                Practical software applications, local-first AI tools, and data science projects.
              </p>
            </div>

            <div className="space-y-16 sm:space-y-24">
              {projects.map((project, index) => {
                const isReversed = index % 2 === 1;
                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="group grid gap-8 lg:grid-cols-12 lg:items-stretch border-t border-[#292D34] pt-10"
                  >
                    {/* Visual Artwork Column with Cinematic Mask Reveal */}
                    <div
                      data-cursor="expand"
                      onClick={() => setSelectedProject(project)}
                      className={`lg:col-span-6 cursor-pointer transition-transform duration-300 hover:-translate-y-1 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <MaskReveal className="h-full">
                        <ProjectArtwork type={project.artwork} />
                      </MaskReveal>
                    </div>

                    {/* Editorial Copy & Actions Column */}
                    <div
                      className={`lg:col-span-6 flex flex-col justify-between space-y-6 ${
                        isReversed ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                      }`}
                    >
                      <div className="space-y-5">
                        <div className="flex items-baseline justify-between">
                          <span className="font-mono text-4xl sm:text-5xl font-bold tracking-tight text-[#292D34]">
                            {project.id}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E58B55]">
                            {project.category}
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-4xl font-bold tracking-editorial text-[#F1F0EC]">
                          {project.name}
                        </h3>

                        <p className="text-base leading-relaxed text-[#9298A1]">
                          {project.shortDesc}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="border border-[#292D34] bg-[#181C22] px-3 py-1 font-mono text-[11px] text-[#F1F0EC]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-4">
                        <MagneticButton
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2.5 bg-[#E58B55] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0D10] transition-colors hover:bg-[#F1F0EC]"
                        >
                          <span>View Project</span>
                          <FiArrowUpRight className="h-4 w-4" />
                        </MagneticButton>

                        {project.live && (
                          <MagneticButton
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 border border-[#292D34] bg-[#181C22] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F1F0EC] transition-colors hover:border-[#E58B55] hover:text-[#E58B55]"
                          >
                            <span>Live Demo</span>
                            <FiArrowUpRight className="h-3.5 w-3.5" />
                          </MagneticButton>
                        )}

                        {project.github && (
                          <MagneticButton
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 border border-[#292D34] bg-[#181C22] px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#F1F0EC] transition-colors hover:border-[#E58B55] hover:text-[#E58B55]"
                          >
                            <FiGithub className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </MagneticButton>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 05. EXPERIENCE & ACHIEVEMENTS ================= */}
        <section id="experience" className="border-t border-[#292D34] bg-[#0B0D10] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-16">
            <SectionHeader index="04" label="Experience & Milestones" />

            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4 space-y-4">
                <LineReveal>
                  <h2 className="text-3xl sm:text-5xl font-bold leading-tight tracking-editorial text-[#F1F0EC]">
                    Internships &amp;{' '}
                    <span className="font-serif italic font-normal text-[#E58B55]">
                      Milestones
                    </span>
                  </h2>
                </LineReveal>
                <p className="text-sm sm:text-base leading-relaxed text-[#9298A1]">
                  Hands-on internships in MERN stack, full-stack web development, and AI, alongside
                  verified academic and community participation.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#292D34] border-y border-[#292D34]">
                {experiences.map((exp, idx) => (
                  <motion.div
                    key={exp.index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.07, duration: 0.5 }}
                    className="group grid gap-4 py-7 sm:grid-cols-12 sm:items-baseline transition-colors hover:bg-[#181C22]/70 px-2 sm:px-4"
                  >
                    <div className="sm:col-span-3 flex items-center gap-3 font-mono text-xs text-[#9298A1]">
                      <span className="text-[#E58B55]">{exp.index}</span>
                      <span>{exp.date}</span>
                    </div>

                    <div className="sm:col-span-7 space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-semibold text-[#F1F0EC] group-hover:text-[#E58B55] transition-colors">
                        {exp.organisation} — {exp.role}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#9298A1]">{exp.description}</p>
                    </div>

                    <div className="sm:col-span-2 sm:text-right">
                      <span className="inline-block border border-[#292D34] bg-[#12151A] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9298A1]">
                        {exp.type}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 06. CLOSING & CONTACT SECTION ================= */}
        <section id="contact" className="border-t border-[#292D34] bg-[#12151A] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-16">
            <SectionHeader index="05" label="Contact & Inquiries" />

            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-10">
                <LineReveal>
                  <h2 className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.04] tracking-editorial text-[#F1F0EC]">
                    Have an idea?{' '}
                    <span className="font-serif italic font-normal text-[#E58B55]">
                      Let&apos;s build
                    </span>{' '}
                    something meaningful.
                  </h2>
                </LineReveal>

                <div className="divide-y divide-[#292D34] border-y border-[#292D34]">
                  <a
                    href={`mailto:${personal.email}`}
                    className="group flex items-center justify-between py-4 transition-colors hover:text-[#E58B55]"
                  >
                    <div className="flex items-center gap-3">
                      <FiMail className="h-4 w-4 text-[#E58B55]" />
                      <span className="font-mono text-xs uppercase tracking-wider text-[#9298A1]">
                        Email
                      </span>
                    </div>
                    <span className="text-sm sm:text-base font-medium">{personal.email}</span>
                  </a>

                  <a
                    href={`tel:${personal.phone}`}
                    className="group flex items-center justify-between py-4 transition-colors hover:text-[#E58B55]"
                  >
                    <div className="flex items-center gap-3">
                      <FiPhone className="h-4 w-4 text-[#E58B55]" />
                      <span className="font-mono text-xs uppercase tracking-wider text-[#9298A1]">
                        Phone
                      </span>
                    </div>
                    <span className="font-mono text-sm sm:text-base font-medium">
                      {personal.phoneDisplay}
                    </span>
                  </a>

                  <a
                    href={personal.linkedIn}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between py-4 transition-colors hover:text-[#E58B55]"
                  >
                    <div className="flex items-center gap-3">
                      <FiLinkedin className="h-4 w-4 text-[#E58B55]" />
                      <span className="font-mono text-xs uppercase tracking-wider text-[#9298A1]">
                        LinkedIn
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium">
                      <span>anand-tk-770719287</span>
                      <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>

                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between py-4 transition-colors hover:text-[#E58B55]"
                  >
                    <div className="flex items-center gap-3">
                      <FiGithub className="h-4 w-4 text-[#E58B55]" />
                      <span className="font-mono text-xs uppercase tracking-wider text-[#9298A1]">
                        GitHub
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium">
                      <span>anand01-glitch</span>
                      <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </div>

                <div className="flex flex-wrap gap-3">
                  <MagneticButton
                    onClick={() => setIsResumeOpen(true)}
                    className="inline-flex items-center gap-2.5 bg-[#E58B55] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0D10] transition-colors hover:bg-[#F1F0EC]"
                  >
                    <FiDownload className="h-4 w-4" />
                    <span>Download Resume</span>
                  </MagneticButton>
                </div>
              </div>

              <div className="lg:col-span-6">
                <form
                  onSubmit={handleFormSubmit}
                  className="border border-[#292D34] bg-[#181C22] p-7 sm:p-10 space-y-6"
                >
                  <div className="border-b border-[#292D34] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9298A1]">
                    Direct Message
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#9298A1]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full border border-[#292D34] bg-[#0B0D10] px-4 py-3 text-sm text-[#F1F0EC] placeholder:text-[#9298A1]/50 outline-none transition-colors focus:border-[#E58B55]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#9298A1]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full border border-[#292D34] bg-[#0B0D10] px-4 py-3 text-sm text-[#F1F0EC] placeholder:text-[#9298A1]/50 outline-none transition-colors focus:border-[#E58B55]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#9298A1]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about the role, project, or collaboration..."
                      className="w-full resize-none border border-[#292D34] bg-[#0B0D10] px-4 py-3 text-sm text-[#F1F0EC] placeholder:text-[#9298A1]/50 outline-none transition-colors focus:border-[#E58B55]"
                    />
                  </div>

                  <MagneticButton
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 bg-[#E58B55] py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0D10] transition-colors hover:bg-[#F1F0EC]"
                  >
                    <span>Send Message</span>
                    <FiArrowUpRight className="h-4 w-4" />
                  </MagneticButton>

                  {formSent && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border border-[#E58B55]/40 bg-[#E58B55]/10 px-4 py-3 font-mono text-xs text-[#E58B55]"
                    >
                      Message noted. You can also reach me directly at {personal.email}.
                    </motion.p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER COLOPHON ================= */}
      <footer className="border-t border-[#292D34] bg-[#0B0D10] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8 lg:px-12 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9298A1]">
          <span>© 2026 {personal.name}</span>
          <span>Software Developer · CSE with Data Science</span>
          <button
            onClick={() => scrollTo('home')}
            className="text-[#F1F0EC] underline underline-offset-4 transition-colors hover:text-[#E58B55]"
          >
            Back to Top
          </button>
        </div>
      </footer>

      {/* Modals */}
      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
