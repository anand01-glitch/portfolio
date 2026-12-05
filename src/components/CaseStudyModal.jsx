import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiX } from 'react-icons/fi';
import ProjectArtwork from './ProjectArtwork';

export default function CaseStudyModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0B0D10]/85 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[#292D34] bg-[#12151A] text-[#F1F0EC]"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#292D34] bg-[#12151A]/95 px-6 py-4 backdrop-blur-sm">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9298A1]">
                <span className="text-[#E58B55] font-semibold">CASE STUDY {project.id}</span>
                <span className="mx-2">/</span>
                <span>{project.category}</span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 items-center justify-center border border-[#292D34] text-[#F1F0EC] transition hover:border-[#E58B55] hover:text-[#E58B55]"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-8">
              <div>
                <h2
                  id="case-study-title"
                  className="text-3xl sm:text-4xl font-bold tracking-editorial text-[#F1F0EC]"
                >
                  {project.name}
                </h2>
                <p className="mt-3 text-base sm:text-lg text-[#9298A1] leading-relaxed">
                  {project.shortDesc}
                </p>
              </div>

              <div className="h-64">
                <ProjectArtwork type={project.artwork} />
              </div>

              <div className="grid gap-8 sm:grid-cols-12 border-t border-[#292D34] pt-6">
                <div className="sm:col-span-7 space-y-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9298A1]">
                    System Overview
                  </p>
                  <p className="text-sm sm:text-base text-[#F1F0EC]/85 leading-relaxed">
                    {project.architectureSummary}
                  </p>

                  <p className="pt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9298A1]">
                    Key Capabilities
                  </p>
                  <ul className="space-y-2 text-sm text-[#F1F0EC]/85">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E58B55]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sm:col-span-5 space-y-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9298A1] mb-3">
                      Technology Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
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

                  <div className="space-y-2.5 pt-2">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-between bg-[#E58B55] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#0B0D10] transition hover:bg-[#F1F0EC]"
                      >
                        <span>Open Live Demo</span>
                        <FiArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-between border border-[#292D34] bg-[#181C22] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#F1F0EC] transition hover:border-[#E58B55] hover:text-[#E58B55]"
                      >
                        <span>View Source on GitHub</span>
                        <FiGithub className="h-4 w-4" />
                      </a>
                    ) : (
                      <a
                        href="https://github.com/anand01-glitch"
                        target="_blank"
                        rel="noreferrer"
                        className="flex w-full items-center justify-between border border-[#292D34] bg-[#181C22] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#F1F0EC] transition hover:border-[#E58B55] hover:text-[#E58B55]"
                      >
                        <span>Explore GitHub Profile</span>
                        <FiGithub className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
