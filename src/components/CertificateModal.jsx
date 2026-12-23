import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileWarning, FileText } from 'lucide-react';

export function CertificateModal({ certificate, onClose }) {
  const [availability, setAvailability] = useState('checking');

  useEffect(() => {
    if (!certificate) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    setAvailability('checking');
    const controller = new AbortController();

    fetch(certificate.previewUrl, { method: 'HEAD', signal: controller.signal })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        const isHtmlFallback = contentType.includes('text/html');
        if (res.ok && !isHtmlFallback) {
          setAvailability('available');
        } else {
          setAvailability('missing');
        }
      })
      .catch(() => setAvailability('missing'));

    return () => {
      controller.abort();
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col glass-panel border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-white/10 bg-charcoal-950">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-lime-neon">
                  {certificate.category}
                </p>
                <h3
                  id="certificate-modal-title"
                  className="font-display text-xl font-bold text-white mt-0.5"
                >
                  {certificate.title}
                </h3>
                <p className="text-xs text-muted-400 mt-0.5">{certificate.issuer}</p>
              </div>

              <div className="flex items-center gap-2">
                {availability === 'available' && (
                  <a
                    href={certificate.previewUrl}
                    download
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-lime-neon text-obsidian font-mono text-xs font-bold hover:bg-white transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-lg border border-white/15 bg-charcoal-900 text-zinc-300 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-6 bg-charcoal-950/75 min-h-[380px] flex items-center justify-center">
              {availability === 'checking' && (
                <div className="text-center font-mono text-xs text-muted-400">
                  Verifying certificate file...
                </div>
              )}

              {availability === 'available' && certificate.previewType === 'image' && (
                <img
                  src={certificate.previewUrl}
                  alt={certificate.title}
                  className="max-h-[70vh] w-auto rounded-xl border border-white/10 object-contain"
                />
              )}

              {availability === 'available' && certificate.previewType !== 'image' && (
                <iframe
                  src={certificate.previewUrl}
                  title={certificate.title}
                  className="w-full h-[65vh] rounded-xl border border-white/10 bg-white"
                />
              )}

              {availability === 'missing' && (
                <div className="max-w-lg text-center space-y-4 p-6 rounded-2xl border border-white/10 bg-charcoal-900/90">
                  <div className="mx-auto h-12 w-12 rounded-xl bg-cyan-neon/10 border border-cyan-neon/35 text-cyan-neon flex items-center justify-center">
                    <FileWarning className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-white">
                    Certificate Asset Ready for Upload
                  </h4>
                  <p className="text-sm text-muted-400 leading-relaxed">
                    Place your verified PDF or image file at{' '}
                    <code className="text-cyan-neon font-mono text-xs">
                      public{certificate.previewUrl}
                    </code>{' '}
                    (or update <code className="text-zinc-200">src/data/achievements.js</code>) to
                    enable live inline document preview and direct download.
                  </p>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-charcoal-950 border border-white/10 font-mono text-xs text-zinc-300">
                    <FileText className="w-3.5 h-3.5 text-lime-neon" />
                    <span>{certificate.previewUrl}</span>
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
