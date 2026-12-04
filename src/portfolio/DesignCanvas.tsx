import { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useInView } from 'framer-motion';
import { Check, Frame, Hand, Hash, MessageCircle, MousePointer2, PenTool, Play, Square, Type } from 'lucide-react';
import { DESIGN_PROCESS } from './data';

const FIGMA_BLUE = '#0d99ff';
const CURSOR = '#9747ff';
const SIZES = ['1440 × 1024', '1440 × 1024', '390 × 844', '1280 × 720'];
const STEP_MS = 2400;

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setR(mq.matches);
    const on = () => setR(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return r;
}

/* ---------- mini artwork drawn inside each frame ---------- */

function Discover() {
  const notes = [
    { bg: '#ffe58f', rot: '-6deg', x: '8%', y: '12%' },
    { bg: '#ffc2d6', rot: '4deg', x: '38%', y: '8%' },
    { bg: '#b7f0c8', rot: '-2deg', x: '66%', y: '16%' },
    { bg: '#c9ddff', rot: '5deg', x: '20%', y: '52%' },
    { bg: '#ffe58f', rot: '-4deg', x: '54%', y: '54%' },
  ];
  return (
    <div className="relative h-full w-full bg-[#faf9f6]">
      {notes.map((n, i) => (
        <div
          key={i}
          className="absolute w-[28%] rounded-[3px] p-1.5 shadow-[0_3px_6px_rgba(0,0,0,.12)]"
          style={{ background: n.bg, transform: `rotate(${n.rot})`, left: n.x, top: n.y, aspectRatio: '1' }}
        >
          <span className="block h-[3px] w-4/5 rounded bg-black/25" />
          <span className="mt-1 block h-[3px] w-3/5 rounded bg-black/20" />
          <span className="mt-1 block h-[3px] w-2/3 rounded bg-black/15" />
        </div>
      ))}
      <span className="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[9px] font-bold text-white">
        UX
      </span>
    </div>
  );
}

