import Link from 'next/link';
import { AIRLINES, AIRCRAFT, ROUTES, CITIES } from '@/data';
import { AirlineLogo } from '@/components/cards/AirlineCard';
import AircraftCard from '@/components/cards/AircraftCard';
import Reveal from '@/components/ui/Reveal';
import { Chevron, Route, Plane } from '@/components/ui/Icons';
import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Airlines & Aircraft — Zambia Aviation Hub',
};

export default function AirlinesPage() {
  const al1 = AIRLINES[0];
  const al2 = AIRLINES[1];

  const compareRows: [string, string, string][] = [
    ['Founded',      al1.founded,            al2.founded],
    ['Type',         al1.type,               al2.type],
    ['Hub',          al1.base,               al2.base],
    ['Fleet size',   al1.fleetSize + ' aircraft', al2.fleetSize + ' aircraft'],
    ['Destinations', String(al1.destinations), String(al2.destinations)],
    ['Route focus',  al1.routesFocus,        al2.routesFocus],
  ];

  return (
    <>
      {/* PAGE HEADER */}
      <header className="section--tight" style={{ paddingTop: 56, paddingBottom: 30 }}>
        <div className="wrap">
          <div className="crumb" style={{ marginBottom: 20 }}>
            <Link href="/">Home</Link>
            <Chevron />
            <span style={{ color: 'var(--ink)' }}>Airlines &amp; Aircraft</span>
          </div>
          <div style={{ maxWidth: 680 }}>
            <span className="eyebrow">Airlines &amp; fleet</span>
            <h1 className="h1" style={{ margin: '16px 0 14px' }}>The aircraft flying Zambia&apos;s skies</h1>
            <p className="lead">Meet the two national carriers and the turboprops and jets that connect the country — from 29-seat regional workhorses to wide-cabin jets.</p>
          </div>
        </div>
      </header>

      {/* AIRLINE SECTIONS */}
      <section className="section" style={{ paddingTop: 36 }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
          {AIRLINES.map((al, idx) => (
            <Reveal key={al.key}>
              <div id={al.key} style={{ scrollMarginTop: 90 }}>
                <div className="airline-sec-grid">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                      <AirlineLogo airline={al} size={64} />
                      <div>
                        <h2 className="h2" style={{ fontSize: 30 }}>{al.name}</h2>
                        <div className="mono" style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 2 }}>
                          {al.code} · {al.type}
                        </div>
                      </div>
                    </div>
                    <p className="lead" style={{ fontSize: 17 }}>{al.blurb}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 14, marginTop: 26 }}>
                      {al.stats.map(([label, value]) => (
                        <div key={label} className="card" style={{ padding: '16px 18px' }}>
                          <div className="stat-value" style={{ fontSize: 24 }}>{value}</div>
                          <div className="stat-label" style={{ fontSize: 12.5 }}>{label}</div>
                        </div>
                      ))}
                    </div>
                    <div
                      style={{
                        display: 'flex', alignItems: 'center', gap: 10, marginTop: 22,
                        padding: '14px 18px', borderRadius: 14,
                        background: al.key === 'zambia' ? 'var(--green-50)' : 'var(--blue-50)',
                      }}
                    >
                      <span style={{ color: al.color, flexShrink: 0 }}><Route /></span>
                      <div style={{ fontSize: 14, color: 'var(--ink-2)' }}>
                        <b style={{ color: 'var(--ink)' }}>Route focus:</b> {al.routesFocus}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div className="grid g-2" style={{ gap: 20 }}>
                      {al.aircraft.map((key, i) => (
                        <AircraftCard
                          key={key}
                          id={key}
                          aircraft={AIRCRAFT[key]}
                          delay={(i % 2) as 0|1}
                        />
                      ))}
                    </div>

                    {/* Key routes for this airline */}
                    {(() => {
                      const alRoutes = ROUTES.filter(r => r.airline === al.key).slice(0, 4);
                      if (!alRoutes.length) return null;
                      return (
                        <div className="card" style={{ padding: '10px 20px' }}>
                          <div className="mono" style={{ fontSize: 10.5, letterSpacing: '.12em', color: 'var(--faint)', textTransform: 'uppercase', paddingBottom: 10, borderBottom: '1px solid var(--line)' }}>
                            Key routes
                          </div>
                          {alRoutes.map((r, i) => {
                            const cf = CITIES[r.from];
                            const ct = CITIES[r.to];
                            const isLast = i === alRoutes.length - 1;
                            const isDaily = r.freq === 'Daily';
                            return (
                              <div key={`${r.from}-${r.to}`} style={{
                                display: 'flex', alignItems: 'center', gap: 12,
                                padding: '11px 0',
                                borderBottom: isLast ? 'none' : '1px solid var(--line)',
                              }}>
                                {/* Route endpoints */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                                  <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', letterSpacing: '.04em' }}>{r.from}</span>
                                  <span style={{ color: al.color, display: 'flex', flexShrink: 0 }}><Plane /></span>
                                  <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', letterSpacing: '.04em' }}>{r.to}</span>
                                  <span style={{ fontSize: 12, color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {cf?.city} → {ct?.city}
                                  </span>
                                </div>
                                {/* Meta */}
                                <div style={{ display: 'flex', gap: 6, flexShrink: 0, alignItems: 'center' }}>
                                  <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>{r.dur}</span>
                                  {r.freq && (
                                    <span style={{
                                      fontSize: 10.5, fontWeight: 600, padding: '2px 8px', borderRadius: 999,
                                      background: isDaily ? 'var(--green-50)' : 'var(--blue-50)',
                                      color: isDaily ? 'var(--green-600)' : 'var(--blue-700)',
                                    }}>
                                      {r.freq}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow green">Side by side</span>
            <h2 className="h2" style={{ marginTop: 14 }}>Comparing the carriers</h2>
          </div>
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', minWidth: 520 }}>
              {/* Header row */}
              <div style={{ padding: 24, borderBottom: '1px solid var(--line)' }} />
              <div style={{ padding: 24, borderBottom: '1px solid var(--line)', borderLeft: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <AirlineLogo airline={al1} size={40} />
                <b style={{ color: 'var(--ink)' }}>{al1.name}</b>
              </div>
              <div style={{ padding: 24, borderBottom: '1px solid var(--line)', borderLeft: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 12 }}>
                <AirlineLogo airline={al2} size={40} />
                <b style={{ color: 'var(--ink)' }}>{al2.name}</b>
              </div>

              {/* Data rows */}
              {compareRows.map(([label, v1, v2], i) => {
                const isLast = i === compareRows.length - 1;
                const rowBg = i % 2 === 0 ? '#fff' : 'var(--surface)';
                return (
                  <React.Fragment key={label}>
                    <div style={{ padding: '17px 24px', background: rowBg, borderBottom: isLast ? 'none' : '1px solid var(--line)', fontWeight: 500, color: 'var(--muted)', fontSize: 13.5 }}>{label}</div>
                    <div style={{ padding: '17px 24px', background: rowBg, borderBottom: isLast ? 'none' : '1px solid var(--line)', borderLeft: '1px solid var(--line)', color: 'var(--ink)', fontWeight: 700, fontSize: 14 }}>{v1}</div>
                    <div style={{ padding: '17px 24px', background: rowBg, borderBottom: isLast ? 'none' : '1px solid var(--line)', borderLeft: '1px solid var(--line)', color: 'var(--ink)', fontWeight: 700, fontSize: 14 }}>{v2}</div>
                  </React.Fragment>
                );
              })}
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL AIRCRAFT */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">The fleet</span>
            <h2 className="h2" style={{ marginTop: 14 }}>Aircraft in service</h2>
            <p className="lead">Tap through the types that make up Zambia&apos;s national fleets.</p>
          </div>
          <div className="grid g-4">
            {Object.entries(AIRCRAFT).map(([key, ac], i) => (
              <AircraftCard key={key} id={key} aircraft={ac} delay={(i % 4) as 0|1|2|3|4} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
