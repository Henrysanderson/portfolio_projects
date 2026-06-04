import Link from 'next/link';
import { Arrow } from '@/components/ui/Icons';
import { AIRCRAFT } from '@/data';
import type { Airline } from '@/types';

interface Props {
  airline: Airline;
  delay?: 0 | 1 | 2 | 3 | 4;
}

export function AirlineLogo({ airline, size = 60 }: { airline: Airline; size?: number }) {
  const secondColor = airline.key === 'zambia' ? '#34d27b' : '#5b9bff';
  return (
    <div
      className="airline-logo-box"
      style={{
        background: `linear-gradient(145deg, ${airline.color}, ${secondColor})`,
        width: size,
        height: size,
        fontSize: size * 0.36,
      }}
    >
      {airline.initials}
    </div>
  );
}

export default function AirlineCard({ airline: al, delay = 0 }: Props) {
  const delayClass = delay > 0 ? ` d${delay}` : '';
  return (
    <div className={`card card-hover airline-card reveal${delayClass}`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <AirlineLogo airline={al} size={60} />
        <div>
          <h3 style={{ fontSize: 23 }}>{al.name}</h3>
          <div className="mono" style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 2 }}>
            {al.type} · est. {al.founded}
          </div>
        </div>
      </div>

      <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.6 }}>{al.blurb}</p>

      <div style={{ display: 'flex', gap: 26, paddingTop: 18, borderTop: '1px solid var(--line)' }}>
        {al.stats.map(([label, value]) => (
          <div key={label}>
            <div className="stat-value" style={{ fontSize: 22 }}>{value}</div>
            <div className="stat-label" style={{ fontSize: 12 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Fleet type chips */}
      <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', paddingTop: 16, borderTop: '1px solid var(--line)' }}>
        <span style={{
          fontSize: 10.5, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
          fontFamily: "'JetBrains Mono', monospace", color: 'var(--faint)',
          alignSelf: 'center', paddingRight: 2,
        }}>Fleet</span>
        {al.aircraft.map(key => {
          const ac = AIRCRAFT[key];
          return (
            <span key={key} style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '4px 11px', borderRadius: 999,
              background: 'var(--surface-2)', fontSize: 12, fontWeight: 600, color: 'var(--ink-2)',
            }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: al.color, flexShrink: 0 }} />
              {ac?.kind || key}
            </span>
          );
        })}
      </div>

      <Link
        href={`/airlines#${al.key}`}
        style={{ color: al.color, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 7 }}
      >
        View fleet & routes <span className="btn-arrow"><Arrow /></span>
      </Link>
    </div>
  );
}
