import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Briefcase, Trophy, Award, Check } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/timeline';
import { SectionHeading } from './ui/SectionHeading';

const TIMELINE_ICONS = {
  GraduationCap,
  Briefcase,
  Trophy,
  Award,
};

export function TimelineSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-20 lg:py-28 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Background & Trajectory"
          title="Education & Engineering Experience"
          subtitle="Academic foundations in Information Technology paired with hands-on frontend internship delivery, hackathon sprints, and technical project building."
          accent="cyan"
        />

        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Static spine */}
          <div className="absolute left-5 sm:left-8 top-2 bottom-2 w-px bg-white/10" />

          {/* Scroll-reactive luminous progress spine */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-5 sm:left-8 top-2 bottom-2 w-[2px] bg-gradient-to-b from-lime-neon via-cyan-neon to-lime-neon shadow-[0_0_16px_rgba(200,255,0,0.6)]"
          />

          <div className="space-y-8">
            {TIMELINE_ITEMS.map((item, idx) => {
              const Icon = TIMELINE_ICONS[item.icon] || Award;
              const isCyan = item.accent === 'cyan';

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.06 }}
                  transition={{ duration: 0.24, delay: Math.min(idx * 0.03, 0.1) }}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Node marker */}
                  <div
                    className={`absolute left-1 sm:left-4 top-6 h-8 w-8 rounded-xl border flex items-center justify-center bg-charcoal-950 z-10 ${
                      isCyan
                        ? 'border-cyan-neon text-cyan-neon shadow-glow-cyan'
                        : 'border-lime-neon text-lime-neon shadow-glow-lime'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <article className="glass-panel brutal-card rounded-2xl p-6 sm:p-7 hover:border-white/25 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-md border font-mono text-[11px] uppercase tracking-wider font-semibold ${
                          isCyan
                            ? 'border-cyan-neon/35 bg-cyan-neon/10 text-cyan-neon'
                            : 'border-lime-neon/35 bg-lime-neon/10 text-lime-neon'
                        }`}
                      >
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-muted-400">{item.period}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-medium text-sm text-cyan-neon/90">
                      {item.organization}
                    </p>

                    <p className="mt-3 text-sm text-muted-400 leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-white/10 space-y-2">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isCyan ? 'text-cyan-neon' : 'text-lime-neon'
                            }`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
