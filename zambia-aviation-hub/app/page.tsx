import Link from 'next/link';
import { AIRPORTS, AIRLINES, CAREERS, STATS, ROUTES, CITIES } from '@/data';
import AirportCard from '@/components/cards/AirportCard';
import AirlineCard from '@/components/cards/AirlineCard';
import CareerCard from '@/components/cards/CareerCard';
import StatCard from '@/components/cards/StatCard';
import Reveal from '@/components/ui/Reveal';
import RouteMap from '@/components/map/RouteMap';
import { Arrow, Route, Globe, Plane } from '@/components/ui/Icons';

export default function HomePage() {
  return (
    <>
      {/* ====== HERO ====== */}
      <header className="hero">
        <div className="hero-bg" />
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Discover · Learn · Fly</span>
            <h1 className="h-display" style={{ margin: '22px 0 24px', maxWidth: '12ch' }}>
              Explore Zambia&apos;s<br />Aviation Network
            </h1>
            <p className="lead" style={{ maxWidth: 520 }}>
              From the new terminals of Lusaka and Ndola to the safari skies of Mfuwe and the spray of Victoria Falls — discover the airports, airlines, aircraft and careers shaping Zambian aviation.
            </p>
            <div className="chips">
              <span className="tag blue tag--dot">4 international airports</span>
              <span className="tag green tag--dot">2 national carriers</span>
              <span className="tag sky tag--dot">Interactive route map</span>
            </div>
            <div className="cta-row">
              <Link className="btn btn--primary btn--lg" href="/routes">
                Explore the route map <span className="btn-arrow"><Arrow /></span>
              </Link>
              <Link className="btn btn--ghost btn--lg" href="/airports">Browse airports</Link>
            </div>
          </div>

          <div className="hero-aside">
            <div className="map-card mapwrap" style={{ aspectRatio: 'auto' }}>
              <div className="map-legend">
                <div className="legend-row"><span className="legend-swatch" style={{ background: '#2563eb' }} />Proflight Zambia</div>
                <div className="legend-row"><span className="legend-swatch" style={{ background: '#16a34a' }} />Zambia Airways</div>
              </div>
              <RouteMap filter="all" />
            </div>

            <div className="float-card fc1">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--blue-50)', color: 'var(--blue)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                  <Plane />
                </div>
                <div style={{ flex: 1 }}>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>LUN → MFU</div>
                  <div style={{ fontWeight: 700, color: 'var(--ink)', fontSize: 14 }}>Lusaka → Mfuwe</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="mono" style={{ fontWeight: 600, color: 'var(--ink)', fontSize: 14 }}>1h 05m</div>
                  <div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600 }}>On time</div>
                </div>
              </div>
            </div>

            <div className="float-card fc2">
              <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '.08em' }}>LIVE NETWORK</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, whiteSpace: 'nowrap' }}>
                <span className="stat-value" style={{ fontSize: 28 }}>10</span>
                <span style={{ color: 'var(--muted)', fontSize: 13 }}>active routes</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ====== STATS BAND ====== */}
      <section className="section--tight">
        <div className="wrap">
          <div className="grid g-4">
            {STATS.map((s, i) => (
              <StatCard key={s.k} stat={s} delay={(i % 4) as 0|1|2|3|4} />
            ))}
          </div>
        </div>
      </section>

      {/* ====== ROUTE TICKER ====== */}
      <section style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', background: 'var(--surface)', overflow: 'hidden' }}>
        <div className="wrap" style={{ padding: '0 28px' }}>
          <div style={{ display: 'flex', gap: 0, overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: 1 }}>
            {ROUTES.filter(r => r.freq === 'Daily').map((r, i) => {
              const cf = CITIES[r.from];
              const ct = CITIES[r.to];
              const col = r.airline === 'zambia' ? '#16a34a' : '#2563eb';
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '14px 22px',
                  borderRight: '1px solid var(--line)', flexShrink: 0, whiteSpace: 'nowrap',
                }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: col, flexShrink: 0 }} />
                  <span className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ink)', letterSpacing: '.06em' }}>
                    {r.from} → {r.to}
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>{cf?.city} to {ct?.city}</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#15803d', background: 'var(--green-50)', padding: '2px 8px', borderRadius: 999 }}>Daily</span>
                  <span className="mono" style={{ fontSize: 11.5, color: 'var(--faint)' }}>{r.dur}</span>
                </div>
              );
            })}
            <div style={{ display: 'flex', alignItems: 'center', padding: '14px 22px', flexShrink: 0 }}>
              <Link href="/routes" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--blue)', whiteSpace: 'nowrap' }}>
                View all routes →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====== ROUTE MAP SECTION ====== */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="mapsec-grid">
            <div>
              <span className="eyebrow">The network</span>
              <h2 className="h2" style={{ margin: '16px 0 16px' }}>One country,<br />connected by air</h2>
              <p className="lead">
                Zambia&apos;s domestic network fans out from the Lusaka hub to the Copperbelt, the tourism south and the wild east — with regional links reaching beyond the border.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, margin: '28px 0 30px' }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: '#fff', border: '1px solid var(--line)', display: 'grid', placeItems: 'center', color: 'var(--blue)', flexShrink: 0 }}>
                    <Route />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--ink)' }}>Hub-and-spoke design</div>
                    <div style={{ color: 'var(--muted)', fontSize: 14.5 }}>Lusaka KKIA anchors the domestic network.</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: '#fff', border: '1px solid var(--line)', display: 'grid', placeItems: 'center', color: 'var(--green-600)', flexShrink: 0 }}>
                    <Globe />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--ink)' }}>Regional reach</div>
                    <div style={{ color: 'var(--muted)', fontSize: 14.5 }}>Cross-border links to Johannesburg and beyond.</div>
                  </div>
                </div>
              </div>
              <Link className="btn btn--primary" href="/routes">
                Open the full map <span className="btn-arrow"><Arrow /></span>
              </Link>
            </div>

            <Reveal className="map-card mapwrap">
              <div className="map-legend">
                <div className="legend-row"><span className="legend-swatch" style={{ background: '#2563eb' }} />Proflight Zambia</div>
                <div className="legend-row"><span className="legend-swatch" style={{ background: '#16a34a' }} />Zambia Airways</div>
                <div className="legend-row"><span className="legend-swatch" style={{ background: '#0c1a3a', width: 8, height: 8, borderRadius: '50%' }} />Airport</div>
              </div>
              <RouteMap filter="all" allNodes />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ====== FEATURED AIRPORTS ====== */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Featured airports</span>
            <h2 className="h2">Gateways to Zambia</h2>
            <p className="lead">Four international airports, each opening a different door — the capital, the Copperbelt, the falls and the wild.</p>
          </div>
          <div className="grid g-4">
            {AIRPORTS.map((a, i) => (
              <AirportCard key={a.code} airport={a} delay={(i % 4) as 0|1|2|3|4} />
            ))}
          </div>
        </div>
      </section>

      {/* ====== FEATURED AIRLINES ====== */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow green">Flying the flag</span>
            <h2 className="h2">Zambia&apos;s airlines</h2>
            <p className="lead">Two national carriers connect the country and the region — one a long-established domestic specialist, the other the reborn flag carrier.</p>
          </div>
          <div className="grid g-2">
            {AIRLINES.map((al, i) => (
              <AirlineCard key={al.key} airline={al} delay={(i % 2) as 0|1} />
            ))}
          </div>
        </div>
      </section>

      {/* ====== CAREERS PREVIEW ====== */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Build a career</span>
            <h2 className="h2">Where will aviation take you?</h2>
            <p className="lead">From the flight deck to the control tower, Zambian aviation needs talent. Explore the paths and where to train.</p>
          </div>
          <div className="grid g-3">
            {CAREERS.map((c, i) => (
              <CareerCard key={c.slug} career={c} delay={(i % 3) as 0|1|2} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link className="btn btn--soft btn--lg" href="/careers">
              See all career paths <span className="btn-arrow"><Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ====== CTA BAND ====== */}
      <section className="section--tight">
        <div className="wrap">
          <Reveal className="cta-band">
            <div style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
              <span className="eyebrow" style={{ color: '#7eb6ff' }}>Start exploring</span>
              <h2 className="h2" style={{ margin: '16px 0 14px' }}>See Zambia&apos;s skies come alive</h2>
              <p className="lead" style={{ marginBottom: 28 }}>
                Trace every route, dive into each airport, meet the fleet and discover how to join the industry.
              </p>
              <div className="cta-row flex flex-wrap gap-4">
                <Link className="btn btn--lg" style={{ background: '#fff', color: 'var(--ink)' }} href="/routes">
                  Explore the map <span className="btn-arrow"><Arrow /></span>
                </Link>
                <Link className="btn btn--lg" style={{ background: 'rgba(255,255,255,.12)', color: '#fff', border: '1px solid rgba(255,255,255,.25)' }} href="/airports">
                  Browse airports
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
