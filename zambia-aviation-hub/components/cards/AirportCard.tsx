import Link from 'next/link';
import { Arrow, Pin } from '@/components/ui/Icons';
import PlaceholderMedia from '@/components/ui/PlaceholderMedia';
import type { Airport } from '@/types';

interface Props {
  airport: Airport;
  delay?: 0 | 1 | 2 | 3 | 4;
  className?: string;
}

const TYPE_COLORS: Record<string, string> = {
  blue: 'var(--blue)',
  green: 'var(--green)',
  sky: '#0369a1',
};

export default function AirportCard({ airport: a, delay = 0, className = '' }: Props) {
  const delayClass = delay > 0 ? ` d${delay}` : '';
  return (
    <Link
      href={`/airports/${a.code}`}
      className={`card card-hover airport-card reveal${delayClass}${className ? ' ' + className : ''}`}
    >
      <PlaceholderMedia
        theme={a.hero}
        label={a.heroLabel}
        style={{ aspectRatio: '16/10' }}
      >
        {/* Type badge */}
        <span
          className={`tag ${a.typeClass} tag--dot`}
          style={{ position: 'absolute', top: 14, left: 14, zIndex: 5 }}
        >
          {a.type}
        </span>
        {/* IATA/ICAO badge */}
        <span
          className="code-badge"
          style={{ position: 'absolute', top: 14, right: 14, zIndex: 5 }}
        >
          {a.code} · {a.icao}
        </span>
      </PlaceholderMedia>

      <div className="body">
        {/* City / region line */}
        <div className="city-line">
          <span style={{ color: TYPE_COLORS[a.typeClass] || 'var(--blue)', display: 'flex', flexShrink: 0 }}>
            <Pin />
          </span>
          <span style={{ fontWeight: 600 }}>{a.city}</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span style={{ color: 'var(--muted)' }}>{a.region}</span>
        </div>

        {/* Name */}
        <h3 style={{ lineHeight: 1.2 }}>{a.short}</h3>

        {/* Key stats */}
        <div className="stats-row">
          <div className="s">
            <div className="stat-value">{a.stats[0].v}</div>
            <div className="stat-label">{a.stats[0].k}</div>
          </div>
          <div className="s">
            <div className="stat-value">{a.stats[1].v}</div>
            <div className="stat-label">{a.stats[1].k}</div>
          </div>
          {a.stats[2] && (
            <div className="s">
              <div className="stat-value">{a.stats[2].v}</div>
              <div className="stat-label">{a.stats[2].k}</div>
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="tags-row">
          {a.tags.slice(0, 3).map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
          {a.tags.length > 3 && (
            <span className="tag" style={{ color: 'var(--faint)' }}>+{a.tags.length - 3}</span>
          )}
        </div>

        {/* CTA */}
        <div className="foot">
          <span className="explore">
            Explore airport
            <span className="btn-arrow"><Arrow /></span>
          </span>
        </div>
      </div>
    </Link>
  );
}
