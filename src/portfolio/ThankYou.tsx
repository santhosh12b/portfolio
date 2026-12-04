import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Mail, MessageCircle } from 'lucide-react';
import resumePdf from '../assets/Santhosh G.pdf';
import { DashedPath, Daisy, GithubIcon, InstagramIcon, LinkedinIcon, Sparkle } from './Decor';
import { PROFILE } from './data';

const SPARKLES: [string, string, string, boolean][] = [
  // top, left, size, filled
  ['14%', '10%', '18px', true], ['22%', '22%', '12px', false], ['12%', '58%', '36px', false],
  ['18%', '66%', '14px', true], ['30%', '86%', '16px', false], ['54%', '6%', '12px', false],
  ['62%', '34%', '22px', false], ['70%', '78%', '14px', true], ['44%', '93%', '10px', true],
];

export function ThankYou() {
  const socials = [
    { icon: GithubIcon, href: PROFILE.github, label: 'GitHub' },
    { icon: LinkedinIcon, href: PROFILE.linkedin, label: 'LinkedIn' },
    { icon: InstagramIcon, href: PROFILE.instagram, label: 'Instagram' },
  ];

  return (
    <section id="contact" className="paper-royal relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-48 pt-24 text-cream sm:pb-24">
      <DashedPath className="pointer-events-none absolute left-0 top-[28%] h-40 w-[45%] opacity-60" d="M0 100 C 120 0, 260 140, 500 40" />
      <DashedPath className="pointer-events-none absolute right-0 top-[38%] h-40 w-[45%] opacity-60" d="M0 30 C 160 140, 300 0, 500 100" />
      {SPARKLES.map(([top, left, size, filled], i) => (
        <Sparkle key={i} filled={filled} className="pointer-events-none absolute text-cream/90" style={{ top, left, width: size, height: size }} />
      ))}

      <Daisy className="animate-drift pointer-events-none absolute -right-20 -top-20 w-48 sm:-right-24 sm:-top-28 sm:w-72" />
      <Daisy className="pointer-events-none absolute -right-3 top-44 w-14 sm:top-[22rem] sm:w-20" />
      <Daisy className="animate-drift pointer-events-none absolute -bottom-20 -left-20 w-60 [animation-delay:-3s] sm:w-80" />
      <Daisy className="pointer-events-none absolute bottom-24 left-36 w-14 sm:left-56 sm:w-20" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 text-center"
      >
        <h2 className="whitespace-nowrap font-serif text-[clamp(40px,13vw,200px)] leading-[.9] tracking-tight">
          THANK Y
          <span className="relative inline-block">
            O
            <Daisy className="absolute -top-[.08em] left-1/2 w-[.32em] -translate-x-1/2" />
          </span>
          U
        </h2>
        <p className="label mt-3 text-[clamp(12px,1.6vw,20px)] tracking-[.2em]">For your time</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 mt-14 flex w-full max-w-2xl flex-col items-center text-center"
      >
        <p className="script text-[clamp(34px,5vw,56px)] text-white">Let's build something</p>
        <p className="mt-2 max-w-md text-sm text-cream/80">
          Have an idea, product, website or workflow that needs to be designed or automated? Let's talk.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={`mailto:${PROFILE.email}`} className="label inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-[11px] text-royal transition-transform hover:-translate-y-0.5">
            <Mail className="h-4 w-4" /> Start a project
          </a>
          <a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" className="label inline-flex items-center justify-center gap-2 rounded-full border border-cream/50 px-6 py-3 text-[11px] transition-colors hover:bg-white/10">
            <MessageCircle className="h-4 w-4" /> WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a href={resumePdf} download="Santhosh_G_Resume.pdf" className="label inline-flex items-center justify-center gap-2 rounded-full border border-cream/50 px-6 py-3 text-[11px] transition-colors hover:bg-white/10">
            <Download className="h-4 w-4" /> Resume
          </a>
        </div>

        <div className="mt-8 flex gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/40 transition-colors hover:bg-cream hover:text-royal">
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </motion.div>

      <p className="relative z-10 mt-16 text-center text-[11px] tracking-wide text-cream/60">
        © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.email}
      </p>
    </section>
  );
}
