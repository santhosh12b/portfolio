import { Lock, Webhook } from 'lucide-react';
import { ToolLogo } from './ToolLogo';

/** Screenshot shown inside a clean browser window, with the real URL in the address bar. */
export function BrowserFrame({ src, alt, url }: { src: string; alt: string; url: string }) {
  const host = url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_22px_48px_rgba(47,99,180,.22)] transition-transform duration-500 group-hover:-translate-y-1">
      <div className="flex items-center gap-3 border-b border-black/5 bg-[#f3f4f7] px-3 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-white px-3 py-1 text-[11px] font-medium text-neutral-500">
          <Lock className="h-3 w-3 shrink-0" />
          <span className="truncate">{host}</span>
        </span>
        <span className="w-[42px]" />
      </div>
      <img src={src} alt={alt} loading="lazy" className="block h-auto w-full bg-neutral-100" />
    </div>
  );
}

/** Mobile screenshot inside a phone. */
export function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[230px] rounded-[38px] bg-[#16181d] p-[9px] shadow-[0_24px_50px_rgba(30,40,70,.35)] ring-1 ring-black/40 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-1.5deg]">
      <div className="relative flex aspect-[9/18.5] flex-col overflow-hidden rounded-[30px] bg-white">
        {/* status bar, so the notch never covers the site's header */}
        <div className="relative flex h-7 shrink-0 items-center justify-between bg-[#16181d] px-5 text-[9px] font-semibold text-white">
          <span>9:41</span>
          <span className="absolute left-1/2 top-1.5 h-[16px] w-[64px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-end gap-[2px]">
            {[3, 5, 7, 9].map((h) => (
              <span key={h} className="w-[2px] rounded-sm bg-white" style={{ height: h }} />
            ))}
            <span className="ml-1 h-[8px] w-[15px] rounded-[2px] border border-white/80 p-[1px]">
              <span className="block h-full w-3/4 rounded-[1px] bg-white" />
            </span>
          </span>
        </div>
        <img src={src} alt={alt} loading="lazy" className="min-h-0 w-full flex-1 object-cover object-top" />
      </div>
    </div>
  );
}

/* ---------------- CRM & lead automation, drawn as a workflow ---------------- */

type Node = { x: number; y: number; label: string; tool?: string };

// positions in % of the canvas
const NODES: Node[] = [
  { x: 11, y: 36, label: 'Lead webhook' },
  { x: 35, y: 36, label: 'Enrich · Apify', tool: 'Apify' },
  { x: 35, y: 76, label: 'Log · Sheets', tool: 'Google Sheets API' },
  { x: 60, y: 36, label: 'Zoho Bigin CRM', tool: 'Zoho Bigin' },
  { x: 86, y: 18, label: 'WhatsApp alert', tool: 'WhatsApp API' },
  { x: 86, y: 56, label: 'Instantly outreach', tool: 'Instantly AI' },
];
const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [3, 4],
  [3, 5],
];

function curve(a: Node, b: Node) {
  if (Math.abs(a.x - b.x) < 2) return `M${a.x} ${a.y} L${b.x} ${b.y}`;
  const mx = (a.x + b.x) / 2;
  return `M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
}

export function CrmFlowArt() {
  return (
    <div
      className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-black/10 bg-[#f7f6f2] shadow-[0_22px_48px_rgba(47,99,180,.22)]"
      style={{ backgroundImage: 'radial-gradient(rgba(47,99,180,.2) 1.1px, transparent 1.1px)', backgroundSize: '18px 18px' }}
      role="img"
      aria-label="Workflow: a lead webhook is enriched with Apify, logged to Google Sheets, created in Zoho Bigin CRM, then triggers a WhatsApp alert and Instantly outreach."
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {LINKS.map(([a, b]) => (
          <path
            key={`${a}-${b}`}
            d={curve(NODES[a], NODES[b])}
            fill="none"
            stroke="#2f63b4"
            strokeOpacity=".55"
            strokeWidth="2"
            strokeDasharray="5 6"
            vectorEffect="non-scaling-stroke"
            className="crm-flow"
          />
        ))}
      </svg>

      {NODES.map((n) => (
        <div key={n.label} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          {n.tool ? (
            <ToolLogo name={n.tool} size={42} />
          ) : (
            <span className="flex h-[42px] w-[42px] items-center justify-center rounded-l-[21px] rounded-r-[12px] bg-ink text-white shadow-[0_6px_14px_rgba(47,99,180,.3)]">
              <Webhook className="h-5 w-5" />
            </span>
          )}
          <span className="mt-1.5 whitespace-nowrap rounded bg-white/80 px-1.5 text-[10px] font-semibold text-ink">{n.label}</span>
        </div>
      ))}

      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2 text-[10px] font-semibold">
        <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[#2fa86a] shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2fa86a]" /> Workflow active
        </span>
        <span className="rounded-full bg-white px-2.5 py-1 text-ink-soft shadow-sm">Built in n8n</span>
      </div>
    </div>
  );
}
