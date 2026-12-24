import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Mail,
  Github,
  Linkedin,
  Lock,
  Copy,
  Check,
  ExternalLink,
  Info,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import {
  getConfiguredContactChannel,
  submitContactMessage,
  validateContactForm,
} from '../services/contactService';
import { SectionHeading } from './ui/SectionHeading';

const INITIAL_FIELDS = {
  fullName: '',
  email: '',
  company: '',
  subject: '',
  message: '',
  honeypot: '',
};

export function ContactSection() {
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const mountedAtRef = useRef(Date.now());
  const lastSubmittedAtRef = useRef(0);
  const channel = getConfiguredContactChannel();

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateContactForm(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before sending.',
      });
      return;
    }

    // Cooldown spam check (15 seconds between confirmed sends)
    const now = Date.now();
    if (lastSubmittedAtRef.current && now - lastSubmittedAtRef.current < 15000) {
      setStatus({
        type: 'error',
        message: 'Please wait a few seconds before sending another message.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const result = await submitContactMessage({
        ...fields,
        elapsedMs: Date.now() - mountedAtRef.current,
      });

      if (result.activationRequired) {
        setStatus({
          type: 'info',
          message: `One-time activation email sent by FormSubmit to ${result.recipient}. Open that Gmail inbox (also check Spam), click "Activate Form" once, then click Send Message again so your inquiry delivers.`,
        });
      } else if (result.confirmed) {
        lastSubmittedAtRef.current = Date.now();
        setFields(INITIAL_FIELDS);
        setErrors({});
        setStatus({
          type: 'success',
          message: `Message confirmed and delivered to ${PROFILE.links.email || 'inbox'} via ${result.provider}. Thank you for reaching out!`,
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Unable to deliver your message right now.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Direct Inquiry"
          title="Let’s Build Something Impactful"
          subtitle="Open to software engineering internships, entry-level SDE roles, and freelance frontend/full-stack product builds. Messages are dispatched only via verified delivery channels."
          accent="cyan"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Bento Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.24 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="glass-panel brutal-card rounded-2xl p-6 space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-lime-neon">
                  Recruiter & Client Desk
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {PROFILE.name}
                </h3>
                <p className="text-sm text-muted-400 mt-1">{PROFILE.title}</p>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/10">
                {PROFILE.links.email ? (
                  <div className="rounded-xl border border-white/10 bg-charcoal-950/80 p-3.5 space-y-3 hover:border-lime-neon/45 transition-colors">
                    <a
                      href={`mailto:${PROFILE.links.email}`}
                      data-cursor="interactive"
                      className="flex items-center gap-3 group"
                    >
                      <Mail className="w-4 h-4 text-lime-neon shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] uppercase text-muted-500">Email</p>
                        <p className="text-xs sm:text-sm text-white group-hover:text-lime-neon transition-colors truncate">
                          {PROFILE.links.email}
                        </p>
                      </div>
                    </a>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(PROFILE.links.email).then(() => {
                            setCopiedEmail(true);
                            setTimeout(() => setCopiedEmail(false), 2000);
                          });
                        }}
                        data-cursor="interactive"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/15 bg-charcoal-900 font-mono text-[11px] text-zinc-200 hover:border-lime-neon/60 hover:text-lime-neon transition-colors"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3 h-3 text-lime-neon" />
                            <span className="text-lime-neon">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                          PROFILE.links.email
                        )}${
                          fields.subject ? `&su=${encodeURIComponent(fields.subject)}` : ''
                        }${
                          fields.message ? `&body=${encodeURIComponent(fields.message)}` : ''
                        }`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="interactive"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-cyan-neon/40 bg-cyan-neon/10 font-mono text-[11px] text-cyan-neon hover:bg-cyan-neon hover:text-obsidian transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Open in Gmail</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-charcoal-950/80 p-3.5">
                    <Mail className="w-4 h-4 text-muted-500 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase text-muted-500">Public Email</p>
                      <p className="text-xs text-muted-400">
                        Configure <code className="text-cyan-neon">VITE_PUBLIC_EMAIL</code> in .env
                      </p>
                    </div>
                  </div>
                )}

                {PROFILE.links.linkedinUrl ? (
                  <a
                    href={PROFILE.links.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="interactive"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-charcoal-950/80 p-3.5 hover:border-cyan-neon/50 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-cyan-neon shrink-0" />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase text-muted-500">LinkedIn</p>
                      <p className="text-xs sm:text-sm text-white truncate">Connect on LinkedIn</p>
                    </div>
                  </a>
                ) : null}

                {PROFILE.links.githubUrl ? (
                  <a
                    href={PROFILE.links.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="interactive"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-charcoal-950/80 p-3.5 hover:border-lime-neon/50 transition-colors"
                  >
                    <Github className="w-4 h-4 text-lime-neon shrink-0" />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase text-muted-500">GitHub</p>
                      <p className="text-xs sm:text-sm text-white truncate">
                        @{PROFILE.links.githubUsername || 'GitHub'}
                      </p>
                    </div>
                  </a>
                ) : null}
              </div>

              {/* Security & Delivery Status Box */}
              <div className="rounded-xl border border-white/10 bg-charcoal-950 p-4 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-neon">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Zero-Simulation Delivery</span>
                </div>
                <p className="text-xs text-muted-400 leading-relaxed">
                  Active channel:{' '}
                  <span className="text-zinc-200 font-mono">
                    {channel
                      ? `${channel.provider.toUpperCase()}${channel.recipient ? ` → ${channel.recipient}` : ''}`
                      : 'NOT CONFIGURED'}
                  </span>
                  . Credentials remain strictly server-side or in environment configuration—never
                  hardcoded in client bundles.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.24, delay: 0.04 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel brutal-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              {/* Honeypot field hidden from human visitors & screen readers */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input
                  id="website"
                  name="honeypot"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={fields.honeypot}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Full Name <span className="text-lime-neon">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={fields.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    placeholder="Alex Morgan"
                    className={`w-full rounded-xl border bg-charcoal-950/90 px-4 py-3 text-sm text-white placeholder:text-muted-600 focus:outline-none focus:ring-2 transition-colors ${
                      errors.fullName
                        ? 'border-red-400/70 focus:ring-red-400/30'
                        : 'border-white/15 focus:border-lime-neon focus:ring-lime-neon/25'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Email Address <span className="text-lime-neon">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={fields.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    placeholder="recruiter@company.com"
                    className={`w-full rounded-xl border bg-charcoal-950/90 px-4 py-3 text-sm text-white placeholder:text-muted-600 focus:outline-none focus:ring-2 transition-colors ${
                      errors.email
                        ? 'border-red-400/70 focus:ring-red-400/30'
                        : 'border-white/15 focus:border-cyan-neon focus:ring-cyan-neon/25'
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="company"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Company Name <span className="text-muted-500">(Optional)</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={fields.company}
                    onChange={handleChange}
                    placeholder="Acme Software Pvt Ltd"
                    className="w-full rounded-xl border border-white/15 bg-charcoal-950/90 px-4 py-3 text-sm text-white placeholder:text-muted-600 focus:outline-none focus:border-lime-neon focus:ring-2 focus:ring-lime-neon/25 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-mono text-xs uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    Subject <span className="text-lime-neon">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={fields.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    placeholder="SDE Internship / Freelance Project"
                    className={`w-full rounded-xl border bg-charcoal-950/90 px-4 py-3 text-sm text-white placeholder:text-muted-600 focus:outline-none focus:ring-2 transition-colors ${
                      errors.subject
                        ? 'border-red-400/70 focus:ring-red-400/30'
                        : 'border-white/15 focus:border-cyan-neon focus:ring-cyan-neon/25'
                    }`}
                  />
                  {errors.subject && (
                    <p id="subject-error" className="mt-1.5 text-xs text-red-400">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs uppercase tracking-wider text-zinc-300 mb-2"
                >
                  Message <span className="text-lime-neon">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={fields.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  placeholder="Share details about the role, project scope, or timeline..."
                  className={`w-full rounded-xl border bg-charcoal-950/90 px-4 py-3 text-sm text-white placeholder:text-muted-600 focus:outline-none focus:ring-2 transition-colors resize-y ${
                    errors.message
                      ? 'border-red-400/70 focus:ring-red-400/30'
                      : 'border-white/15 focus:border-lime-neon focus:ring-lime-neon/25'
                  }`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Banner */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="rounded-xl border border-lime-neon/45 bg-lime-neon/10 p-4 flex items-start gap-3 text-sm text-lime-neon"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'info' && (
                <div
                  role="status"
                  className="rounded-xl border border-cyan-neon/50 bg-cyan-neon/10 p-4 flex items-start gap-3 text-sm text-cyan-neon"
                >
                  <Info className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-400/45 bg-red-500/10 p-4 flex items-start gap-3 text-sm text-red-300"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-400">
                  <Lock className="w-3.5 h-3.5 text-cyan-neon" />
                  Protected by honeypot & validation checks
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  {PROFILE.links.email && (
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                        PROFILE.links.email
                      )}&su=${encodeURIComponent(
                        fields.subject || 'Portfolio Inquiry'
                      )}&body=${encodeURIComponent(
                        [
                          fields.fullName ? `From: ${fields.fullName}` : '',
                          fields.email ? `Email: ${fields.email}` : '',
                          fields.company ? `Company: ${fields.company}` : '',
                          '',
                          fields.message || '',
                        ]
                          .filter(Boolean)
                          .join('\n')
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="interactive"
                      className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl border border-cyan-neon/45 bg-cyan-neon/10 text-cyan-neon font-mono text-xs font-semibold hover:bg-cyan-neon hover:text-obsidian transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Gmail</span>
                    </a>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-cursor="interactive"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-lime-neon text-obsidian font-display font-bold text-sm tracking-tight shadow-brutal transition-all hover:bg-white disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
