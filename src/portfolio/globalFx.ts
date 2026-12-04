import { useEffect } from 'react';
import { sfx } from './sound';

const BURST_COLORS = ['#f7c72c', '#6b9bdc', '#2f63b4', '#ffffff', '#ffc2d6'];

function burst(x: number, y: number) {
  const layer = document.createElement('div');
  layer.style.cssText = `position:fixed;left:${x}px;top:${y}px;pointer-events:none;z-index:9999`;
  document.body.appendChild(layer);
  const count = 9;
  let done = 0;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.textContent = '✦';
    const size = 8 + Math.random() * 10;
    s.style.cssText = `position:absolute;left:0;top:0;font-size:${size}px;line-height:1;color:${BURST_COLORS[i % BURST_COLORS.length]};text-shadow:0 1px 2px rgba(30,60,120,.35);transform:translate(-50%,-50%)`;
    layer.appendChild(s);
    const a = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const d = 26 + Math.random() * 30;
    s.animate(
      [
        { transform: 'translate(-50%,-50%) scale(.4) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(1) rotate(${Math.random() * 180}deg)`, opacity: 0 },
      ],
      { duration: 650 + Math.random() * 250, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' },
    ).onfinish = () => {
      done += 1;
      if (done === count) layer.remove();
    };
  }
}

/** Page-wide hover/click sounds and the click sparkle burst. Areas marked data-nofx opt out. */
export function useGlobalFx() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastEl: Element | null = null;
    const over = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const el = (e.target as Element).closest?.('a,button');
      if (el && el !== lastEl && !el.closest('[data-nofx]')) sfx.hover();
      lastEl = el;
    };
    const click = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest?.('[data-nofx]')) return;
      if (t.closest?.('a,button')) sfx.click();
      if (!reduced && e.detail > 0) burst(e.clientX, e.clientY);
    };
    document.addEventListener('pointerover', over);
    document.addEventListener('click', click);
    return () => {
      document.removeEventListener('pointerover', over);
      document.removeEventListener('click', click);
    };
  }, []);
}
