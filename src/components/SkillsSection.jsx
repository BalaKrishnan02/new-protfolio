import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Layout,
  Server,
  Terminal,
  Database,
  Cloud,
  Wrench,
  Cable,
  Compass,
  Atom,
  Palette,
  Sparkles,
  Code2,
  Cpu,
  Webhook,
  ShieldCheck,
  Braces,
  Coffee,
  FileCode2,
  TableProperties,
  Layers,
  GitFork,
  Globe,
  UploadCloud,
  Lock,
  Zap,
  GitBranch,
  MonitorCog,
  ArrowLeftRight,
  Github,
  MailCheck,
  Blocks,
  Accessibility,
  CheckCircle2,
  Rocket,
  ShieldAlert,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { SectionHeading } from './ui/SectionHeading';

const ICON_MAP = {
  Layout,
  Server,
  Terminal,
  Database,
  Cloud,
  Wrench,
  Cable,
  Compass,
  Atom,
  Palette,
  Sparkles,
  Code2,
  Cpu,
  Webhook,
  ShieldCheck,
  Braces,
  Coffee,
  FileCode2,
  TableProperties,
  Layers,
  GitFork,
  Globe,
  UploadCloud,
  Lock,
  Zap,
  GitBranch,
  MonitorCog,
  ArrowLeftRight,
  Github,
  MailCheck,
  Blocks,
  Accessibility,
  CheckCircle2,
  Rocket,
};

function getGridSpan(id) {
  switch (id) {
    case 'frontend':
      return 'lg:col-span-7';
    case 'backend':
      return 'lg:col-span-5';
    case 'languages':
    case 'database':
    case 'cloud':
      return 'lg:col-span-4';
    case 'tools':
      return 'lg:col-span-3';
    case 'api':
      return 'lg:col-span-4';
    case 'practices':
      return 'lg:col-span-5';
    default:
      return 'lg:col-span-4';
  }
}

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="relative py-20 lg:py-28 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="flex-1 [&>div]:mb-0">
            <SectionHeading
              index="01"
              eyebrow="Technical Matrix"
              title="Engineering Capabilities & Stack"
              subtitle="Organized across eight core software engineering domains—focusing on verified capabilities, architectural clarity, and real production workflows."
              accent="lime"
            />
          </div>

          <div className="inline-flex items-center gap-2 self-start lg:self-end px-3.5 py-2 rounded-xl border border-white/10 bg-charcoal-900/90 text-xs text-muted-400 font-mono">
            <ShieldAlert className="w-3.5 h-3.5 text-cyan-neon shrink-0" />
            <span>Capability-mapped • No arbitrary % scores</span>
          </div>
        </div>

        {/* Category Quick Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8"
          role="tablist"
          aria-label="Filter skills by engineering category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            data-cursor="interactive"
            className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-all border ${
              activeFilter === 'all'
                ? 'bg-lime-neon text-obsidian border-lime-neon font-bold shadow-brutal-dark'
                : 'bg-charcoal-900/80 text-muted-400 border-white/10 hover:text-white hover:border-white/25'
            }`}
          >
            All 8 Domains
          </button>
          {SKILL_CATEGORIES.map((category) => {
            const isSelected = activeFilter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(category.id)}
                data-cursor="interactive"
                className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all border ${
                  isSelected
                    ? 'bg-cyan-neon text-obsidian border-cyan-neon font-bold'
                    : 'bg-charcoal-900/80 text-muted-400 border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Bento Grid 2.0 Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {visibleCategories.map((category, idx) => {
            const CategoryIcon = ICON_MAP[category.icon] || Code2;
            const isCyan = category.accent === 'cyan';
            const spanClass =
              activeFilter === 'all' ? getGridSpan(category.id) : 'lg:col-span-12';

            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.02, 0.1) }}
                className={`group relative glass-panel brutal-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${spanClass} ${
                  isCyan
                    ? 'hover:border-cyan-neon/50 hover:shadow-[0_18px_45px_-20px_rgba(0,240,255,0.28)]'
                    : 'hover:border-lime-neon/50 hover:shadow-[0_18px_45px_-20px_rgba(200,255,0,0.25)]'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span
                      className={`font-mono text-[11px] tracking-widest uppercase ${
                        isCyan ? 'text-cyan-neon' : 'text-lime-neon'
                      }`}
                    >
                      {category.code}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">
                      {category.title}
                    </h3>
                  </div>

                  <div
                    className={`p-2.5 rounded-xl border transition-colors ${
                      isCyan
                        ? 'bg-cyan-neon/10 border-cyan-neon/30 text-cyan-neon group-hover:bg-cyan-neon group-hover:text-obsidian'
                        : 'bg-lime-neon/10 border-lime-neon/30 text-lime-neon group-hover:bg-lime-neon group-hover:text-obsidian'
                    }`}
                  >
                    <CategoryIcon className="w-5 h-5" />
                  </div>
                </div>

                <p className="text-sm text-muted-400 leading-relaxed mb-5">
                  {category.summary}
                </p>

                {/* Skill Item Tiles */}
                <div
                  className={`grid gap-3 ${
                    category.items.length >= 4 && activeFilter === 'all' && (category.id === 'frontend' || category.id === 'practices')
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : activeFilter !== 'all'
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                      : 'grid-cols-1'
                  }`}
                >
                  {category.items.map((item) => {
                    const ItemIcon = ICON_MAP[item.icon] || Terminal;
                    return (
                      <div
                        key={item.name}
                        className="group/item rounded-xl border border-white/10 bg-charcoal-950/75 p-3.5 transition-all duration-200 hover:border-white/25 hover:bg-charcoal-900"
                      >
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <span
                            className={`p-1.5 rounded-lg border border-white/10 bg-charcoal-850 ${
                              isCyan ? 'text-cyan-neon' : 'text-lime-neon'
                            } transition-transform duration-200 group-hover/item:scale-110`}
                          >
                            <ItemIcon className="w-3.5 h-3.5" />
                          </span>
                          <span className="font-display text-sm font-semibold text-white">
                            {item.name}
                          </span>
                        </div>
                        <p className="text-xs text-muted-400 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
