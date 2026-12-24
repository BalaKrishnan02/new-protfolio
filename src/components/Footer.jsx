import { Github, Linkedin, Mail, FileText, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { fastScrollToSection } from '../utils/scroll';
import { buildGmailComposeUrl } from '../utils/email';

export function Footer({ onOpenResume }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-charcoal-950/90 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-8 w-8 rounded-lg border border-lime-neon/60 bg-charcoal-900 flex items-center justify-center font-display text-xs font-bold text-lime-neon">
                {PROFILE.monogram}
              </span>
              <span className="font-display text-lg font-bold text-white">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-2 font-mono text-xs text-muted-400">{PROFILE.title}</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-3">
            {PROFILE.links.githubUrl ? (
              <a
                href={PROFILE.links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-charcoal-900 text-xs font-mono text-zinc-200 hover:border-lime-neon/50 hover:text-lime-neon transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ) : (
              <a
                href="#github"
                onClick={(e) => {
                  e.preventDefault();
                  fastScrollToSection('github', 72);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-charcoal-900 text-xs font-mono text-muted-400 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Activity</span>
              </a>
            )}

            {PROFILE.links.linkedinUrl ? (
              <a
                href={PROFILE.links.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-charcoal-900 text-xs font-mono text-zinc-200 hover:border-cyan-neon/50 hover:text-cyan-neon transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ) : null}

            {PROFILE.links.email ? (
              <a
                href={buildGmailComposeUrl(PROFILE.links.email)}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-charcoal-900 text-xs font-mono text-zinc-200 underline decoration-lime-neon/50 underline-offset-4 hover:border-lime-neon/50 hover:text-lime-neon transition-colors"
              >
                <Mail className="w-4 h-4 text-lime-neon" />
                <span>{PROFILE.links.email}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ) : (
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  fastScrollToSection('contact', 72);
                }}
                data-cursor="interactive"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-charcoal-900 text-xs font-mono text-zinc-200 hover:border-lime-neon/50 hover:text-lime-neon transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Form</span>
              </a>
            )}

            <button
              type="button"
              onClick={onOpenResume}
              data-cursor="interactive"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-cyan-neon/40 bg-cyan-neon/10 text-xs font-mono text-cyan-neon hover:bg-cyan-neon hover:text-obsidian transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs font-mono text-muted-500">
          <p>
            © {currentYear} {PROFILE.name} All rights reserved.
          </p>
          <p>Designed & Engineered with React, Vite, Tailwind CSS & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
