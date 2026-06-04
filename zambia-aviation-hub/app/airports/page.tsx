'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AIRPORTS } from '@/data';
import AirportCard from '@/components/cards/AirportCard';
import CountUp from '@/components/ui/CountUp';
import RouteMap from '@/components/map/RouteMap';
import { Chevron, Arrow } from '@/components/ui/Icons';

const REGIONS = ['All regions', ...Array.from(new Set(AIRPORTS.map(a => a.region)))];

export default function AirportsPage() {
  const router = useRouter();
  const [activeRegion, setActiveRegion] = useState('All regions');

  const filtered = activeRegion === 'All regions'
    ? AIRPORTS
    : AIRPORTS.filter(a => a.region === activeRegion);

  return (
    <>
      {/* PAGE HEADER */}
      <header className="section--tight" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <div className="crumb" style={{ marginBottom: 20 }}>
            <Link href="/">Home</Link>
            <Chevron />
            <span style={{ color: 'var(--ink)' }}>Airports</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 30, flexWrap: 'wrap' }}>
            <div style={{ maxWidth: 640 }}>
              <span className="eyebrow">Airports</span>
              <h1 className="h1" style={{ margin: '16px 0 14px' }}>Zambia&apos;s gateways to the world</h1>
              <p className="lead">Four international airports anchor the country&apos;s aviation map — each a gateway to a different region, economy and adventure.</p>
            </div>
            <div style={{ display: 'flex', gap: 30 }}>
              <div>
                <CountUp value={4} className="stat-value" style={{ fontSize: 34, display: 'block' }} />
                <div className="stat-label">International</div>
              </div>
              <div>
                <CountUp value={8} suffix="+" className="stat-value" style={{ fontSize: 34, display: 'block' }} />
                <div className="stat-label">Domestic strips</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* FILTER STRIP */}
      <section style={{ padding: '0 0 8px' }}>
        <div className="wrap">
          <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}>
            {REGIONS.map(r => (
              <button
                key={r}
                className={`region-pill${r === activeRegion ? ' active' : ''}`}
                onClick={() => setActiveRegion(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* AIRPORT GRID */}
      <section className="section" style={{ paddingTop: 36 }}>
        <div className="wrap">
          <div className="grid g-2" style={{ gap: 28 }}>
            {filtered.map((a, i) => (
              <AirportCard key={a.code} airport={a} delay={(i % 2) as 0|1} />
            ))}
          </div>
        </div>
      </section>

      {/* MAP CONTEXT */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="airp-map-grid">
            <div>
              <span className="eyebrow green">On the map</span>
              <h2 className="h2" style={{ margin: '16px 0 14px' }}>Where they sit</h2>
              <p className="lead">From the central hub at Lusaka to the falls in the south and the wild east, Zambia&apos;s airports trace the shape of the country itself.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 26 }}>
                {AIRPORTS.map(a => (
                  <Link
                    key={a.code}
                    href={`/airports/${a.code}`}
                    className="ap-legend-row"
                  >
                    <span className="code-badge" style={{ background: 'var(--ink)', flexShrink: 0 }}>{a.code}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, color: 'var(--ink)', fontSize: 14.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.short}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 1 }}>{a.city} · {a.region}</div>
                    </div>
                    <span style={{ marginLeft: 'auto', color: 'var(--blue)', display: 'flex', flexShrink: 0 }}><Arrow /></span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="map-card mapwrap reveal">
              <RouteMap filter="all" allNodes onNode={(code) => {
                const ap = AIRPORTS.find(a => a.code === code);
                if (ap) router.push(`/airports/${code}`);
              }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
