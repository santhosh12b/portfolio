import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Bot, Check, FolderKanban, Layers, LoaderCircle, Play, PenTool, Plus, Send, Workflow as WorkflowIcon, Zap } from 'lucide-react';
import { CONTENTS } from './data';
import { sfx } from './sound';

const ICONS = [PenTool, FolderKanban, Bot, Layers, Send];
const NOTES = ['Trigger · on open', 'Showcase work', 'n8n · APIs · CRM', 'What I offer', 'Send message'];
const OFFSETS = ['lg:mt-0', 'lg:mt-20', 'lg:mt-4', 'lg:mt-20', 'lg:mt-0'];

const STEP_MS = 1100;
const HOLD_MS = 3200;

type Link = { d: string; mx: number; my: number; vertical: boolean };

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

/**
 * The "Table of Content" drawn as an n8n workflow: chapter nodes joined by bezier
 * connections, with a simulated execution that runs node by node.
 */
export function WorkflowCanvas() {
  const n = CONTENTS.length;
  const canvasRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [links, setLinks] = useState<Link[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });

  const inView = useInView(canvasRef, { amount: 0.35 });
  const reduced = usePrefersReducedMotion();
  // step = index of the running node; n = all done; -1 = idle
  const [step, setStep] = useState(-1);
  const [run, setRun] = useState(0);
  // chimes only for runs the visitor starts, so the auto-loop stays quiet
  const manual = useRef(false);
  const shown = reduced ? n : step;

  /* ---- measure node positions and build the connection curves ---- */
  const measure = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const c = canvas.getBoundingClientRect();
    // must match the Tailwind breakpoint the layout switches on (lg = 1024px)
    const isVertical = !window.matchMedia('(min-width: 1024px)').matches;
    const next: Link[] = [];
    for (let i = 0; i < n - 1; i++) {
      const a = nodeRefs.current[i]?.getBoundingClientRect();
      const b = nodeRefs.current[i + 1]?.getBoundingClientRect();
      if (!a || !b) continue;
      let x1, y1, x2, y2, d;
      if (isVertical) {
        x1 = a.left + a.width / 2 - c.left;
        // start below the node's label so the wire doesn't cross the text
        const label = nodeRefs.current[i]?.parentElement?.getBoundingClientRect();
        y1 = (label ? label.bottom : a.bottom) - c.top + 8;
        x2 = b.left + b.width / 2 - c.left;
        y2 = b.top - c.top - 8;
        const dy = Math.max(30, (y2 - y1) / 2);
        d = `M${x1} ${y1} C${x1} ${y1 + dy} ${x2} ${y2 - dy} ${x2} ${y2}`;
      } else {
        x1 = a.right - c.left + 6;
        y1 = a.top + a.height / 2 - c.top;
        x2 = b.left - c.left - 8;
        y2 = b.top + b.height / 2 - c.top;
        const dx = Math.max(40, (x2 - x1) / 2);
        d = `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`;
      }
      next.push({ d, mx: (x1 + x2) / 2, my: (y1 + y2) / 2, vertical: isVertical });
    }
    setBox({ w: c.width, h: c.height });
    setLinks(next);
  }, [n]);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (canvasRef.current) ro.observe(canvasRef.current);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  /* ---- simulated execution loop ---- */
  useEffect(() => {
    if (reduced || !inView) return;
    let s = 0;
    setStep(0);
    let t: number;
    const tick = () => {
      s += 1;
      setStep(s);
      if (manual.current) {
        if (s < n) sfx.ding(s);
        else {
          sfx.success();
          manual.current = false;
        }
      }
      if (s < n) t = window.setTimeout(tick, STEP_MS);
      else
        t = window.setTimeout(() => {
          s = -1;
          setStep(-1);
          t = window.setTimeout(tick, 500);
        }, HOLD_MS);
    };
    t = window.setTimeout(tick, STEP_MS);
    return () => window.clearTimeout(t);
  }, [inView, reduced, n, run]);

  return (
    <div className="mx-auto mt-14 max-w-6xl overflow-hidden rounded-[28px] border border-ink/15 bg-white/45 shadow-[0_24px_60px_rgba(47,99,180,.12)] backdrop-blur-[2px]">
      {/* editor top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/70 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 text-ink">
          <WorkflowIcon className="h-4 w-4" />
          <span className="text-sm font-semibold">Santhosh's portfolio</span>
          <span className="hidden text-xs text-ink-soft sm:inline">/ table of content</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
            Active
            <span className="relative h-5 w-9 rounded-full bg-[#2fa86a]">
              <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow" />
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              manual.current = true;
              sfx.ding(0);
              setRun((r) => r + 1);
            }}
            className="label inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-2 text-[10px] text-white transition-colors hover:bg-royal"
          >
            <Play className="h-3 w-3 fill-current" /> Execute workflow
          </button>
        </div>
      </div>

      {/* dotted canvas */}
      <div
        ref={canvasRef}
        className="relative px-6 pb-16 pt-14 sm:px-10"
        style={{
          backgroundImage: 'radial-gradient(rgba(47,99,180,.22) 1.2px, transparent 1.2px)',
          backgroundSize: '22px 22px',
        }}
      >
        {/* connections */}
        <svg className="pointer-events-none absolute inset-0" width={box.w} height={box.h} aria-hidden="true">
          <defs>
            <marker id="wf-arrow-idle" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 10 5 0 10z" fill="rgba(47,99,180,.35)" />
            </marker>
            <marker id="wf-arrow-lit" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 10 5 0 10z" fill="#2f63b4" />
            </marker>
          </defs>
          {links.map((l, i) => {
            const lit = shown >= i + 1;
            return (
              <g key={i}>
                <path
                  d={l.d}
                  fill="none"
                  stroke={lit ? '#2f63b4' : 'rgba(47,99,180,.35)'}
                  strokeWidth={lit ? 2.5 : 2}
                  markerEnd={`url(#${lit ? 'wf-arrow-lit' : 'wf-arrow-idle'})`}
                  style={{ transition: 'stroke .4s, stroke-width .4s' }}
                />
                {lit && (
                  <text x={l.vertical ? l.mx + 10 : l.mx} y={l.vertical ? l.my + 4 : l.my - 10} textAnchor={l.vertical ? 'start' : 'middle'} className="fill-[#2fa86a] text-[11px] font-semibold">
                    1 item
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* data packet travelling along the active connection */}
        {!reduced && step >= 1 && step <= n - 1 && links[step - 1] && (
          <span
            key={`${run}-${step}`}
            className="wf-packet pointer-events-none absolute left-0 top-0 h-3 w-3 rounded-full bg-sun shadow-[0_0_0_4px_rgba(247,199,44,.3)]"
            style={{ offsetPath: `path('${links[step - 1].d}')`, animationDuration: `${STEP_MS * 0.7}ms` }}
          />
        )}

        {/* nodes */}
        <ol className="relative flex flex-col items-center gap-24 lg:grid lg:grid-cols-5 lg:items-start lg:gap-6">
          {CONTENTS.map((c, i) => {
            const Icon = ICONS[i];
            const trigger = i === 0;
            const running = !reduced && step === i;
            const done = shown > i;
            return (
              <li key={c.n} className={`flex flex-col items-center text-center ${OFFSETS[i]}`}>
                <a
                  href={c.href}
                  ref={(el) => {
                    nodeRefs.current[i] = el;
                  }}
                  aria-label={`${c.n} ${c.title} ${c.sub}`}
                  className={`group relative flex h-20 w-20 items-center justify-center border-2 bg-white text-ink shadow-[0_8px_20px_rgba(47,99,180,.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(47,99,180,.25)] ${
                    trigger ? 'rounded-l-[40px] rounded-r-2xl' : 'rounded-2xl'
                  } ${running ? 'border-ink ring-4 ring-sky/40' : done ? 'border-[#2fa86a]' : 'border-ink/25'}`}
                >
                  <Icon className="h-8 w-8" strokeWidth={1.6} />

                  {trigger && (
                    <Zap className="absolute -left-6 top-1/2 h-4 w-4 -translate-y-1/2 fill-[#ff6d5a] text-[#ff6d5a] lg:-left-7" />
                  )}

                  {/* input / output handles */}
                  {!trigger && (
                    <span className="absolute -top-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white bg-ink-soft lg:-left-[7px] lg:top-1/2 lg:-translate-x-0 lg:-translate-y-1/2" />
                  )}
                  <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white bg-ink-soft lg:-right-[7px] lg:bottom-auto lg:left-auto lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2" />

                  {i === n - 1 && (
                    <span className="pointer-events-none absolute left-[calc(100%+7px)] top-1/2 hidden -translate-y-1/2 items-center lg:flex">
                      <span className="h-[2px] w-4 bg-ink/25" />
                      <span className="flex h-6 w-6 items-center justify-center rounded-md border-2 border-dashed border-ink/30 bg-white/70 text-ink/50">
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  )}

                  {running && <LoaderCircle className="absolute -right-2 -top-2 h-5 w-5 animate-spin rounded-full bg-white text-ink" />}
                  {done && (
                    <span className="absolute -bottom-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#2fa86a] text-white shadow">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  )}
                </a>

                <span className="label mt-4 text-[13px] text-ink">
                  {c.title} {c.sub}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-ink-soft">
                  {c.n} · {NOTES[i]}
                </span>
              </li>
            );
          })}
        </ol>

      </div>
    </div>
  );
}
