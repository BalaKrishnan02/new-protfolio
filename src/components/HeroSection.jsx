import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Eye,
  GraduationCap,
  Briefcase,
  Layers,
  Terminal,
  Sparkles,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

const LINE_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.04 + i * 0.06,
      duration: 0.34,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export function HeroSection({ onOpenResume, onDownloadResume, onScrollToProjects }) {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Background atmospheric glow + grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-[size:52px_52px] opacity-55" />
      <div className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-lime-neon/10 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/4 -right-24 h-[460px] w-[460px] rounded-full bg-cyan-neon/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-column desktop layout: photo ALWAYS on right on lg+ screens */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Availability Indicator */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-lime-neon/35 bg-charcoal-900/90 backdrop-blur-md mb-6 shadow-[0_0_20px_-6px_rgba(200,255,0,0.4)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-neon opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-lime-neon" />
              </span>
              <span className="font-mono text-xs tracking-wide text-lime-neon font-medium">
                {PROFILE.availability.text}
              </span>
            </motion.div>

            {/* Large Animated Typography: CODE. BUILD. SHIP. */}
            <h1 className="font-display font-bold tracking-tighter leading-[0.94] select-none">
              <span className="sr-only">CODE. BUILD. SHIP. — {PROFILE.name}</span>
              <div aria-hidden="true" className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-5xl sm:text-6xl xl:text-[5.25rem]">
                <motion.span
                  custom={0}
                  initial="hidden"
                  animate="visible"
                  variants={LINE_VARIANTS}
                  className="text-white"
                >
                  CODE.
                </motion.span>
                <motion.span
                  custom={1}
                  initial="hidden"
                  animate="visible"
                  variants={LINE_VARIANTS}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon via-white to-cyan-neon"
                >
                  BUILD.
                </motion.span>
                <motion.span
                  custom={2}
                  initial="hidden"
                  animate="visible"
                  variants={LINE_VARIANTS}
                  className="inline-block px-3 py-0.5 rounded-lg bg-lime-neon text-obsidian shadow-brutal-dark"
                >
                  SHIP.
                </motion.span>
              </div>
            </h1>

            {/* Identity & Role */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.32 }}
              className="mt-7 space-y-2"
            >
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {PROFILE.name}
                </h2>
                <span className="px-2.5 py-0.5 rounded border border-white/15 bg-charcoal-850 font-mono text-[11px] uppercase tracking-widest text-cyan-neon">
                  Portfolio v2.0
                </span>
              </div>
              <p className="font-mono text-sm sm:text-base text-lime-neon/95 font-medium">
                {PROFILE.title}
              </p>
            </motion.div>

            {/* Strong Professional Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.32 }}
              className="mt-5 max-w-2xl text-base sm:text-[17px] text-zinc-300 leading-relaxed"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onDownloadResume}
                data-cursor="interactive"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-lime-neon text-obsidian font-display font-bold text-sm sm:text-base tracking-tight border border-lime-neon shadow-brutal transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-white active:translate-y-0"
              >
                <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={onScrollToProjects}
                data-cursor="interactive"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-charcoal-900 text-white font-display font-semibold text-sm sm:text-base tracking-tight border border-white/15 hover:border-cyan-neon/60 hover:bg-charcoal-800 transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4 text-cyan-neon transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                data-cursor="interactive"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl border border-white/10 bg-charcoal-950/80 text-muted-400 hover:text-white hover:border-white/25 font-mono text-xs uppercase tracking-wider transition-colors"
                aria-label="Preview Resume in Modal"
              >
                <Eye className="w-4 h-4 text-lime-neon" />
                <span>Preview CV</span>
              </button>

              {PROFILE.links.email && (
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  title={PROFILE.links.email}
                  data-cursor="interactive"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl border border-cyan-neon/35 bg-cyan-neon/10 text-cyan-neon hover:bg-cyan-neon hover:text-obsidian font-mono text-xs uppercase tracking-wider transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Me</span>
                </a>
              )}
            </motion.div>

            {/* Bento Info Strip (Strictly verified facts) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.32 }}
              className="mt-10 w-full grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <div className="glass-panel brutal-card rounded-xl p-3.5 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-lime-neon/10 border border-lime-neon/25 text-lime-neon shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-500">
                    Education
                  </p>
                  <p className="text-xs font-semibold text-white truncate mt-0.5">
                    B.Tech IT • CGPA 7.56/10
                  </p>
                </div>
              </div>

              <div className="glass-panel brutal-card rounded-xl p-3.5 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan-neon/10 border border-cyan-neon/25 text-cyan-neon shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-500">
                    Internships
                  </p>
                  <p className="text-xs font-semibold text-white truncate mt-0.5">
                    Zidio & AICTE Edunet
                  </p>
                </div>
              </div>

              <div className="glass-panel brutal-card rounded-xl p-3.5 flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white/5 border border-white/15 text-white shrink-0">
                  <Layers className="w-4 h-4 text-lime-neon" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-500">
                    Featured Builds
                  </p>
                  <p className="text-xs font-semibold text-white truncate mt-0.5">
                    6 Core Systems
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Portrait Photo Frame (Stays on right on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative group w-full max-w-[380px] sm:max-w-[420px]"
              data-cursor="portrait"
            >
              {/* Sophisticated Circular Ambient Glow */}
              <div className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-lime-neon/30 via-cyan-neon/20 to-transparent blur-3xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Outer Brutalist Glass Showcase Card */}
              <div className="relative glass-panel rounded-[2rem] border border-white/15 p-6 sm:p-8 shadow-2xl transition-transform duration-500 group-hover:scale-[1.015]">
                {/* Top technical bar */}
                <div className="flex items-center justify-between mb-5 font-mono text-[11px] text-muted-400">
                  <span className="inline-flex items-center gap-1.5 text-lime-neon">
                    <Terminal className="w-3.5 h-3.5" />
                    DEV_PROFILE
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300">
                    B.TECH IT
                  </span>
                </div>

                {/* Circular Portrait Container with Animated Borders */}
                <div className="relative mx-auto aspect-square w-60 sm:w-72 flex items-center justify-center">
                  {/* Rotating outer dashed ring */}
                  <div className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-cyan-neon/50 animate-spin-slow" />
                  {/* Reverse rotating subtle arc ring */}
                  <div className="pointer-events-none absolute -inset-6 rounded-full border border-lime-neon/25 border-t-lime-neon/80 border-r-transparent animate-spin-reverse" />

                  {/* Glowing circular frame */}
                  <div className="relative h-full w-full rounded-full p-1.5 bg-gradient-to-br from-lime-neon via-cyan-neon to-charcoal-700 shadow-glow-lime transition-all duration-500 group-hover:shadow-glow-cyan">
                    <div className="relative h-full w-full rounded-full overflow-hidden bg-charcoal-950 flex items-center justify-center">
                      {!photoError ? (
                        <img
                          src={PROFILE.assets.photoPath}
                          alt={`${PROFILE.name} — Software Developer Portrait`}
                          onError={() => setPhotoError(true)}
                          className="h-full w-full object-cover object-center scale-[1.03] transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="relative h-full w-full flex flex-col items-center justify-center bg-gradient-to-b from-charcoal-800 via-charcoal-900 to-obsidian text-center px-5">
                          <div className="absolute inset-0 bg-grid-dark bg-[size:20px_20px] opacity-60" />
                          <div className="relative z-10 flex flex-col items-center">
                            <div className="h-20 w-20 rounded-full border border-lime-neon/40 bg-charcoal-950/90 flex items-center justify-center shadow-glow-lime mb-3">
                              <span className="font-display text-3xl font-bold tracking-tight text-gradient-lime">
                                {PROFILE.monogram}
                              </span>
                            </div>
                            <p className="font-display text-sm font-semibold text-white">
                              {PROFILE.name}
                            </p>
                            <p className="mt-1 font-mono text-[10px] leading-snug text-muted-400">
                              Add portrait at
                              <br />
                              <span className="text-cyan-neon">public/assets/profile.jpg</span>
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Subtle sheen overlay on hover */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300" />
                    </div>
                  </div>
                </div>

                {/* Bottom Studio Caption */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-white">Engineering Focus</p>
                    <p className="text-[11px] text-muted-400">
                      Web Apps • Healthcare & Civic Tech
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-lime-neon/10 border border-lime-neon/30 font-mono text-[11px] text-lime-neon">
                    <Sparkles className="w-3 h-3" />
                    <span>BUILD</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
