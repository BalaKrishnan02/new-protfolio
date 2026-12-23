import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, FileText, FileWarning, GraduationCap, Briefcase } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { resolveAvailableResumeUrl } from '../utils/resume';

export function ResumeModal({ isOpen, onClose }) {
  const [pdfStatus, setPdfStatus] = useState('checking');
  const [resolvedUrl, setResolvedUrl] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    setPdfStatus('checking');
    setResolvedUrl(null);
    const controller = new AbortController();

    resolveAvailableResumeUrl(controller.signal)
      .then((url) => {
        if (url) {
          setResolvedUrl(url);
          setPdfStatus('available');
        } else {
          setPdfStatus('missing');
        }
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setPdfStatus('missing');
        }
      });

    return () => {
      controller.abort();
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col glass-panel border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-charcoal-950">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-lime-neon">
                  Curriculum Vitae
                </p>
                <h3
                  id="resume-modal-title"
                  className="font-display text-xl font-bold text-white"
                >
                  {PROFILE.name} — Resume
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                {pdfStatus === 'available' && resolvedUrl && (
                  <>
                    <a
                      href={resolvedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-cyan-neon/50 bg-cyan-neon/10 text-cyan-neon font-mono text-xs font-semibold hover:bg-cyan-neon hover:text-obsidian transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Tab</span>
                    </a>
                    <a
                      href={resolvedUrl}
                      download="Balakrishnan_S_Resume.pdf"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-lime-neon text-obsidian font-mono text-xs font-bold hover:bg-white transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </a>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-2 rounded-xl border border-white/15 bg-charcoal-900 text-zinc-300 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-6 bg-charcoal-950/75 min-h-[420px]">
              {pdfStatus === 'checking' && (
                <div className="h-full min-h-[340px] flex items-center justify-center font-mono text-xs text-muted-400">
                  Checking resume PDF asset...
                </div>
              )}

              {pdfStatus === 'available' && resolvedUrl && (
                <iframe
                  src={resolvedUrl}
                  title="Balakrishnan S. Resume PDF Preview"
                  className="w-full h-[70vh] rounded-xl border border-white/10 bg-white"
                />
              )}

              {pdfStatus === 'missing' && (
                <div className="max-w-2xl mx-auto space-y-6 py-4">
                  <div className="rounded-2xl border border-cyan-neon/35 bg-charcoal-900/90 p-5 flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-cyan-neon/10 border border-cyan-neon/35 text-cyan-neon shrink-0">
                      <FileWarning className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-white">
                        Resume PDF Not Yet Placed in Public Assets
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-muted-400 leading-relaxed">
                        Save your actual resume PDF in{' '}
                        <code className="text-lime-neon font-mono">public/assets/</code> as{' '}
                        <code className="text-lime-neon font-mono">resume.pdf</code> or{' '}
                        <code className="text-cyan-neon font-mono">
                          Balakrishnan_S_ATS_Resume_Updated_Zidio.pdf
                        </code>
                        . Once placed there, both the Hero <strong>Download Resume</strong> button
                        and this modal will stream and download your PDF automatically.
                      </p>
                    </div>
                  </div>

                  {/* Verified Summary Snapshot */}
                  <div className="rounded-2xl border border-white/10 bg-charcoal-900/75 p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div>
                        <h5 className="font-display text-lg font-bold text-white">
                          {PROFILE.name}
                        </h5>
                        <p className="font-mono text-xs text-lime-neon">{PROFILE.title}</p>
                      </div>
                      <FileText className="w-5 h-5 text-muted-400" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="rounded-xl border border-white/10 bg-charcoal-950 p-4">
                        <p className="flex items-center gap-1.5 font-mono text-cyan-neon uppercase mb-1.5">
                          <GraduationCap className="w-3.5 h-3.5" />
                          Education
                        </p>
                        <p className="font-semibold text-white">{PROFILE.education.degree}</p>
                        <p className="text-muted-400 mt-0.5">{PROFILE.education.institution}</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-charcoal-950 p-4">
                        <p className="flex items-center gap-1.5 font-mono text-lime-neon uppercase mb-1.5">
                          <Briefcase className="w-3.5 h-3.5" />
                          Internship
                        </p>
                        <p className="font-semibold text-white">{PROFILE.internship.role}</p>
                        <p className="text-muted-400 mt-0.5">{PROFILE.internship.organization}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
