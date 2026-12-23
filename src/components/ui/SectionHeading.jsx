import { motion } from 'framer-motion';

export function SectionHeading({ index, eyebrow, title, subtitle, accent = 'lime' }) {
  const accentText = accent === 'cyan' ? 'text-cyan-neon' : 'text-lime-neon';
  const accentBorder = accent === 'cyan' ? 'border-cyan-neon/35 bg-cyan-neon/10' : 'border-lime-neon/35 bg-lime-neon/10';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 md:mb-14"
    >
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <span
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-xs tracking-widest uppercase ${accentBorder} ${accentText}`}
        >
          <span className="font-bold">{index}</span>
          <span className="opacity-50">//</span>
          <span>{eyebrow}</span>
        </span>
        <div className="hidden sm:block h-px flex-1 max-w-[140px] bg-gradient-to-r from-white/20 to-transparent" />
      </div>

      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-4 max-w-2xl text-sm sm:text-base text-muted-400 leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
