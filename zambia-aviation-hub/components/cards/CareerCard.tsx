import Link from 'next/link';
import { Icon, Arrow } from '@/components/ui/Icons';
import type { Career } from '@/types';

interface Props {
  career: Career;
  delay?: 0 | 1 | 2 | 3 | 4;
}

const DEMAND_COLORS: Record<string, { bg: string; text: string }> = {
  High:    { bg: 'rgba(22,163,74,0.1)',  text: '#15803d' },
  Steady:  { bg: 'rgba(37,99,235,0.1)',  text: '#1d4ed8' },
  Growing: { bg: 'rgba(14,165,233,0.1)', text: '#0369a1' },
  Rising:  { bg: 'rgba(234,138,42,0.1)', text: '#b45309' },
};

export default function CareerCard({ career: c, delay = 0 }: Props) {
  const delayClass = delay > 0 ? ` d${delay}` : '';
  const isGreen = c.tone === 'green';

  const demandMeta = c.meta.find(([k]) => k === 'Demand');
  const entryMeta  = c.meta.find(([k]) => k === 'Entry');
  const demandStyle = demandMeta ? (DEMAND_COLORS[demandMeta[1]] || DEMAND_COLORS['Steady']) : null;

  return (
    <Link href={`/careers#${c.slug}`} className={`card card-hover career-card reveal${delayClass}`}>
      {/* Icon + demand badge row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div className={`ic${isGreen ? ' green' : ''}`}>
          <Icon name={c.icon} />
        </div>
        {demandMeta && demandStyle && (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '4px 10px', borderRadius: 999, fontSize: 11.5, fontWeight: 600,
            background: demandStyle.bg, color: demandStyle.text,
            flexShrink: 0,
          }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor', flexShrink: 0 }} />
            {demandMeta[1]} demand
          </span>
        )}
      </div>

      <h3 style={{ fontSize: 19, lineHeight: 1.2 }}>{c.title}</h3>

      <p style={{ color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.6, flexGrow: 1 }}>{c.blurb}</p>

      {/* Entry + duration row */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {entryMeta && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            padding: '8px 12px', borderRadius: 10,
            background: isGreen ? 'var(--green-50)' : 'var(--blue-50)',
            border: `1px solid ${isGreen ? 'var(--green-100)' : 'var(--blue-100)'}`,
          }}>
            <span style={{
              fontSize: 10, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase',
              fontFamily: "'JetBrains Mono', monospace",
              color: isGreen ? 'var(--green-600)' : 'var(--blue-700)',
            }}>
              Entry
            </span>
            <span style={{
              fontSize: 13, fontWeight: 700,
              color: isGreen ? 'var(--green-600)' : 'var(--blue-700)',
            }}>
              {entryMeta[1]}
            </span>
          </div>
        )}
        {c.duration && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            padding: '8px 12px', borderRadius: 10,
            background: 'var(--surface-2)',
            border: '1px solid var(--line)',
          }}>
            <span style={{
              fontSize: 10, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase',
              fontFamily: "'JetBrains Mono', monospace",
              color: 'var(--faint)',
            }}>
              Train
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)' }}>
              {c.duration}
            </span>
          </div>
        )}
      </div>

      <span className="learn">
        View pathway <span className="btn-arrow"><Arrow /></span>
      </span>
    </Link>
  );
}
