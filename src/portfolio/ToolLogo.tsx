import {
  siAnthropic, siClaude, siElevenlabs, siGooglegemini, siGooglesheets, siInstagram, siMake, siModelcontextprotocol,
  siN8n, siOpenrouter, siResend, siWhatsapp, siZapier, siZoho,
} from 'simple-icons';

type Brand = { bg: string; fg: string; path?: string; mono?: string };

/*
 * Logo tiles for the automation / AI stack. Official marks come from simple-icons (CC0).
 * Tools missing from that set get a monogram tile in a brand-style colour.
 */
const BRANDS: Record<string, Brand> = {
  n8n: { bg: '#ffffff', fg: '#ea4b71', path: siN8n.path },
  'Make.com': { bg: '#6d00cc', fg: '#ffffff', path: siMake.path },
  Zapier: { bg: '#ffffff', fg: '#ff4f00', path: siZapier.path },
  'Claude AI': { bg: '#ffffff', fg: '#d97757', path: siClaude.path },
  'Claude API': { bg: '#191919', fg: '#f0efea', path: siAnthropic.path },
  'Google Gemini': { bg: '#ffffff', fg: '#8e75b2', path: siGooglegemini.path },
  OpenRouter: { bg: '#334155', fg: '#ffffff', path: siOpenrouter.path },
  ElevenLabs: { bg: '#000000', fg: '#ffffff', path: siElevenlabs.path },
  'Stability AI': { bg: '#7c3aed', fg: '#ffffff', mono: 'St' },
  'Sarvam AI': { bg: '#ff7a1a', fg: '#ffffff', mono: 'Sa' },
  Apify: { bg: '#97d700', fg: '#14213d', mono: 'Ap' },
  Lemlist: { bg: '#316bff', fg: '#ffffff', mono: 'Le' },
  'Instantly AI': { bg: '#1d4ed8', fg: '#ffffff', mono: 'In' },
  Resend: { bg: '#000000', fg: '#ffffff', path: siResend.path },
  'Zoho Bigin': { bg: '#ffffff', fg: '#e42527', path: siZoho.path },
  'Google Sheets API': { bg: '#ffffff', fg: '#34a853', path: siGooglesheets.path },
  Twilio: { bg: '#f22f46', fg: '#ffffff', mono: 'Tw' },
  'WhatsApp API': { bg: '#25d366', fg: '#ffffff', path: siWhatsapp.path },
  'Instagram Graph API': { bg: '#ffffff', fg: '#ff0069', path: siInstagram.path },
  'MCP (Model Context Protocol)': { bg: '#000000', fg: '#ffffff', path: siModelcontextprotocol.path },
};

export function ToolLogo({ name, size = 40 }: { name: string; size?: number }) {
  const b = BRANDS[name] ?? { bg: '#2f63b4', fg: '#ffffff', mono: name.slice(0, 2) };
  const light = b.bg.toLowerCase() === '#ffffff';
  return (
    <span
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center rounded-[12px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]"
      style={{
        width: size,
        height: size,
        background: b.bg,
        boxShadow: `${light ? 'inset 0 0 0 1.5px rgba(47,99,180,.14), ' : ''}0 6px 14px rgba(47,99,180,.18)`,
      }}
    >
      {b.path ? (
        <svg viewBox="0 0 24 24" fill={b.fg} style={{ width: size * 0.5, height: size * 0.5 }}>
          <path d={b.path} />
        </svg>
      ) : (
        <span className="font-extrabold leading-none tracking-tight" style={{ color: b.fg, fontSize: size * 0.36 }}>
          {b.mono}
        </span>
      )}
    </span>
  );
}
