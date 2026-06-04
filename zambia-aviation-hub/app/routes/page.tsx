'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ROUTES, CITIES, AIRCRAFT } from '@/data';
import RouteMap from '@/components/map/RouteMap';
import Reveal from '@/components/ui/Reveal';
import { Chevron, Plane, Route, Pin, Globe } from '@/components/ui/Icons';
import CountUp from '@/components/ui/CountUp';

type Filter = 'all' | 'proflight' | 'zambia';

const FILTERS = [
  { key: 'all' as Filter,      label: 'All airlines',    cls: 'all',      color: '#0c1a3a' },
  { key: 'proflight' as Filter, label: 'Proflight Zambia', cls: 'proflight', color: '#2563eb' },
  { key: 'zambia' as Filter,   label: 'Zambia Airways',  cls: 'zambia',   color: '#16a34a' },
];

export default function RoutesPage() {
  const [filter, setFilter] = useState<Filter>('all');

  const routes = ROUTES.filter(r => filter === 'all' || r.airline === filter);
  const dests = new Set<string>();
  routes.forEach(r => { dests.add(r.from); dests.add(r.to); });

  const activeLabel = FILTERS.find(f => f.key === filter)!.label;

  return (
    <>
      {/* PAGE HEADER */}
      <header className="section--tight" style={{ paddingTop: 56, paddingBottom: 30 }}>
        <div className="wrap">
          <div className="crumb" style={{ marginBottom: 20 }}>
            <Link href="/">Home</Link>
            <Chevron />
            <span style={{ color: 'var(--ink)' }}>Routes</span>
          </div>
          <div style={{ maxWidth: 680 }}>
            <span className="eyebrow">The route network</span>
            <h1 className="h1" style={{ margin: '16px 0 14px' }}>Trace every flight path</h1>
            <p className="lead">Watch Zambia&apos;s network come alive. Filter by airline to see how Proflight Zambia and Zambia Airways connect the country and reach beyond the border.</p>
          </div>
        </div>
      </header>

      {/* MAP + ROUTE LIST */}
      <section className="wrap" style={{ paddingBottom: 90 }}>
        <div className="routes-page-grid">
          {/* MAP COLUMN */}
          <div>
            <div className="map-filters" style={{ marginBottom: 18 }}>
              {FILTERS.map(f => (
                <button
                  key={f.key}
                  className={`filter-pill${filter === f.key ? ` active ${f.cls}` : ''}`}
                  onClick={() => setFilter(f.key)}
                >
                  <span className="swatch" style={{ background: f.color }} />
                  {f.label}
                </button>
              ))}
            </div>

            <div className="map-card mapwrap">
              <div className="map-legend">
                <div className="legend-row"><span className="legend-swatch" style={{ background: '#2563eb' }} />Proflight Zambia</div>
                <div className="legend-row"><span className="legend-swatch" style={{ background: '#16a34a' }} />Zambia Airways</div>
              </div>
              <RouteMap filter={filter} />
            </div>

            <div style={{ display: 'flex', gap: 28, marginTop: 22, flexWrap: 'wrap', padding: '16px 20px', borderRadius: 'var(--r-md)', background: 'var(--surface-2)', border: '1px solid var(--line)' }}>
              <div>
                <CountUp value={routes.length} className="stat-value" style={{ fontSize: 28, display: 'block' }} />
                <div className="stat-label">routes shown</div>
              </div>
              <div style={{ width: 1, background: 'var(--line)' }} />
              <div>
                <CountUp value={dests.size} className="stat-value" style={{ fontSize: 28, display: 'block' }} />
                <div className="stat-label">destinations</div>
              </div>
              <div style={{ width: 1, background: 'var(--line)' }} />
              <div>
                <div className="stat-value" style={{ fontSize: 28 }}>LUN</div>
                <div className="stat-label">central hub</div>
              </div>
            </div>
          </div>

          {/* ROUTE LIST COLUMN */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--ink)' }}>Route details</h3>
              <span className="tag">{activeLabel}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {routes.map((r, i) => {
                const cf = CITIES[r.from];
                const ct = CITIES[r.to];
                const col = r.airline === 'zambia' ? '#16a34a' : '#2563eb';
                const isDaily = r.freq === 'Daily';
                const acKind = r.aircraft ? AIRCRAFT[r.aircraft]?.kind : undefined;
                return (
                  <div key={`${r.from}-${r.to}-${r.airline}-${i}`} className="card route-card card-hover">
                    <div className="route-card-main">
                      <div className="endpoints">
                        <div className="ep">
                          <div className="code">{r.from}</div>
                          <div className="city-name">{cf.city}</div>
                        </div>
                        <div className="path-ic">
                          <div className="ln" />
                          <span style={{ color: col, display: 'flex' }}><Plane /></span>
                          <div className="ln" />
                        </div>
                        <div className="ep">
                          <div className="code">{r.to}</div>
                          <div className="city-name">{ct.city}</div>
                        </div>
                      </div>
                      <div className="rmeta">
                        <div className="dur">{r.dur}</div>
                        <div style={{ width: 9, height: 9, borderRadius: '50%', background: col, marginLeft: 'auto', marginTop: 5 }} />
                      </div>
                    </div>
                    {/* Enriched metadata row */}
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', paddingTop: 10, borderTop: '1px solid var(--line)', marginTop: 10 }}>
                      {r.freq && (
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: 4,
                          padding: '3px 9px', borderRadius: 999, fontSize: 11, fontWeight: 600,
                          background: isDaily ? 'var(--green-50)' : 'var(--blue-50)',
                          color: isDaily ? 'var(--green-600)' : 'var(--blue-700)',
                        }}>
                          <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'currentColor', flexShrink: 0 }} />
                          {r.freq}
                        </span>
                      )}
                      {r.km && (
                        <span className="mono" style={{
                          display: 'inline-flex', alignItems: 'center',
                          padding: '3px 9px', borderRadius: 999, fontSize: 11, fontWeight: 500,
                          background: 'var(--surface-2)', color: 'var(--muted)',
                        }}>
                          {r.km.toLocaleString()} km
                        </span>
                      )}
                      {acKind && (
                        <span style={{
                          display: 'inline-flex', alignItems: 'center',
                          padding: '3px 9px', borderRadius: 999, fontSize: 11, fontWeight: 500,
                          background: 'var(--surface-2)', color: 'var(--ink-2)',
                        }}>
                          {acKind}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SCHEDULE OVERVIEW */}
      <section className="section--tight" style={{ paddingTop: 0, paddingBottom: 56 }}>
        <div className="wrap">
          <div className="card" style={{ padding: '28px 32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div className="mono" style={{ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--blue)', marginBottom: 6 }}>
                  Schedule overview
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800 }}>Route frequency at a glance</h3>
              </div>
              <div style={{ display: 'flex', gap: 20 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--green)', fontFamily: "'JetBrains Mono', monospace" }}>
                    {ROUTES.filter(r => r.freq === 'Daily').length}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>Daily routes</div>
                </div>
                <div style={{ width: 1, background: 'var(--line)' }} />
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--blue)', fontFamily: "'JetBrains Mono', monospace" }}>
                    {ROUTES.filter(r => r.freq !== 'Daily').length}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>Scheduled weekly</div>
                </div>
                <div style={{ width: 1, background: 'var(--line)' }} />
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}>
                    {Math.round(ROUTES.reduce((s, r) => s + (r.km || 0), 0) / 1000)}k
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>Total km covered</div>
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
              {ROUTES.map((r, i) => {
                const cf = CITIES[r.from];
                const ct = CITIES[r.to];
                const col = r.airline === 'zambia' ? '#16a34a' : '#2563eb';
                const isDaily = r.freq === 'Daily';
                return (
                  <div key={`sch-${i}`} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 14px', borderRadius: 12,
                    background: 'var(--surface)',
                    border: '1px solid var(--line)',
                  }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: col, flexShrink: 0 }} />
                    <span className="mono" style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)', letterSpacing: '.04em' }}>
                      {r.from} → {r.to}
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--muted)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {cf?.city}
                    </span>
                    {r.freq && (
                      <span style={{
                        fontSize: 10.5, fontWeight: 600, padding: '2px 8px', borderRadius: 999, flexShrink: 0,
                        background: isDaily ? 'var(--green-50)' : 'var(--blue-50)',
                        color: isDaily ? 'var(--green-600)' : 'var(--blue-700)',
                      }}>
                        {r.freq}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow green">Network design</span>
            <h2 className="h2" style={{ marginTop: 14 }}>A hub-and-spoke country</h2>
          </div>
          <div className="grid g-3">
            <Reveal>
              <div className="card" style={{ padding: 28 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: 'var(--blue-50)', color: 'var(--blue)', display: 'grid', placeItems: 'center', marginBottom: 16 }}>
                  <Route />
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 8 }}>Lusaka at the centre</h3>
                <p style={{ color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.6 }}>Almost every domestic route touches Kenneth Kaunda International, making Lusaka the beating heart of the network.</p>
                <div style={{ display: 'flex', gap: 16, marginTop: 18, paddingTop: 18, borderTop: '1px solid var(--line)' }}>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}>
                      {ROUTES.filter(r => r.from === 'LUN' || r.to === 'LUN').length}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>LUN routes</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}>2</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>Hub carriers</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={1}>
              <div className="card" style={{ padding: 28 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: 'var(--green-50)', color: 'var(--green-600)', display: 'grid', placeItems: 'center', marginBottom: 16 }}>
                  <Pin />
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 8 }}>Spokes to every region</h3>
                <p style={{ color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.6 }}>Copperbelt, tourism south, and the wild east each connect through short turboprop and jet hops.</p>
                <div style={{ display: 'flex', gap: 16, marginTop: 18, paddingTop: 18, borderTop: '1px solid var(--line)' }}>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}>
                      {Math.min(...ROUTES.filter(r => r.km).map(r => r.km!))}&nbsp;km
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>Shortest hop</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}>0h 45m</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>Quickest flight</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="card" style={{ padding: 28 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: 'var(--blue-50)', color: 'var(--blue)', display: 'grid', placeItems: 'center', marginBottom: 16 }}>
                  <Globe />
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 8 }}>Regional reach</h3>
                <p style={{ color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.6 }}>Cross-border services link Lusaka and Livingstone with Johannesburg and the wider region.</p>
                <div style={{ display: 'flex', gap: 16, marginTop: 18, paddingTop: 18, borderTop: '1px solid var(--line)' }}>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}>
                      {ROUTES.filter(r => r.to === 'JNB' || r.from === 'JNB').length}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>Intl routes</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}>1,100&nbsp;km</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>Furthest route</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
