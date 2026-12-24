import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default');
  const [isTyping, setIsTyping] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Snappy, fluid spring follow for the neon cyan outer ring
  const ringX = useSpring(mouseX, { stiffness: 520, damping: 32, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 520, damping: 32, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) {
      return undefined;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      setIsTyping(false);

      const target = e.target;
      if (target instanceof Element) {
        // Dedicated non-obstructive cursor styling across the entire Contact Box
        if (target.closest('[data-contact-box]')) {
          if (target.closest('a, button')) {
            setCursorMode('contact-action');
          } else {
            setCursorMode('typing');
          }
          return;
        }

        const customAttr = target.closest('[data-cursor]')?.getAttribute('data-cursor');
        if (customAttr) {
          setCursorMode(customAttr);
        } else if (
          target.closest('a, button, input, textarea, select, [role="tab"], [data-project-card]')
        ) {
          setCursorMode('interactive');
        } else {
          setCursorMode('default');
        }
      }
    };

    const handleKeyDown = (e) => {
      if (
        e.target instanceof Element &&
        e.target.closest('input, textarea')
      ) {
        setIsTyping(true);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const isTypingMode = cursorMode === 'typing';
  const isContactAction = cursorMode === 'contact-action';
  const isProject = cursorMode === 'view' || cursorMode === 'project';
  const isExpanded = cursorMode === 'interactive' || isProject || cursorMode === 'portrait';

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      {isTypingMode ? (
        /* Sleek Stylish Cyber I-Beam Cursor inside Contact Box (never blocks typed text) */
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: isTyping ? 0.28 : 0.95,
            scale: 1,
          }}
          transition={{ duration: 0.12 }}
          className="fixed top-0 left-0 flex flex-col items-center justify-center"
        >
          <span className="block h-[2px] w-2.5 rounded-full bg-lime-neon shadow-[0_0_8px_#C8FF00]" />
          <span className="block h-5 w-[2px] bg-cyan-neon shadow-[0_0_10px_#00F0FF]" />
          <span className="block h-[2px] w-2.5 rounded-full bg-lime-neon shadow-[0_0_8px_#C8FF00]" />
        </motion.div>
      ) : (
        <>
          {/* Glowing Neon Cyan Circular Ring */}
          <motion.div
            style={{
              x: ringX,
              y: ringY,
              translateX: '-50%',
              translateY: '-50%',
            }}
            animate={{
              width: isProject ? 60 : isExpanded ? 48 : isContactAction ? 36 : 32,
              height: isProject ? 60 : isExpanded ? 48 : isContactAction ? 36 : 32,
              borderWidth: isExpanded ? 2.5 : 2,
              borderColor: isContactAction
                ? '#C8FF00'
                : isExpanded
                ? '#00F0FF'
                : 'rgba(0, 240, 255, 0.92)',
              backgroundColor: isContactAction
                ? 'rgba(200, 255, 0, 0.08)'
                : isProject
                ? 'rgba(0, 240, 255, 0.14)'
                : isExpanded
                ? 'rgba(0, 240, 255, 0.1)'
                : 'rgba(0, 240, 255, 0.03)',
              boxShadow: isContactAction
                ? '0 0 18px rgba(200, 255, 0, 0.6)'
                : isExpanded
                ? '0 0 24px rgba(0, 240, 255, 0.75), inset 0 0 12px rgba(0, 240, 255, 0.25)'
                : '0 0 14px rgba(0, 240, 255, 0.55)',
            }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className="fixed top-0 left-0 rounded-full border-solid flex items-center justify-center"
          />

          {/* Bright Lime-Green Center Dot (hidden on contact buttons for crisp text visibility) */}
          {!isContactAction && (
            <motion.div
              style={{
                x: mouseX,
                y: mouseY,
                translateX: '-50%',
                translateY: '-50%',
                boxShadow: '0 0 10px #C8FF00, 0 0 18px rgba(200, 255, 0, 0.85)',
              }}
              animate={{
                scale: isExpanded ? 1.25 : 1,
              }}
              transition={{ duration: 0.12 }}
              className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full bg-lime-neon"
            />
          )}
        </>
      )}
    </div>
  );
}
