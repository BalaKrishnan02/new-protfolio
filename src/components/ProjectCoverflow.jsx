import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Maximize2,
  MoveHorizontal,
  Info,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SectionHeading } from './ui/SectionHeading';
import { ProjectVisual } from './ProjectVisual';

function getCircularOffset(index, activeIndex, total) {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export function ProjectCoverflow({ onSelectProject }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(1100);
  const [dragDelta, setDragDelta] = useState(0);
  const [linkNotice, setLinkNotice] = useState(null);

  const stageRef = useRef(null);
  const pointerState = useRef({
    active: false,
    startX: 0,
    startY: 0,
    moved: false,
  });

  const total = PROJECTS.length;

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setStageWidth(entry.contentRect.width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goNext = useCallback(() => {
    setLinkNotice(null);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setLinkNotice(null);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleCardJump = useCallback((index) => {
    setLinkNotice(null);
    setActiveIndex(index);
  }, []);

  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  // Pointer drag + mobile touch swipe handlers
  const onPointerDown = (e) => {
    if (e.target.closest('button, a')) return;
    pointerState.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  };

  const onPointerMove = (e) => {
    if (!pointerState.current.active) return;
    const dx = e.clientX - pointerState.current.startX;
    const dy = e.clientY - pointerState.current.startY;
    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      pointerState.current.moved = true;
      setDragDelta(Math.max(-120, Math.min(120, dx * 0.45)));
    }
  };

  const finishDrag = (e) => {
    if (!pointerState.current.active) return;
    const dx = e.clientX - pointerState.current.startX;
    pointerState.current.active = false;
    setDragDelta(0);

    if (Math.abs(dx) >= 48) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  // Responsive horizontal spacing for crisp left/center/right 3D framing
  const isCompact = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;
  const primaryOffset = isCompact ? stageWidth * 0.44 : isTablet ? 270 : 340;
  const secondaryOffset = isCompact ? stageWidth * 0.72 : isTablet ? 450 : 565;

  const activeProject = PROJECTS[activeIndex];

  const handleUnavailableLink = (label, project) => {
    setLinkNotice(
      `${label} URL for "${project.shortName}" is not configured yet — add the verified URL in src/data/projects.js.`
    );
  };

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-28 border-t border-white/10 overflow-hidden"
    >
      {/* Ambient studio lighting behind carousel */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[760px] rounded-full bg-gradient-to-r from-lime-neon/10 via-cyan-neon/10 to-lime-neon/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div className="flex-1 [&>div]:mb-0">
            <SectionHeading
              index="02"
              eyebrow="3D Coverflow Showcase"
              title="Selected Engineering Builds"
              subtitle="Drag, swipe, click side cards, or use keyboard arrows to cycle through six production-structured software systems in 3D perspective."
              accent="cyan"
            />
          </div>

          {/* Project Counter */}
          <div className="flex items-center self-start lg:self-end">
            <div className="px-4 py-2 rounded-xl border border-white/15 bg-charcoal-900 font-mono text-sm">
              <span className="text-lime-neon font-bold">{activeProject.number}</span>
              <span className="text-muted-500 mx-1.5">/</span>
              <span className="text-zinc-300">0{total}</span>
            </div>
          </div>
        </div>

        {/* Drag / Swipe hint */}
        <div className="flex items-center justify-between gap-4 mb-4 text-xs font-mono text-muted-400">
          <span className="inline-flex items-center gap-2">
            <MoveHorizontal className="w-4 h-4 text-lime-neon" />
            <span>Use side arrows, drag, or touch-swipe to switch projects</span>
          </span>
          <span className="hidden sm:inline text-muted-500">
            Keys: [←] [→] to navigate • Click active card for specs
          </span>
        </div>

        {/* 3D Coverflow Perspective Stage with Side Arrow Buttons */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured Software Projects 3D Coverflow"
          onKeyDown={handleStageKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          className="relative h-[535px] sm:h-[550px] w-full perspective-1400 select-none touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-neon/60 rounded-3xl"
        >
          {/* Left Side Arrow Button */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            data-cursor="interactive"
            className="absolute left-1 sm:left-3 lg:left-5 top-1/2 -translate-y-1/2 z-50 h-12 w-12 sm:h-14 sm:w-14 rounded-full border-2 border-lime-neon/75 bg-charcoal-950/90 backdrop-blur-md text-lime-neon shadow-[0_0_24px_rgba(200,255,0,0.4)] flex items-center justify-center transition-all duration-200 hover:bg-lime-neon hover:text-obsidian hover:scale-110 active:scale-95"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          {/* Right Side Arrow Button */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            data-cursor="interactive"
            className="absolute right-1 sm:right-3 lg:right-5 top-1/2 -translate-y-1/2 z-50 h-12 w-12 sm:h-14 sm:w-14 rounded-full border-2 border-cyan-neon/75 bg-charcoal-950/90 backdrop-blur-md text-cyan-neon shadow-[0_0_24px_rgba(0,240,255,0.4)] flex items-center justify-center transition-all duration-200 hover:bg-cyan-neon hover:text-obsidian hover:scale-110 active:scale-95"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>
          <div className="relative h-full w-full flex items-center justify-center preserve-3d">
            {PROJECTS.map((project, index) => {
              const offset = getCircularOffset(index, activeIndex, total);
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;
              const isCyan = project.accent === 'cyan';

              // Compute 3D Coverflow transform per signed slot
              let translateX = 0;
              let translateZ = 0;
              let scale = 1;
              let rotateY = 0;
              let opacity = 1;
              let zIndex = 40;

              if (offset === 0) {
                translateX = dragDelta;
                translateZ = 80;
                scale = 1;
                rotateY = dragDelta * -0.04;
                opacity = 1;
                zIndex = 40;
              } else if (absOffset === 1) {
                translateX = offset * primaryOffset + dragDelta * 0.65;
                translateZ = -120;
                scale = isCompact ? 0.82 : 0.85;
                rotateY = offset * -22;
                opacity = isCompact ? 0.68 : 0.86;
                zIndex = 25;
              } else if (absOffset === 2) {
                translateX = offset * secondaryOffset + dragDelta * 0.35;
                translateZ = -260;
                scale = 0.7;
                rotateY = offset * -34;
                opacity = isCompact ? 0 : 0.48;
                zIndex = 12;
              } else {
                translateX = 0;
                translateZ = -380;
                scale = 0.52;
                rotateY = 0;
                opacity = 0;
                zIndex = 1;
              }

              const cardWidthClass =
                'w-[300px] sm:w-[400px] md:w-[440px]';

              return (
                <motion.article
                  key={project.id}
                  initial={false}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    scale,
                    rotateY,
                    opacity,
                  }}
                  whileHover={
                    absOffset <= 1
                      ? {
                          y: -6,
                        }
                      : undefined
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 26,
                    mass: 0.82,
                  }}
                  style={{
                    zIndex,
                    transformStyle: 'preserve-3d',
                    pointerEvents: absOffset > 2 ? 'none' : 'auto',
                  }}
                  onClick={() => {
                    if (pointerState.current.moved) return;
                    if (isActive) {
                      onSelectProject(project);
                    } else {
                      handleCardJump(index);
                    }
                  }}
                  data-project-card="true"
                  data-cursor="project"
                  className={`group absolute ${cardWidthClass} rounded-2xl transition-all duration-300 project-card-surface overflow-hidden cursor-pointer ${
                    isActive
                      ? isCyan
                        ? 'border-2 border-cyan-neon shadow-[0_0_48px_-6px_rgba(0,240,255,0.6),0_18px_40px_-14px_rgba(200,255,0,0.28)] hover:shadow-[0_0_60px_-4px_rgba(0,240,255,0.75),0_22px_50px_-12px_rgba(200,255,0,0.38)]'
                        : 'border-2 border-lime-neon shadow-[0_0_48px_-6px_rgba(200,255,0,0.58),0_18px_40px_-14px_rgba(0,240,255,0.28)] hover:shadow-[0_0_60px_-4px_rgba(200,255,0,0.72),0_22px_50px_-12px_rgba(0,240,255,0.38)]'
                      : isCyan
                      ? 'border border-cyan-neon/50 shadow-[0_0_26px_-10px_rgba(0,240,255,0.35)] hover:border-cyan-neon hover:shadow-[0_0_34px_-6px_rgba(0,240,255,0.55)]'
                      : 'border border-lime-neon/50 shadow-[0_0_26px_-10px_rgba(200,255,0,0.32)] hover:border-lime-neon hover:shadow-[0_0_34px_-6px_rgba(200,255,0,0.5)]'
                  }`}
                >
                  {/* Luminous top edge highlight */}
                  <div
                    className={`h-[2px] w-full ${
                      isCyan
                        ? 'bg-gradient-to-r from-lime-neon via-cyan-neon to-lime-neon'
                        : 'bg-gradient-to-r from-cyan-neon via-lime-neon to-cyan-neon'
                    }`}
                  />

                  {/* Top Card Strip */}
                  <div className="px-5 pt-4 pb-3 flex items-center justify-between gap-2 border-b border-white/15 bg-white/[0.02]">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isCyan ? 'text-cyan-neon' : 'text-lime-neon'
                        }`}
                      >
                        {project.number}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-300 truncate">
                        {project.category}
                      </span>
                    </div>
                    {isActive && (
                      <span
                        className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold uppercase ${
                          isCyan
                            ? 'bg-cyan-neon/20 text-cyan-neon border border-cyan-neon/50'
                            : 'bg-lime-neon/20 text-lime-neon border border-lime-neon/50'
                        }`}
                      >
                        Active
                      </span>
                    )}
                  </div>

                  {/* Thumbnail / Domain Preview */}
                  <div className="p-4 pb-0">
                    <ProjectVisual project={project} className="h-44 sm:h-48 w-full" />
                  </div>

                  {/* Content Body */}
                  <div className="p-5 flex flex-col">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug line-clamp-1 group-hover:text-lime-neon transition-colors">
                      {project.name}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-zinc-200 leading-relaxed line-clamp-3 min-h-[3.75rem]">
                      {project.shortDescription}
                    </p>

                    {/* Tech Stack Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md border border-cyan-neon/25 bg-charcoal-800/90 font-mono text-[11px] text-zinc-100"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md border border-lime-neon/30 bg-charcoal-800/90 font-mono text-[11px] text-lime-neon">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons on Active Card */}
                    <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-3 gap-2">
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          data-cursor="interactive"
                          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-lime-neon text-obsidian font-mono text-[11px] font-bold hover:bg-white transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUnavailableLink('Live Demo', project);
                          }}
                          title="Add verified demoUrl in src/data/projects.js"
                          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border border-white/20 bg-charcoal-800/95 text-zinc-200 hover:text-white hover:border-lime-neon/60 font-mono text-[11px] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-lime-neon" />
                          <span>Live Demo</span>
                        </button>
                      )}

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          data-cursor="interactive"
                          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border border-cyan-neon/40 bg-charcoal-800 text-white hover:border-cyan-neon hover:text-cyan-neon font-mono text-[11px] font-semibold transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUnavailableLink('GitHub Source Code', project);
                          }}
                          title="Add verified repoUrl in src/data/projects.js"
                          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border border-white/20 bg-charcoal-800/95 text-zinc-200 hover:text-white hover:border-cyan-neon/60 font-mono text-[11px] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5 text-cyan-neon" />
                          <span>GitHub</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(project);
                        }}
                        data-cursor="interactive"
                        className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg font-mono text-[11px] font-bold transition-colors ${
                          isCyan
                            ? 'bg-cyan-neon text-obsidian hover:bg-white'
                            : 'bg-lime-neon text-obsidian hover:bg-white'
                        }`}
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Honest Link Status Notice when user clicks an unlinked repo/demo button */}
        {linkNotice && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-3 max-w-2xl rounded-xl border border-cyan-neon/35 bg-charcoal-900/95 px-4 py-2.5 flex items-center gap-2.5 text-xs text-zinc-200"
          >
            <Info className="w-4 h-4 text-cyan-neon shrink-0" />
            <span className="flex-1">{linkNotice}</span>
            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              className="font-mono text-lime-neon hover:underline shrink-0"
            >
              Open Details
            </button>
          </motion.div>
        )}

        {/* Purely visual progress dots (no bottom clickable buttons) */}
        <div className="mt-6 flex items-center justify-center gap-2" aria-hidden="true">
          {PROJECTS.map((project, index) => {
            const selected = index === activeIndex;
            return (
              <span
                key={project.id}
                className={`h-2 rounded-full transition-all duration-300 ${
                  selected
                    ? project.accent === 'cyan'
                      ? 'w-9 bg-cyan-neon shadow-glow-cyan'
                      : 'w-9 bg-lime-neon shadow-glow-lime'
                    : 'w-2 bg-white/20'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