function Structure() {
  return (
    <div className="flex h-full w-full flex-col gap-1.5 bg-white p-2.5">
      <div className="flex items-center justify-between">
        <span className="h-2 w-8 rounded-sm bg-neutral-300" />
        <span className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-4 rounded-sm bg-neutral-200" />
          ))}
        </span>
      </div>
      <div className="relative flex-1 rounded-sm border border-dashed border-neutral-300 bg-neutral-100">
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="#d4d4d4" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="#d4d4d4" />
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-1 rounded-sm border border-neutral-200 p-1">
            <span className="block h-3 rounded-sm bg-neutral-200" />
            <span className="block h-1 w-3/4 rounded bg-neutral-200" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Design() {
  return (
    <div className="flex h-full w-full flex-col bg-white">
      <div className="paper-sky relative h-[44%] p-2">
        <span className="block h-1.5 w-6 rounded-full bg-white/80" />
        <span className="chalk mt-1.5 block text-[15px] leading-none">HELLO</span>
        <span className="absolute -bottom-3 right-3 h-7 w-7 rounded-full border-2 border-white bg-[#f2c4b4]" />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-2 pt-3">
        <span className="h-1.5 w-3/4 rounded bg-ink" />
        <span className="h-1 w-full rounded bg-ink/25" />
        <span className="h-1 w-2/3 rounded bg-ink/25" />
        <div className="mt-auto flex items-center justify-between">
          <span className="rounded-full bg-ink px-2 py-0.5 text-[7px] font-bold text-white">GET STARTED</span>
          <span className="flex gap-0.5">
            {['#2f63b4', '#6b9bdc', '#f7c72c', '#f1efea'].map((c) => (
              <span key={c} className="h-2.5 w-2.5 rounded-full border border-black/10" style={{ background: c }} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

function Ship() {
  const lines: [string, string][] = [
    ['#c792ea', '45%'],
    ['#82aaff', '70%'],
    ['#c3e88d', '55%'],
    ['#82aaff', '62%'],
    ['#f78c6c', '38%'],
  ];
  return (
    <div className="relative flex h-full w-full flex-col gap-1.5 bg-[#1e2a44] p-2.5">
      <span className="flex gap-1">
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <span key={c} className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
        ))}
      </span>
      {lines.map(([c, w], i) => (
        <span key={i} className="flex items-center gap-1" style={{ paddingLeft: i % 2 ? 8 : 0 }}>
          <span className="h-1 rounded" style={{ background: c, width: w }} />
        </span>
      ))}
      <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-[#2fa86a] px-1.5 py-0.5 text-[7px] font-bold text-white">
        <Check className="h-2 w-2" strokeWidth={4} /> HANDED OFF
      </span>
    </div>
  );
}

const ART = [Discover, Structure, Design, Ship];

/** Blue Figma prototype "noodle" between two frames. */
function Noodle() {
  return (
    <svg viewBox="0 0 40 40" className="h-full w-full overflow-visible" aria-hidden="true">
      <circle cx="2" cy="20" r="3" fill={FIGMA_BLUE} />
      <path d="M2 20 C 20 20, 20 20, 36 20" stroke={FIGMA_BLUE} strokeWidth="2" fill="none" />
      <path d="M33 15 40 20 33 25" stroke={FIGMA_BLUE} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Design process drawn as a Figma file: four frames, prototype connections between them,
 * and a multiplayer cursor that walks through the steps.
 */
export function DesignCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced || !inView) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % DESIGN_PROCESS.length), STEP_MS);
    return () => window.clearInterval(t);
  }, [inView, reduced]);

  const tools = [MousePointer2, Frame, Square, PenTool, Type, Hand, MessageCircle];

  return (
    <div ref={ref} className="overflow-hidden rounded-[22px] border border-ink/15 bg-white/50 shadow-[0_24px_60px_rgba(47,99,180,.12)]">
      {/* Figma-like top bar */}
      <div className="flex items-center justify-between gap-3 bg-[#2c2c2c] px-3 py-2 text-white sm:px-4">
        <div className="flex items-center gap-0.5">
          {tools.map((Icon, i) => (
            <span
              key={i}
              className={`flex h-7 w-7 items-center justify-center rounded-md ${i === 0 ? 'bg-[#0d99ff]' : 'text-white/80'} ${i > 3 ? 'hidden sm:flex' : ''}`}
            >
              <Icon className="h-3.5 w-3.5" />
            </span>
          ))}
        </div>
        <span className="hidden truncate text-xs text-white/80 md:block">
          Portfolio / <span className="text-white">Design process</span>
        </span>
        <div className="flex items-center gap-2">
          <span className="flex -space-x-1.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#2c2c2c] text-[9px] font-bold" style={{ background: CURSOR }}>
              S
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#2c2c2c] bg-[#14ae5c] text-[9px] font-bold">
              Y
            </span>
          </span>
          <Play className="hidden h-3.5 w-3.5 fill-current sm:block" />
          <span className="rounded-md bg-[#0d99ff] px-2.5 py-1 text-[11px] font-semibold">Share</span>
        </div>
      </div>

      {/* canvas */}
      <div className="bg-[#f5f4f0]/80 px-6 pb-12 pt-10 sm:px-10">
        <LayoutGroup>
          <ol className="grid gap-14 lg:grid-cols-4 lg:gap-12">
            {DESIGN_PROCESS.map((p, i) => {
              const Art = ART[i];
              const isActive = (reduced ? 2 : active) === i;
              return (
                <li key={p.step} className="relative mx-auto w-full max-w-[300px]">
                  {/* frame name, as Figma shows it above the frame */}
                  <p className={`mb-1.5 flex items-center gap-1 text-[11px] font-medium ${isActive ? 'text-[#0d99ff]' : 'text-ink-soft'}`}>
                    <Hash className="h-3 w-3" />
                    0{i + 1} — {p.step}
                  </p>

                  <div className="relative">
                    <div className="aspect-[4/3] overflow-hidden rounded-[4px] border border-black/10 bg-white shadow-[0_6px_18px_rgba(47,99,180,.12)]">
                      <Art />
                    </div>

                    {isActive && (
                      <>
                        {/* selection box with resize handles + size badge */}
                        <motion.div
                          layoutId="fig-selection"
                          transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                          className="pointer-events-none absolute -inset-[3px] border-2"
                          style={{ borderColor: FIGMA_BLUE }}
                        >
                          {['-left-[5px] -top-[5px]', '-right-[5px] -top-[5px]', '-left-[5px] -bottom-[5px]', '-right-[5px] -bottom-[5px]'].map((pos) => (
                            <span key={pos} className={`absolute h-2 w-2 border-[1.5px] bg-white ${pos}`} style={{ borderColor: FIGMA_BLUE }} />
                          ))}
                          <span
                            className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[3px] px-1.5 py-0.5 text-[10px] font-semibold text-white"
                            style={{ background: FIGMA_BLUE }}
                          >
                            {SIZES[i]}
                          </span>
                        </motion.div>

                        {/* multiplayer cursor */}
                        <motion.div
                          layoutId="fig-cursor"
                          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                          className="pointer-events-none absolute right-[18%] top-[58%] z-10 flex items-start"
                        >
                          <MousePointer2 className="h-5 w-5 drop-shadow" style={{ color: CURSOR, fill: CURSOR }} />
                          <span className="ml-0.5 mt-4 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white shadow" style={{ background: CURSOR }}>
                            Santhosh
                          </span>
                        </motion.div>
                      </>
                    )}

                    {/* prototype connection to the next frame */}
                    {i < DESIGN_PROCESS.length - 1 && (
                      <span className="pointer-events-none absolute left-full top-1/2 hidden h-10 w-12 -translate-y-1/2 lg:block">
                        <Noodle />
                      </span>
                    )}
                  </div>

                  <div className="mt-8 lg:mt-9">
                    <p className="label text-sm text-ink">{p.step}</p>
                    <p className="mt-1 text-[13px] leading-snug text-ink/75">{p.text}</p>
                  </div>

                  {i < DESIGN_PROCESS.length - 1 && (
                    <span className="pointer-events-none absolute left-1/2 top-full flex h-14 w-14 -translate-x-1/2 rotate-90 items-center lg:hidden">
                      <Noodle />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </LayoutGroup>
      </div>
    </div>
  );
}
