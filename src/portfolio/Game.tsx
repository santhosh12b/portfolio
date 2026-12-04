import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Play, RotateCcw, Trophy, Volume2, VolumeX } from 'lucide-react';
import portrait from '../assets/santhosh.webp';
import { sfx, sound, useSoundEnabled } from './sound';

/*
 * SKY MAIL — an original mini-game.
 * Santhosh pilots the paper plane: hold (mouse / touch / Space / ↑) to climb, release to glide.
 * Catch design & development skills, dodge storm clouds. Speed ramps up over time.
 */

type Storm = { x: number; y: number; r: number; phase: number };
type Spark = { x: number; y: number; taken: boolean; phase: number; kind: number };
type Bit = { x: number; y: number; vx: number; vy: number; life: number; color: string };
type Puff = { x: number; y: number; r: number; depth: number };
type Pop = { x: number; y: number; text: string; life: number };

/** Where the face sits in santhosh.webp (1536×1024): a square crop used for the pilot avatar. */
const FACE = { x: 780, y: 222, size: 146, imgW: 1536, imgH: 1024 };
const FACE_BG = {
  backgroundImage: `url(${portrait})`,
  backgroundSize: `${(FACE.imgW / FACE.size) * 100}%`,
  backgroundPosition: `${(FACE.x / (FACE.imgW - FACE.size)) * 100}% ${(FACE.y / (FACE.imgH - FACE.size)) * 100}%`,
};

/* ---------------- collectible skills ---------------- */

type Skill = { name: string; color: string; tile?: string; draw: (ctx: CanvasRenderingContext2D, s: number) => void };

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

