import { useSyncExternalStore } from 'react';

/*
 * Tiny synthesized sound engine (Web Audio, no audio files).
 * Off by default; the visitor turns it on with the nav toggle and the choice is remembered.
 */

const KEY = 'portfolio-sfx';
let enabled = false;
try {
  enabled = localStorage.getItem(KEY) === 'on';
} catch {
  /* storage blocked: stay off */
}

const listeners = new Set<() => void>();

let ctx: AudioContext | null = null;
let master: GainNode | null = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.32;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

type ToneOpts = { freq: number; to?: number; dur?: number; type?: OscillatorType; gain?: number; delay?: number };

function tone({ freq, to, dur = 0.12, type = 'sine', gain = 0.2, delay = 0 }: ToneOpts) {
  if (!enabled) return;
  const c = audio();
  if (!c || !master) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.03);
}

let noiseBuf: AudioBuffer | null = null;
function noise({ dur = 0.3, gain = 0.2, freq = 800, to, q = 0.8, delay = 0 }: { dur?: number; gain?: number; freq?: number; to?: number; q?: number; delay?: number }) {
  if (!enabled) return;
  const c = audio();
  if (!c || !master) return;
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = c.currentTime + delay;
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.Q.value = q;
  f.frequency.setValueAtTime(freq, t);
  if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(master);
  src.start(t);
  src.stop(t + dur + 0.05);
}

// pentatonic steps keep any sequence sounding pleasant
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const note = (base: number, step: number) => base * Math.pow(2, PENTA[step % PENTA.length] / 12);

let lastHover = 0;

export const sfx = {
  hover() {
    const now = performance.now();
    if (now - lastHover < 70) return;
    lastHover = now;
    tone({ freq: 1900, dur: 0.035, gain: 0.04 });
  },
  click: () => tone({ freq: 520, to: 900, dur: 0.09, type: 'triangle', gain: 0.16 }),
  letter: (i: number) => tone({ freq: note(392, i), dur: 0.16, type: 'triangle', gain: 0.12 }),
  whoosh: () => noise({ dur: 0.5, gain: 0.22, freq: 350, to: 2600 }),
  ding: (i: number) => {
    tone({ freq: note(660, i * 2), dur: 0.22, gain: 0.14 });
    tone({ freq: note(660, i * 2) * 2, dur: 0.18, gain: 0.04, delay: 0.01 });
  },
  success() {
    [0, 2, 4, 5].forEach((s, i) => tone({ freq: note(523, s), dur: 0.28, type: 'triangle', gain: 0.13, delay: i * 0.09 }));
  },
  collect: (combo: number) => {
    tone({ freq: note(784, combo), dur: 0.12, type: 'square', gain: 0.06 });
    tone({ freq: note(784, combo + 2), dur: 0.14, type: 'sine', gain: 0.1, delay: 0.05 });
  },
  crash() {
    noise({ dur: 0.6, gain: 0.35, freq: 900, to: 120, q: 0.5 });
    tone({ freq: 300, to: 60, dur: 0.5, type: 'sawtooth', gain: 0.1 });
  },
  start() {
    noise({ dur: 0.4, gain: 0.15, freq: 500, to: 2200 });
    [0, 2, 4].forEach((s, i) => tone({ freq: note(523, s), dur: 0.14, type: 'triangle', gain: 0.1, delay: i * 0.07 }));
  },
};

export const sound = {
  get enabled() {
    return enabled;
  },
  set(v: boolean) {
    enabled = v;
    try {
      localStorage.setItem(KEY, v ? 'on' : 'off');
    } catch {
      /* ignore */
    }
    listeners.forEach((l) => l());
    if (v) sfx.success();
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};

export function useSoundEnabled() {
  return useSyncExternalStore(sound.subscribe, () => enabled, () => false);
}
