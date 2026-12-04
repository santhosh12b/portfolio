import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import portrait from '../assets/santhosh.webp';
import { GithubIcon, LinkedinIcon, PaperPlane, Sparkle } from './Decor';
import { WorkflowCanvas } from './Workflow';
import { EXPERIENCE, PROFILE, SKILLS, TOOLS } from './data';
import { SoftwareIcon } from './SoftwareIcon';

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="label mb-3 flex items-center gap-3 text-[13px] text-ink">
      {children}
      <span className="h-px flex-1 bg-ink/20" />
    </h3>
  );
}

/** The header strip printed on top of each linen sheet. */
export function SheetHeader({ chapter }: { chapter: string }) {
  return (
    <div className="mb-10 flex items-center justify-between border-b border-ink/15 pb-3 text-[10px] font-semibold tracking-wide text-ink-soft sm:text-xs">
      <span>
        {PROFILE.name} | Portfolio | {chapter}
      </span>
      <span>{new Date().getFullYear()}</span>
    </div>
  );
}

function Portrait() {
  return (
    <div className="relative mx-auto h-56 w-56 sm:h-64 sm:w-64">
      <div className="absolute -inset-3 rounded-full border-2 border-dashed border-sky" />
      <div
        role="img"
        aria-label={`Portrait of ${PROFILE.name}`}
        className="absolute inset-0 rounded-full border-[6px] border-white bg-sky shadow-[0_14px_40px_rgba(47,99,180,.25)]"
        style={{ backgroundImage: `url(${portrait})`, backgroundSize: '340%', backgroundPosition: '56% 35%' }}
      />
      <Sparkle filled className="absolute -left-6 top-6 h-7 w-7 text-sky" />
      <Sparkle className="absolute -left-10 top-20 h-4 w-4 text-sky" />
      <Sparkle filled className="absolute -right-5 bottom-10 h-6 w-6 text-sky" />
      <Sparkle className="absolute -right-9 bottom-24 h-4 w-4 text-sky" />
    </div>
  );
}

export function Profile() {
  const contacts = [
    { icon: Phone, text: PROFILE.phone, href: PROFILE.phoneHref },
    { icon: Mail, text: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: LinkedinIcon, text: 'linkedin.com/in/g-santhosh-', href: PROFILE.linkedin },
  ];

  return (
    <section id="about" className="paper-linen relative px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1.15fr)] lg:gap-10">
        {/* Left: portrait, name, contact */}
        <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Portrait />
          <div className="relative mt-10 self-center">
            <p className="chalk-ink text-[clamp(44px,11vw,64px)] lg:text-[clamp(40px,4.6vw,64px)]">{PROFILE.first.toUpperCase()}</p>
            <p className="script absolute -bottom-7 right-0 whitespace-nowrap text-4xl text-ink-soft">{PROFILE.role}</p>
          </div>

          <div className="mt-14 w-full">
            <Heading>Contact</Heading>
            <ul className="space-y-3">
              {contacts.map(({ icon: Icon, text, href }) => (
                <li key={text}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-sm font-medium text-ink">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform group-hover:scale-110">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="break-all group-hover:underline">{text}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-3">
              {[
                { icon: GithubIcon, href: PROFILE.github, label: 'GitHub' },
                { icon: LinkedinIcon, href: PROFILE.linkedin, label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/30 text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Middle: about + tools */}
        <Reveal delay={0.1} className="space-y-10">
          <div>
            <Heading>About me</Heading>
            <p className="text-sm leading-relaxed text-ink/85">{PROFILE.about}</p>
          </div>
          <div>
            <Heading>Focus</Heading>
            <p className="label text-xs text-ink">Design · Development · Automation</p>
            <p className="mt-1 text-sm text-ink/75">Taking ideas from concept to working product — UX, build and the automations behind it.</p>
          </div>
          <div>
            <Heading>Software</Heading>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-4">
              {TOOLS.map((t) => (
                <li key={t.name} className="group flex items-center gap-3">
                  <SoftwareIcon name={t.name} />
                  <span className="leading-tight">
                    <span className="block text-sm font-semibold text-ink">{t.name}</span>
                    <span className="block text-[11px] font-medium text-ink-soft">{t.role}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Right: experience + skills */}
        <Reveal delay={0.2} className="space-y-10">
          <div>
            <Heading>Experience</Heading>
            <ol className="space-y-6">
              {EXPERIENCE.map((e) => (
                <li key={e.company}>
                  <p className="text-xs font-semibold text-ink-soft">
                    {e.company} · {e.period}
                  </p>
                  <p className="label mt-0.5 text-[12px] text-ink">{e.role}</p>
                  <ul className="mt-2 space-y-1">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2 text-[13px] leading-snug text-ink/80">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-ink" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Heading>Skills</Heading>
            <ul className="flex flex-wrap gap-2">
              {SKILLS.map((s) => (
                <li key={s} className="rounded-full border border-ink/40 px-3 py-1 text-[11px] font-semibold text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** "Table of CONTENT" with numbered stops on a dashed flight path. */
export function Contents() {
  return (
    <section id="contents" className="paper-linen relative overflow-hidden px-4 pb-24 pt-10 sm:px-8 sm:pb-32 sm:pt-14">
      {/* top padding reserves room for the "Table of" script so the section edge can't clip it */}
      <Reveal className="relative mx-auto w-fit pt-[clamp(22px,min(3.8vw,7svh),50px)] text-center">
        <span className="script pointer-events-none absolute left-[-6%] top-0 z-10 -rotate-6 text-[clamp(36px,min(6vw,11svh),80px)] text-ink-soft">
          Table of
        </span>
        <h2 className="chalk-ink text-[clamp(60px,min(14vw,24svh),190px)]">CONTENT</h2>
        <PaperPlane className="animate-float absolute -right-[18%] top-1/3 hidden h-12 w-16 sm:block drop-shadow-[0_6px_10px_rgba(47,99,180,.35)] [&_path:first-child]:fill-sky [&_path:nth-child(2)]:fill-ink-soft [&_path:nth-child(3)]:fill-ink" />
      </Reveal>

      <WorkflowCanvas />
    </section>
  );
}