const SKILLS: Skill[] = [
  {
    name: 'Figma',
    color: '#a259ff',
    draw(ctx, s) {
      const u = s * 0.42;
      const shape = (x: number, y: number, c: string, round: number[]) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.roundRect(x, y, u, u, round);
        ctx.fill();
      };
      shape(-u, -1.5 * u, '#f24e1e', [u / 2, 0, 0, u / 2]);
      shape(0, -1.5 * u, '#ff7262', [0, u / 2, u / 2, 0]);
      shape(-u, -0.5 * u, '#a259ff', [u / 2, 0, 0, u / 2]);
      shape(-u, 0.5 * u, '#0acf83', [u / 2, 0, u / 2, u / 2]);
      ctx.fillStyle = '#1abcfe';
      ctx.beginPath();
      ctx.arc(u / 2, 0, u / 2, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    name: 'n8n',
    color: '#ea4b71',
    draw(ctx, s) {
      const nodes: [number, number][] = [[-0.62 * s, 0], [0, 0], [0.6 * s, -0.36 * s], [0.6 * s, 0.36 * s]];
      ctx.strokeStyle = '#ea4b71';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(nodes[0][0], 0);
      ctx.lineTo(0, 0);
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(0.3 * s, 0, 0.3 * s, -0.36 * s, nodes[2][0], nodes[2][1]);
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(0.3 * s, 0, 0.3 * s, 0.36 * s, nodes[3][0], nodes[3][1]);
      ctx.stroke();
      ctx.fillStyle = '#fff';
      for (const [x, y] of nodes) {
        ctx.beginPath();
        ctx.arc(x, y, 0.2 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    },
  },
  {
    name: 'React',
    color: '#149eca',
    draw(ctx, s) {
      ctx.strokeStyle = '#149eca';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, 0.78 * s, 0.3 * s, (Math.PI / 3) * i, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = '#149eca';
      ctx.beginPath();
      ctx.arc(0, 0, 0.14 * s, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    name: 'JavaScript',
    color: '#c9a800',
    tile: '#f7df1e',
    draw(ctx, s) {
      ctx.fillStyle = '#1b1b1b';
      ctx.font = `800 ${Math.round(s * 0.85)}px Montserrat, sans-serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('JS', 0.72 * s, 0.72 * s);
    },
  },
  {
    name: 'Code',
    color: '#2f63b4',
    draw(ctx, s) {
      ctx.fillStyle = '#2f63b4';
      ctx.font = `800 ${Math.round(s * 0.8)}px Montserrat, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('</>', 0, 1);
    },
  },
  {
    name: 'UI Design',
    color: '#0d99ff',
    draw(ctx, s) {
      // pen-tool curve with anchor points and a handle
      ctx.strokeStyle = '#0d99ff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-0.62 * s, 0.5 * s);
      ctx.bezierCurveTo(-0.3 * s, -0.7 * s, 0.3 * s, 0.7 * s, 0.62 * s, -0.5 * s);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-0.62 * s, 0.5 * s);
      ctx.lineTo(-0.3 * s, -0.55 * s);
      ctx.stroke();
      ctx.fillStyle = '#fff';
      for (const [x, y] of [[-0.62 * s, 0.5 * s], [0.62 * s, -0.5 * s]]) {
        ctx.fillRect(x - 3, y - 3, 6, 6);
        ctx.strokeRect(x - 3, y - 3, 6, 6);
      }
      ctx.fillStyle = '#0d99ff';
      ctx.beginPath();
      ctx.arc(-0.3 * s, -0.55 * s, 2.2, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    name: 'APIs',
    color: '#2fa86a',
    draw(ctx, s) {
      ctx.fillStyle = '#2fa86a';
      ctx.font = `800 ${Math.round(s * 0.9)}px Montserrat, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('{ }', 0, 1);
    },
  },
];

function drawSkill(ctx: CanvasRenderingContext2D, k: number, x: number, y: number, s: number) {
  const sk = SKILLS[k];
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = 'rgba(20,50,110,.3)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = sk.tile ?? '#ffffff';
  rr(ctx, -s, -s, s * 2, s * 2, s * 0.45);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  sk.draw(ctx, s);
  ctx.restore();
}

type World = {
  t: number;
  y: number;
  vy: number;
  score: number;
  combo: number;
  lastPick: number;
  nextStorm: number;
  nextSpark: number;
  storms: Storm[];
  sparks: Spark[];
  bits: Bit[];
  pops: Pop[];
  caught: number[];
  trail: { x: number; y: number }[];
  puffs: Puff[];
  bank: number;
};

type Phase = 'ready' | 'playing' | 'over';

const BEST_KEY = 'skymail-best';
const PLANE_X = 0.2;

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}
function writeBest(v: number) {
  try {
    localStorage.setItem(BEST_KEY, String(v));
  } catch {
    /* ignore */
  }
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

function newWorld(w: number, h: number): World {
  return {
    t: 0,
    y: h * 0.5,
    vy: 0,
    score: 0,
    combo: 0,
    lastPick: -9,
    nextStorm: 1.4,
    nextSpark: 0.6,
    storms: [],
    sparks: [],
    bits: [],
    pops: [],
    caught: SKILLS.map(() => 0),
    trail: [],
    puffs: Array.from({ length: 9 }, () => ({ x: rand(0, w), y: rand(h * 0.08, h * 0.7), r: rand(18, 42), depth: rand(0.15, 0.45) })),
    bank: 0,
  };
}

/* ---------------- drawing helpers ---------------- */

function star(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI / 4) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.32 : r;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
}

/** Santhosh's face, riding on the plane. */
function drawPilot(ctx: CanvasRenderingContext2D, img: HTMLImageElement | null, x: number, y: number, angle: number) {
  const r = 14;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.translate(-6, -15);
  ctx.shadowColor = 'rgba(20,50,110,.35)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 2;
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(0, 0, r + 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();
  if (img?.complete && img.naturalWidth) {
    ctx.drawImage(img, FACE.x, FACE.y, FACE.size, FACE.size, -r, -r, r * 2, r * 2);
  } else {
    ctx.fillStyle = '#2f63b4';
    ctx.fill();
  }
  ctx.restore();
}

function drawPlane(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle + 0.32);
  ctx.scale(0.72, 0.72);
  ctx.translate(-34, -22);
  ctx.shadowColor = 'rgba(20,50,110,.35)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(2, 22);
  ctx.lineTo(62, 2);
  ctx.lineTo(40, 44);
  ctx.lineTo(30, 30);
  ctx.closePath();
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#d6e2f5';
  ctx.beginPath();
  ctx.moveTo(30, 30);
  ctx.lineTo(62, 2);
  ctx.lineTo(24, 40);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawStorm(ctx: CanvasRenderingContext2D, s: Storm, t: number) {
  const { x, y, r } = s;
  ctx.save();
  ctx.fillStyle = '#3e5280';
  for (const [dx, dy, k] of [
    [-0.55, 0.15, 0.62],
    [0.55, 0.15, 0.6],
    [0, -0.2, 0.78],
    [-0.15, 0.3, 0.6],
    [0.25, 0.3, 0.58],
  ]) {
    ctx.beginPath();
    ctx.arc(x + dx * r, y + dy * r, k * r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,.14)';
  ctx.beginPath();
  ctx.arc(x - 0.1 * r, y - 0.38 * r, 0.42 * r, 0, Math.PI * 2);
  ctx.fill();
  // flickering lightning bolt
  if (Math.sin(t * 9 + s.phase) > -0.3) {
    ctx.fillStyle = '#f7c72c';
    ctx.shadowColor = '#f7c72c';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(x + 0.05 * r, y + 0.05 * r);
    ctx.lineTo(x - 0.22 * r, y + 0.62 * r);
    ctx.lineTo(x - 0.02 * r, y + 0.55 * r);
    ctx.lineTo(x - 0.12 * r, y + 1.05 * r);
    ctx.lineTo(x + 0.22 * r, y + 0.38 * r);
    ctx.lineTo(x + 0.02 * r, y + 0.45 * r);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function puff(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.arc(x + r * 0.9, y + r * 0.2, r * 0.75, 0, Math.PI * 2);
  ctx.arc(x - r * 0.9, y + r * 0.25, r * 0.65, 0, Math.PI * 2);
  ctx.fill();
}

/* ---------------- component ---------------- */

export function SkyMailGame() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const world = useRef<World | null>(null);
  const size = useRef({ w: 800, h: 420 });
  const holding = useRef(false);
  const phaseRef = useRef<Phase>('ready');
  const overAt = useRef(0);

  const [phase, setPhase] = useState<Phase>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(readBest);
  const [newBest, setNewBest] = useState(false);
  const [caught, setCaught] = useState<number[]>([]);
  const face = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = portrait;
    face.current = img;
  }, []);
  const soundOn = useSoundEnabled();
  const inView = useInView(wrapRef, { amount: 0.2 });

  const setPhaseBoth = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };

  /* size the canvas to its container (crisp on retina) */
  const resize = useCallback(() => {
    const wrap = wrapRef.current;
    const cv = canvasRef.current;
    if (!wrap || !cv) return;
    const w = wrap.clientWidth;
    const h = Math.round(Math.min(520, Math.max(340, w < 640 ? w * 1.15 : w * 0.46)));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    cv.style.height = `${h}px`;
    cv.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
    size.current = { w, h };
    if (!world.current || phaseRef.current !== 'playing') world.current = newWorld(w, h);
  }, []);

  useEffect(() => {
    resize();
    const ro = new ResizeObserver(resize);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [resize]);

  const start = useCallback(() => {
    const { w, h } = size.current;
    world.current = newWorld(w, h);
    setScore(0);
    setNewBest(false);
    setPhaseBoth('playing');
    sfx.start();
    wrapRef.current?.focus({ preventScroll: true });
  }, []);

  const crash = useCallback(() => {
    const wd = world.current;
    if (!wd) return;
    overAt.current = performance.now();
    holding.current = false;
    sfx.crash();
    setScore(wd.score);
    setCaught([...wd.caught]);
    setBest((b) => {
      if (wd.score > b) {
        writeBest(wd.score);
        setNewBest(true);
        return wd.score;
      }
      return b;
    });
    setPhaseBoth('over');
  }, []);

  /* main loop: runs only while the game is on screen */
  useEffect(() => {
    if (!inView) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const { w, h } = size.current;
      const wd = world.current ?? (world.current = newWorld(w, h));
      const playing = phaseRef.current === 'playing';
      const px = w * PLANE_X;

      const speed = w * 0.3 * (1 + Math.min(wd.t / 40, 1.2));
      const scroll = playing ? speed : w * 0.08;

      /* ---- update ---- */
      if (playing) {
        wd.t += dt;
        const gravity = h * 1.9;
        const thrust = h * 4.2;
        wd.vy += (gravity - (holding.current ? thrust : 0)) * dt;
        wd.vy = Math.max(-h * 0.95, Math.min(h * 0.9, wd.vy));
        wd.y += wd.vy * dt;
        if (wd.y < 22) {
          wd.y = 22;
          wd.vy = Math.max(0, wd.vy);
        }
        if (wd.y > h - 30) {
          wd.y = h - 30;
          wd.vy = Math.min(0, wd.vy);
        }

        wd.nextStorm -= dt;
        if (wd.nextStorm <= 0) {
          wd.storms.push({ x: w + 60, y: rand(40, h - 60), r: rand(24, 38), phase: rand(0, 6) });
          wd.nextStorm = rand(0.9, 1.5) * Math.max(0.42, 1 - wd.t / 70);
        }
        wd.nextSpark -= dt;
        if (wd.nextSpark <= 0) {
          const y0 = rand(50, h - 70);
          const n = 3 + Math.floor(Math.random() * 3);
          for (let k = 0; k < n; k++)
            wd.sparks.push({ x: w + 40 + k * 52, y: y0 + Math.sin(k * 0.9) * 26, taken: false, phase: k, kind: Math.floor(Math.random() * SKILLS.length) });
          wd.nextSpark = rand(1.4, 2.4);
        }

        for (const s of wd.storms) {
          s.x -= speed * dt;
          s.y += Math.sin(wd.t * 2 + s.phase) * 12 * dt;
          if (Math.hypot(s.x - px, s.y - wd.y) < s.r * 0.72 + 9) {
            crash();
            break;
          }
        }
        for (const sp of wd.sparks) {
          sp.x -= speed * dt;
          if (!sp.taken && Math.hypot(sp.x - px, sp.y - wd.y) < 30) {
            sp.taken = true;
            wd.score += 1;
            wd.caught[sp.kind] += 1;
            wd.pops.push({ x: sp.x, y: sp.y - 18, text: `+1 ${SKILLS[sp.kind].name}`, life: 1 });
            wd.combo = wd.t - wd.lastPick < 0.8 ? wd.combo + 1 : 0;
            wd.lastPick = wd.t;
            sfx.collect(wd.combo);
            for (let b = 0; b < 7; b++) {
              const a = rand(0, Math.PI * 2);
              wd.bits.push({ x: sp.x, y: sp.y, vx: Math.cos(a) * rand(40, 140), vy: Math.sin(a) * rand(40, 140), life: 1, color: b % 2 ? SKILLS[sp.kind].color : '#ffffff' });
            }
          }
        }
        wd.storms = wd.storms.filter((s) => s.x > -80);
        wd.sparks = wd.sparks.filter((s) => s.x > -30 && !s.taken);
      } else if (phaseRef.current === 'ready') {
        // idle: gentle bob
        wd.t += dt;
        wd.y = h * 0.5 + Math.sin(now / 600) * 14;
        wd.vy = Math.cos(now / 600) * 30;
      }

      for (const b of wd.bits) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vy += 220 * dt;
        b.life -= dt * 1.6;
      }
      wd.bits = wd.bits.filter((b) => b.life > 0);
      for (const p of wd.pops) {
        p.y -= 34 * dt;
        p.x -= scroll * 0.3 * dt;
        p.life -= dt * 1.1;
      }
      wd.pops = wd.pops.filter((p) => p.life > 0);

      for (const p of wd.puffs) {
        p.x -= scroll * p.depth * dt;
        if (p.x < -p.r * 3) {
          p.x = w + p.r * 3;
          p.y = rand(h * 0.08, h * 0.7);
        }
      }
      wd.bank = (wd.bank + scroll * 0.6 * dt) % 120;

      if (phaseRef.current !== 'over') {
        for (const tp of wd.trail) tp.x -= scroll * dt;
        wd.trail.push({ x: px - 14, y: wd.y + 4 });
        wd.trail = wd.trail.filter((tp) => tp.x > -10).slice(-80);
      }

      /* ---- draw ---- */
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#80abe4');
      sky.addColorStop(1, '#5585cf');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(255,255,255,.35)';
      for (const p of wd.puffs) puff(ctx, p.x, p.y, p.r);

      // cloud bank along the bottom
      ctx.fillStyle = '#fbf3ef';
      for (let x = -wd.bank; x < w + 120; x += 60) puff(ctx, x, h + 6, 34);

      // dashed flight trail
      if (wd.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,.8)';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 8]);
        ctx.beginPath();
        wd.trail.forEach((tp, i) => (i ? ctx.lineTo(tp.x, tp.y) : ctx.moveTo(tp.x, tp.y)));
        ctx.stroke();
        ctx.restore();
      }

      // skill tiles to catch
      for (const sp of wd.sparks) drawSkill(ctx, sp.kind, sp.x, sp.y + Math.sin(now / 260 + sp.phase) * 3, 17);

      for (const s of wd.storms) drawStorm(ctx, s, now / 1000);

      for (const b of wd.bits) {
        ctx.globalAlpha = Math.max(0, b.life);
        ctx.fillStyle = b.color;
        star(ctx, b.x, b.y, 4);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (phaseRef.current !== 'over' || Math.floor(now / 120) % 2) {
        const angle = Math.max(-0.55, Math.min(0.55, wd.vy / (h * 1.3)));
        drawPlane(ctx, px, wd.y, angle);
        drawPilot(ctx, face.current, px, wd.y, angle);
      }

      // "+1 Figma" popups
      ctx.save();
      ctx.font = '800 12px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(30,60,120,.55)';
      for (const p of wd.pops) {
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.5));
        ctx.strokeText(p.text, p.x, p.y);
        ctx.fillStyle = '#fff';
        ctx.fillText(p.text, p.x, p.y);
      }
      ctx.restore();

      // HUD
      if (playing) {
        ctx.fillStyle = '#fff';
        ctx.font = '34px "Rubik Dirt", Montserrat, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(String(wd.score), 18, 46);
        ctx.font = '700 11px Montserrat, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`BEST ${Math.max(best, wd.score)}`, w - 16, 28);
        if (wd.combo >= 2 && wd.t - wd.lastPick < 0.7) {
          ctx.textAlign = 'left';
          ctx.fillStyle = '#f7c72c';
          ctx.fillText(`COMBO ×${wd.combo + 1}`, 20, 66);
        }
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, crash, best]);

  /* ---- input ---- */
  const press = () => {
    if (phaseRef.current === 'playing') {
      holding.current = true;
      return;
    }
    if (phaseRef.current === 'over' && performance.now() - overAt.current < 700) return;
    start();
    holding.current = true;
  };
  const release = () => {
    holding.current = false;
  };

  return (
    <div
      ref={wrapRef}
      data-nofx
      tabIndex={0}
      role="application"
      aria-label="Sky Mail mini-game. Press and hold Space or the up arrow to climb, release to glide."
      onPointerDown={(e) => {
        if ((e.target as Element).closest('[data-ui]')) return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        press();
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onKeyDown={(e) => {
        if (e.code === 'Space' || e.code === 'ArrowUp') {
          e.preventDefault();
          if (!e.repeat) press();
        }
      }}
      onKeyUp={(e) => {
        if (e.code === 'Space' || e.code === 'ArrowUp') release();
      }}
      className={`relative select-none overflow-hidden rounded-[22px] border-4 border-white shadow-[0_24px_60px_rgba(47,99,180,.25)] outline-none focus-visible:ring-4 focus-visible:ring-sun ${
        phase === 'playing' ? 'touch-none cursor-pointer' : 'cursor-pointer'
      }`}
    >
      <canvas ref={canvasRef} className="block w-full" />

      {/* sound toggle inside the game */}
      <button
        type="button"
        data-ui
        onClick={() => sound.set(!soundOn)}
        aria-pressed={soundOn}
        className="label absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[10px] text-ink shadow"
      >
        {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        {soundOn ? 'Sound on' : 'Sound off'}
      </button>

      {phase !== 'playing' && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
          <div className="pointer-events-auto max-w-sm rounded-3xl bg-white/90 px-6 py-6 text-center shadow-[0_18px_40px_rgba(30,60,120,.25)] backdrop-blur-sm">
            {phase === 'ready' ? (
              <>
                <div className="mx-auto mb-3 h-16 w-16 rounded-full border-4 border-white shadow-[0_6px_16px_rgba(47,99,180,.35)]" style={FACE_BG} role="img" aria-label="Santhosh, your pilot" />
                <p className="chalk-ink text-5xl">SKY MAIL</p>
                <p className="mt-3 text-[13px] leading-relaxed text-ink/80">
                  Fly with Santhosh! Hold to climb, let go to glide. Catch <span className="font-bold text-[#a259ff]">Figma</span>,{' '}
                  <span className="font-bold text-[#ea4b71]">n8n</span>, <span className="font-bold text-[#149eca]">React</span> and more — dodge
                  the <span className="font-bold text-[#3e5280]">storms</span>.
                </p>
                <button
                  type="button"
                  onClick={(e) => e.detail === 0 && start()}
                  className="label mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[11px] text-white transition-colors hover:bg-royal"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> Hold to fly
                </button>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-ink-soft">Mouse · Touch · Space / ↑</p>
              </>
            ) : (
              <>
                <p className="label text-xs text-ink-soft">Caught in a storm!</p>
                <p className="chalk-ink mt-1 text-6xl">{score}</p>
                <p className="mt-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-ink">
                  <Trophy className="h-3.5 w-3.5 text-[#c99a00]" />
                  {newBest ? 'New best score!' : `Best ${best}`}
                </p>
                {caught.some(Boolean) && (
                  <>
                    <p className="label mt-4 text-[10px] text-ink-soft">Skills collected</p>
                    <ul className="mt-2 flex flex-wrap justify-center gap-1.5">
                      {SKILLS.map((sk, i) =>
                        caught[i] ? (
                          <li
                            key={sk.name}
                            className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                            style={{ background: `${sk.color}1f`, color: sk.color }}
                          >
                            {sk.name} ×{caught[i]}
                          </li>
                        ) : null,
                      )}
                    </ul>
                  </>
                )}
                <button
                  type="button"
                  onClick={(e) => e.detail === 0 && start()}
                  className="label mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[11px] text-white transition-colors hover:bg-royal"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Play again
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
