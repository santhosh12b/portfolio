import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, DashedPath, FlightPath, PaperPlane, Sparkle } from './Decor';
import { PROFILE } from './data';
import { ChalkWord, SoundToggle } from './Fx';

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Contents', href: '#contents' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Play', href: '#play' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`flex w-full max-w-5xl items-center justify-between gap-4 rounded-full px-4 py-2 transition-all duration-300 sm:px-6 ${
          scrolled ? 'bg-white/80 text-ink shadow-[0_8px_30px_rgba(47,99,180,.15)] backdrop-blur-md' : 'text-white'
        }`}
      >
        <a href="#top" className="flex items-baseline gap-1">
          <span className="script text-3xl leading-none">Santhosh</span>
          <Sparkle filled className="h-3 w-3 text-sun" />
        </a>
        <ul className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="label text-[11px] opacity-80 transition-opacity hover:opacity-100">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <SoundToggle className={scrolled ? 'hover:bg-ink/10' : 'hover:bg-white/15'} />
          <a
            href="#contact"
            className={`label rounded-full px-4 py-2 text-[11px] transition-colors ${
              scrolled ? 'bg-ink text-white hover:bg-royal' : 'bg-white text-ink hover:bg-cream'
            }`}
          >
            Let's talk
          </a>
        </div>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="paper-sky relative flex min-h-[100svh] flex-col items-center justify-between gap-8 overflow-hidden px-4 pb-10 pt-24 text-white sm:pt-28">
      {/* flight paths */}
      <DashedPath className="pointer-events-none absolute -right-10 top-24 h-40 w-[55%] opacity-80" d="M0 90 C 120 120, 200 10, 330 40 S 470 110, 500 20" />

      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="label relative z-10 text-sm tracking-[.2em] sm:text-base"
      >
        {PROFILE.name}
      </motion.p>

      <div className="relative z-10 flex w-full flex-col items-center">
        {/* Sizes follow the smaller of screen width and height, so wide-but-short screens don't overflow.
            The top padding reserves room for the "Welcome to my" script that overlaps the title. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative pt-[clamp(18px,min(3.6vw,6.5svh),52px)]"
        >
          <span className="script pointer-events-none absolute left-[2%] top-0 z-10 -rotate-6 text-[clamp(32px,min(6.6vw,12svh),92px)] text-white/95">
            Welcome to my
          </span>
          <h1 className="chalk text-[clamp(52px,min(13.5vw,25svh),210px)]">
            <ChalkWord text="PORTFOLIO" delay={0.3} />
          </h1>
        </motion.div>

        <FlightPath className="mt-[clamp(16px,5svh,48px)] h-auto w-full max-w-[min(42rem,95svh)]" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="label relative z-10 text-center text-sm tracking-[.2em] [text-shadow:0_1px_8px_rgba(30,60,120,.55)] sm:text-lg"
      >
        {PROFILE.role}
        <span className="mt-2 block text-[10px] font-semibold tracking-[.25em] text-white/80 sm:text-xs">
          Automation · Full Stack Development
        </span>
      </motion.p>

      <Cloud className="animate-drift pointer-events-none absolute -bottom-16 -left-24 w-[72vw] max-w-[440px] sm:w-[48vw] sm:-left-20" />
      <Cloud flip className="animate-drift pointer-events-none absolute -bottom-20 -right-24 w-[76vw] max-w-[480px] sm:w-[50vw] [animation-delay:-4s] sm:-right-20" />
    </section>
  );
}

/** Sky-blue divider that opens each chapter, like the reference's "BRANDING / Design" slides. */
export function Banner({ id, title, script }: { id?: string; title: string; script: string }) {
  return (
    <section id={id} className="paper-sky relative flex min-h-[300px] items-center justify-center overflow-hidden px-4 py-20 sm:min-h-[420px]">
      <DashedPath className="pointer-events-none absolute -left-6 top-4 h-24 w-[45%]" d="M0 80 C 120 0, 260 110, 500 10" />
      <DashedPath className="pointer-events-none absolute -right-6 bottom-10 h-24 w-[40%]" d="M0 20 C 140 120, 300 0, 500 90" />
      <PaperPlane className="animate-float absolute left-[12%] top-[58%] hidden h-10 w-14 sm:block" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center"
      >
        <h2 className="chalk text-[clamp(52px,12vw,170px)]">
          <ChalkWord text={title} />
        </h2>
        <span className="script pointer-events-none absolute -bottom-[.6em] right-[-4%] -rotate-6 text-[clamp(30px,5vw,72px)] text-white">{script}</span>
      </motion.div>

      <Cloud className="pointer-events-none absolute -bottom-16 -left-20 w-[38vw] max-w-[380px]" />
      <Cloud flip className="pointer-events-none absolute -bottom-20 -right-20 w-[44vw] max-w-[440px]" />
    </section>
  );
}
