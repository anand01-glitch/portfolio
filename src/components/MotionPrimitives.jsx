import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion';

/* Hairline scroll progress bar */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[#E58B55]"
    />
  );
}

/* Precision studio cursor follower (desktop pointer devices only) */
export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 450, damping: 32 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const over = (e) => {
      const target = e.target.closest('a, button, [data-cursor="expand"]');
      setHovered(Boolean(target));
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    document.addEventListener('mouseleave', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      document.removeEventListener('mouseleave', leave);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: hovered ? 40 : 14,
        height: hovered ? 40 : 14,
        borderColor: hovered ? 'rgba(229, 139, 85, 0.9)' : 'rgba(241, 240, 236, 0.35)',
        backgroundColor: hovered ? 'rgba(229, 139, 85, 0.08)' : 'transparent',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="pointer-events-none fixed left-0 top-0 z-[80] hidden rounded-full border md:block"
    />
  );
}

/* Magnetic interactive button / link wrapper */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
  strength = 0.2,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 18 });
  const springY = useSpring(y, { stiffness: 280, damping: 18 });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(dx);
    y.set(dy);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        style={{ x: springX, y: springY }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileTap={{ scale: 0.97 }}
        className={className}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

/* Character-by-character masked editorial reveal */
export function CharReveal({ text, className = '', delay = 0 }) {
  const words = text.split(' ');
  let charCounter = 0;

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
          {word.split('').map((char, cIdx) => {
            const currentDelay = delay + charCounter * 0.018;
            charCounter += 1;
            return (
              <span key={cIdx} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: currentDelay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/* Scroll-triggered masked line reveal for section headings */
export function LineReveal({ children, className = '', delay = 0 }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* Cinematic clip-path reveal for project artwork & media */
export function MaskReveal({ children, className = '' }) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(12% 0% 12% 0%)', opacity: 0 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Consistent dark editorial section index bar */
export function SectionHeader({ index, label }) {
  return (
    <div className="flex items-center justify-between border-b border-[#292D34] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9298A1]">
      <div className="flex items-center gap-3">
        <span className="text-[#E58B55] font-semibold">[{index}]</span>
        <span>{label}</span>
      </div>
      <span className="hidden sm:inline-block">ANAND T K // STUDIO INDEX</span>
    </div>
  );
}
