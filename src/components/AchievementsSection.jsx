import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  FileCheck2,
  Trophy,
  BookOpenCheck,
  GraduationCap,
  Eye,
} from 'lucide-react';
import { ACHIEVEMENTS, ACHIEVEMENT_CATEGORIES } from '../data/achievements';
import { SectionHeading } from './ui/SectionHeading';

const CATEGORY_ICON = {
  'Hackathon Awards': Trophy,
  'Internship Certificates': FileCheck2,
  'Technical Workshops': BookOpenCheck,
  Certifications: Award,
  'Academic Achievements': GraduationCap,
};

export function AchievementsSection({ onOpenCertificate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems =
    selectedCategory === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === selectedCategory);

  return (
    <section id="achievements" className="relative py-20 lg:py-28 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Credentials & Honors"
          title="Achievements & Certifications"
          subtitle="Hackathon awards, internship credentials, technical workshops, certifications, and academic accomplishments with interactive certificate & PDF previews."
          accent="lime"
        />

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Filter achievements and certifications"
        >
          {ACHIEVEMENT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                data-cursor="interactive"
                className={`px-3.5 py-2 rounded-xl font-mono text-xs border transition-all ${
                  active
                    ? 'bg-lime-neon text-obsidian border-lime-neon font-bold shadow-brutal-dark'
                    : 'bg-charcoal-900/80 text-muted-400 border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item, idx) => {
            const Icon = CATEGORY_ICON[item.category] || Award;
            const isCyan = item.accent === 'cyan';

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.02, 0.08) }}
                className="group glass-panel brutal-card rounded-2xl p-6 flex flex-col justify-between hover:border-white/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span
                      className={`p-2.5 rounded-xl border ${
                        isCyan
                          ? 'bg-cyan-neon/10 border-cyan-neon/35 text-cyan-neon'
                          : 'bg-lime-neon/10 border-lime-neon/35 text-lime-neon'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>

                    <span className="px-2.5 py-1 rounded-md border border-white/10 bg-charcoal-950 font-mono text-[10px] uppercase tracking-wider text-muted-400">
                      {item.tag}
                    </span>
                  </div>

                  <p
                    className={`font-mono text-[11px] uppercase tracking-widest ${
                      isCyan ? 'text-cyan-neon' : 'text-lime-neon'
                    }`}
                  >
                    {item.category}
                  </p>

                  <h3 className="mt-1.5 font-display text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-zinc-300">{item.issuer}</p>

                  <p className="mt-3 text-xs sm:text-sm text-muted-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase text-muted-500">
                    {item.previewType === 'image' ? 'Image Asset' : 'PDF Document'}
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpenCertificate(item)}
                    data-cursor="interactive"
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-xs font-semibold border transition-colors ${
                      isCyan
                        ? 'border-cyan-neon/40 bg-cyan-neon/10 text-cyan-neon hover:bg-cyan-neon hover:text-obsidian'
                        : 'border-lime-neon/40 bg-lime-neon/10 text-lime-neon hover:bg-lime-neon hover:text-obsidian'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview Credential</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
