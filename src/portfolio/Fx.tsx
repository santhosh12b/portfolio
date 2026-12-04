import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { sfx, sound, useSoundEnabled } from './sound';

/** Speaker button that turns the sound effects on and off. */
export function SoundToggle({ className = '' }: { className?: string }) {
  const on = useSoundEnabled();
  const Icon = on ? Volume2 : VolumeX;
  return (
    <button
      type="button"
      onClick={() => sound.set(!on)}
      aria-pressed={on}
      aria-label={on ? 'Turn sound effects off' : 'Turn sound effects on'}
      title={on ? 'Sound on' : 'Sound off'}
      className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-colors ${className}`}
    >
      <Icon className="h-4 w-4" />
      {!on && <span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-ping rounded-full bg-sun" />}
    </button>
  );
}

/** Reading progress: a little paper plane flies across the top as you scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const left = useTransform(p, (v) => `calc(${v * 100}% - ${v * 22}px)`);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1" aria-hidden="true">
      <motion.div className="h-[3px] origin-left bg-gradient-to-r from-sun via-sky to-ink" style={{ scaleX: p }} />
      <motion.svg viewBox="0 0 64 48" className="absolute -top-[5px] h-4 w-[22px] drop-shadow-[0_2px_3px_rgba(30,60,120,.35)]" style={{ left }}>
        <path d="M2 22 62 2 40 44 30 30Z" fill="#fff" />
        <path d="M30 30 62 2 24 40Z" fill="#c9d8f0" />
      </motion.svg>
    </div>
  );
}

/** Chalk title whose letters bounce in, then wiggle (and play a note) on hover. */
export function ChalkWord({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {text.split('').map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block cursor-default"
            initial={reduced ? false : { opacity: 0, y: '0.45em', rotate: i % 2 ? 10 : -10 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: delay + i * 0.06, type: 'spring', stiffness: 320, damping: 16 }}
            whileHover={reduced ? undefined : { y: '-0.14em', rotate: i % 2 ? 7 : -7, transition: { type: 'spring', stiffness: 600, damping: 9 } }}
            onHoverStart={() => sfx.letter(i)}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        ))}
      </span>
    </>
  );
}
