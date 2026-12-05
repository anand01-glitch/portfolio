import { AnimatePresence, motion } from 'framer-motion';
import { FiPrinter, FiX } from 'react-icons/fi';
import { experiences, personal, projects, skillGroups } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="print-resume-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0D10]/85 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col w-full max-w-4xl max-h-[90vh] border border-[#292D34] bg-white text-[#181A1F] shadow-2xl overflow-hidden"
          >
            {/* Dark Studio Modal Bar */}
            <div
              id="print-resume-controls"
              className="flex items-center justify-between border-b border-[#292D34] bg-[#12151A] px-6 py-4 text-[#F1F0EC]"
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F1F0EC]">
                ANAND T K — CURRICULUM VITAE
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 bg-[#E58B55] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0B0D10] transition hover:bg-[#F1F0EC]"
                >
                  <FiPrinter className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close resume"
                  className="flex h-9 w-9 items-center justify-center border border-[#292D34] text-[#F1F0EC] transition hover:border-[#E58B55] hover:text-[#E58B55]"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Document */}
            <div id="printable-resume" className="flex-1 overflow-y-auto p-8 sm:p-12">
              <div className="mx-auto max-w-3xl space-y-7 text-left">
                <div className="border-b-2 border-[#0B0D10] pb-5">
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0D10]">
                    {personal.name}
                  </h1>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-[#C26D3A]">
                    {personal.roleLine}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-[#5A5F6B]">
                    <span>{personal.email}</span>
                    <span>•</span>
                    <span>{personal.phoneDisplay}</span>
                    <span>•</span>
                    <a href={personal.linkedIn} target="_blank" rel="noreferrer" className="underline">
                      LinkedIn
                    </a>
                    <span>•</span>
                    <a href={personal.github} target="_blank" rel="noreferrer" className="underline">
                      GitHub
                    </a>
                  </div>
                </div>

                <section className="space-y-2">
                  <h2 className="border-b border-[#181A1F]/15 pb-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0D10]">
                    Education
                  </h2>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-base text-[#181A1F]">{personal.degree}</h3>
                      <p className="text-sm text-[#5A5F6B]">{personal.college}</p>
                    </div>
                    <span className="font-mono text-xs text-[#5A5F6B]">{personal.period}</span>
                  </div>
                </section>

                <section className="space-y-2">
                  <h2 className="border-b border-[#181A1F]/15 pb-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0D10]">
                    Technical Skills
                  </h2>
                  <div className="grid gap-2 text-sm">
                    {skillGroups.map((group) => (
                      <div
                        key={group.title}
                        className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4"
                      >
                        <span className="font-mono text-xs font-semibold text-[#181A1F]">
                          {group.title}:
                        </span>
                        <span className="text-[#5A5F6B]">
                          {group.items.map((item) => item.name).join(', ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-3">
                  <h2 className="border-b border-[#181A1F]/15 pb-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0D10]">
                    Experience &amp; Achievements
                  </h2>
                  <div className="space-y-2.5">
                    {experiences.map((exp) => (
                      <div key={exp.index} className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <span className="font-semibold text-sm text-[#181A1F]">
                            {exp.organisation} — {exp.role}
                          </span>
                          <p className="text-xs text-[#5A5F6B]">{exp.description}</p>
                        </div>
                        <span className="font-mono text-[11px] text-[#5A5F6B]">{exp.date}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-3">
                  <h2 className="border-b border-[#181A1F]/15 pb-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0B0D10]">
                    Projects
                  </h2>
                  <div className="space-y-3">
                    {projects.map((p) => (
                      <div key={p.id} className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-semibold text-sm text-[#181A1F]">{p.name}</h3>
                          <span className="font-mono text-[11px] text-[#C26D3A]">
                            {p.stack.join(' / ')}
                          </span>
                        </div>
                        <p className="text-xs text-[#5A5F6B] leading-relaxed">{p.shortDesc}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
