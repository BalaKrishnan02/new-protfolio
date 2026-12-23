import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Layers,
  Cpu,
  AlertCircle,
} from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel border border-white/15 rounded-2xl shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 border-b border-white/10 bg-charcoal-950/90 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-lime-neon">
                    PROJECT {project.number}
                  </span>
                  <span className="text-muted-500">•</span>
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-neon">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white"
                >
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="p-2 rounded-xl border border-white/15 bg-charcoal-900 text-zinc-300 hover:text-white hover:border-white/35 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              <ProjectVisual project={project} className="h-56 sm:h-64 w-full" />

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-lime-neon mb-2">
                  Architecture Overview
                </h4>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-charcoal-950/75 p-4">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-neon mb-2">
                  <Layers className="w-4 h-4" />
                  <span>Problem Addressed</span>
                </h4>
                <p className="text-sm text-muted-400 leading-relaxed">
                  {project.problemSolved}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-white mb-3">
                  Core Functional Capabilities
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-charcoal-900/70 p-3 text-xs sm:text-sm text-zinc-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-lime-neon shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white mb-3">
                  <Cpu className="w-4 h-4 text-cyan-neon" />
                  <span>Technology Stack</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg border border-white/15 bg-charcoal-900 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verified External Links or Honest Configuration Prompt */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-lime-neon text-obsidian font-display font-bold text-sm hover:bg-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Live Demo</span>
                    </a>
                  ) : null}

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon font-display font-semibold text-sm hover:bg-cyan-neon hover:text-obsidian transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Repository</span>
                    </a>
                  ) : null}
                </div>

                {(!project.demoUrl || !project.repoUrl) && (
                  <p className="flex items-center gap-2 text-xs font-mono text-muted-400">
                    <AlertCircle className="w-4 h-4 text-cyan-neon shrink-0" />
                    <span>
                      Add verified {!project.demoUrl && !project.repoUrl ? 'demoUrl & repoUrl' : !project.demoUrl ? 'demoUrl' : 'repoUrl'} in{' '}
                      <code className="text-zinc-200">src/data/projects.js</code>
                    </span>
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
