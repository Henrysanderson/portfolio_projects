import { AIRLINES } from '@/data';
import PlaceholderMedia from '@/components/ui/PlaceholderMedia';
import type { Aircraft } from '@/types';

interface Props {
  id: string;
  aircraft: Aircraft;
  delay?: 0 | 1 | 2 | 3 | 4;
}

export default function AircraftCard({ id, aircraft: ac, delay = 0 }: Props) {
  const al = AIRLINES.find(x => x.key === ac.airline)!;
  const delayClass = delay > 0 ? ` d${delay}` : '';
  const isZambia = ac.airline === 'zambia';
  const accentColor = al.color;

  return (
    <div className={`card card-hover aircraft-card reveal${delayClass}`}>
      <PlaceholderMedia
        theme={ac.media}
        label={ac.mediaLabel}
        style={{ aspectRatio: '16/9' }}
      >
        {/* Airline badge */}
        <span
          className="code-badge"
          style={{
            position: 'absolute', top: 14, right: 14, zIndex: 5,
            background: accentColor,
            boxShadow: `0 4px 12px ${accentColor}55`,
          }}
        >
          {al.initials}
        </span>
        {/* Kind badge bottom-left */}
        <span
          className={`tag ${isZambia ? 'green' : 'blue'}`}
          style={{ position: 'absolute', bottom: 42, left: 14, zIndex: 5 }}
        >
          {ac.kind}
        </span>
      </PlaceholderMedia>

      <div className="body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Airline name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
              background: accentColor,
            }}
          />
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '.04em' }}>
            {al.name.toUpperCase()}
          </span>
        </div>

        <h3 style={{ fontSize: 18, lineHeight: 1.2, margin: 0 }}>{ac.name}</h3>
        <p style={{ color: 'var(--muted)', fontSize: 13.5, lineHeight: 1.55, margin: 0 }}>{ac.blurb}</p>

        <div className="spec-grid">
          {ac.specs.map(([k, v]) => (
            <div key={k} className="spec">
              <div className="k">{k}</div>
              <div className="v mono" style={{ color: accentColor }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
