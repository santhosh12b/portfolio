import { ArrowUpRight } from 'lucide-react';
import { Reveal, SheetHeader } from './Profile';
import { DesignCanvas } from './DesignCanvas';
import { Sparkle } from './Decor';
import { BrowserFrame, CrmFlowArt, PhoneFrame } from './Mockups';
import { ToolLogo } from './ToolLogo';
import {
  AI_DEV_TOOL, AUTOMATION, AUTOMATION_TOOLS, DESIGN_CAPABILITIES, DESIGN_VISUALS, PROJECTS, SERVICES, SKILL_GROUPS,
} from './data';

function Ribbon({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-12 flex items-center gap-4">
      <span className="h-px flex-1 bg-ink/25" />
      <span className="label rounded-full bg-ink px-6 py-2 text-[11px] tracking-[.2em] text-white shadow-[0_6px_16px_rgba(47,99,180,.3)]">
        {children}
      </span>
      <span className="h-px flex-1 bg-ink/25" />
    </div>
  );
}

function Sheet({ chapter, children }: { chapter: string; children: React.ReactNode }) {
  return (
    <section className="paper-linen px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SheetHeader chapter={chapter} />
        {children}
      </div>
    </section>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return <li className="rounded-full border border-ink/40 bg-white/40 px-3 py-1 text-[11px] font-semibold text-ink">{children}</li>;
}

/* ---------------- 01 · Design ---------------- */
export function DesignSheet() {
  return (
    <Sheet chapter="UI/UX Design">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <Reveal>
          <p className="font-serif text-[clamp(28px,4vw,48px)] leading-tight text-ink">
            I design interfaces with a balance of <em className="script text-[1.4em] not-italic text-ink-soft">visual quality,</em> usability and
            real-world functionality.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="label mb-3 text-[13px] text-ink">Capabilities</p>
          <ul className="flex flex-wrap gap-2">
            {DESIGN_CAPABILITIES.map((c) => (
              <Pill key={c}>{c}</Pill>
            ))}
          </ul>
        </Reveal>
      </div>

      <Ribbon>Design process</Ribbon>
      <Reveal>
        <DesignCanvas />
      </Reveal>

      <Ribbon>Selected visuals</Ribbon>
      <div className="grid gap-6 sm:grid-cols-3">
        {DESIGN_VISUALS.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.08}>
            <figure className="group rounded-3xl border-2 border-dashed border-ink/30 px-4 pb-5 pt-6">
              <PhoneFrame src={v.image} alt={`${v.title} — ${v.caption}`} />
              <figcaption className="mt-5 text-center">
                <span className="label block text-xs text-ink">{v.title}</span>
                <span className="mt-0.5 block text-[11px] font-medium text-ink-soft">{v.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Sheet>
  );
}

/* ---------------- 02 · Projects ---------------- */
export function ProjectsSheet() {
  return (
    <Sheet chapter="Products & Projects">
      <div className="space-y-16">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title}>
            <article className={`grid grid-cols-1 items-center gap-8 rounded-[28px] border-2 border-dashed border-ink/30 p-4 sm:p-6 md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
              <div className="group relative">
                {p.image ? <BrowserFrame src={p.image} alt={`${p.title} website`} url={p.link} /> : <CrmFlowArt />}
                <span className="label absolute -left-2 -top-3 z-10 rounded-full bg-ink px-3 py-1 text-[10px] text-white shadow">0{i + 1}</span>
              </div>
              <div className="px-1 sm:px-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">{p.category}</p>
                <h3 className="chalk-ink mt-2 text-[clamp(36px,5vw,60px)]">{p.title.toUpperCase()}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/85">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Pill key={t}>{t}</Pill>
                  ))}
                </ul>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[11px] text-white transition-colors hover:bg-royal"
                  >
                    Visit live site <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Sheet>
  );
}

/* ---------------- 03 · Automation ---------------- */
export function AutomationSheet() {
  return (
    <Sheet chapter="AI Automation">
      <Reveal>
        <p className="mx-auto max-w-3xl text-center font-serif text-[clamp(24px,3.4vw,40px)] leading-tight text-ink">
          I build automation systems that connect tools, move data, trigger actions and reduce repetitive{' '}
          <span className="script text-[1.4em] text-ink-soft">manual work.</span>
        </p>
      </Reveal>

      <Ribbon>What I automate</Ribbon>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {AUTOMATION.map((a, i) => (
          <Reveal key={a.title} delay={(i % 3) * 0.08}>
            <div className="h-full rounded-3xl border-2 border-dashed border-ink/30 bg-white/30 p-6 transition-colors hover:bg-white/60">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">0{i + 1}</span>
                <h3 className="label text-[13px] text-ink">{a.title}</h3>
              </div>
              <ul className="space-y-1.5">
                {a.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-[13px] text-ink/80">
                    <Sparkle filled className="h-2.5 w-2.5 shrink-0 text-sky" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Ribbon>Tools I work with</Ribbon>
      <div className="grid gap-6 lg:grid-cols-3">
        {AUTOMATION_TOOLS.map((g, i) => (
          <Reveal key={g.group} delay={(i % 2) * 0.08} className={g.wide ? 'lg:col-span-2' : ''}>
            <div className="h-full rounded-3xl border-2 border-dashed border-ink/30 bg-white/30 p-6">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="label text-[13px] text-ink">{g.group}</h3>
                <span className="text-[11px] font-medium text-ink-soft">{g.note}</span>
              </div>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-x-4 gap-y-4">
                {g.tools.map((t) => (
                  <li key={t} className="group flex items-center gap-3">
                    <ToolLogo name={t} />
                    <span className="text-[13px] font-semibold leading-tight text-ink">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}

        <Reveal className="lg:col-span-3">
          <div className="group flex flex-col gap-4 rounded-3xl bg-ink p-6 text-white shadow-[0_18px_40px_rgba(47,99,180,.3)] sm:flex-row sm:items-center">
            <ToolLogo name={AI_DEV_TOOL.name} size={52} />
            <div>
              <p className="label text-[11px] text-white/70">AI Development & Integration</p>
              <p className="mt-0.5 text-lg font-bold">{AI_DEV_TOOL.name}</p>
              <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-white/80">{AI_DEV_TOOL.note}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Sheet>
  );
}

/* ---------------- 04 · Services & skills ---------------- */
export function ServicesSheet() {
  return (
    <Sheet chapter="Services & Skills">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 0.08}>
            <div className="flex items-baseline gap-4 border-b border-ink/20 pb-3">
              <span className="chalk-ink text-5xl">{s.id}</span>
              <h3 className="label text-sm text-ink">{s.title}</h3>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-ink/80">{s.text}</p>
          </Reveal>
        ))}
      </div>

      <Ribbon>Tech stack</Ribbon>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.08}>
            <p className="label mb-3 text-[12px] text-ink">{g.title}</p>
            <ul className="flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Sheet>
  );
}
