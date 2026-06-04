import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AIRPORTS, CITIES, ROUTES, AIRCRAFT } from '@/data';
import { FACILITY_ICON_MAP } from '@/lib/utils';
import AirportCard from '@/components/cards/AirportCard';
import PlaceholderMedia from '@/components/ui/PlaceholderMedia';
import Reveal from '@/components/ui/Reveal';
import { Icon, Chevron, Arrow, Pin, Plane } from '@/components/ui/Icons';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ code: string }>;
}

export async function generateStaticParams() {
  return AIRPORTS.map(a => ({ code: a.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const a = AIRPORTS.find(x => x.code === code);
  return { title: a ? `${a.short} — Zambia Aviation Hub` : 'Airport — Zambia Aviation Hub' };
}

const AIRLINE_META: Record<string, { code: string; color: string; type: string; key?: string }> = {
  'Proflight Zambia':    { code: 'P0', color: '#2563eb', type: 'Domestic', key: 'proflight' },
  'Zambia Airways':      { code: 'Q3', color: '#16a34a', type: 'National', key: 'zambia'    },
  'Ethiopian Airlines':  { code: 'ET', color: '#1a1a2e', type: 'International' },
  'Emirates':            { code: 'EK', color: '#c8102e', type: 'International' },
  'Kenya Airways':       { code: 'KQ', color: '#006621', type: 'International' },
  'South African Airways': { code: 'SA', color: '#004f9f', type: 'International' },
  'Airlink':             { code: '4Z', color: '#e5001e', type: 'Regional' },
  'Charter operators':   { code: '—',  color: '#8a98b5', type: 'Charter' },
};

export default async function AirportDetailPage({ params }: Props) {
  const { code } = await params;
  const a = AIRPORTS.find(x => x.code === code);
  if (!a) notFound();

  const rawRoutes = ROUTES.filter(r => r.from === a.code || r.to === a.code).map(r => ({
    other: r.from === a.code ? r.to : r.from,
    dur: r.dur,
    airline: r.airline,
    freq: r.freq,
    km: r.km,
    aircraft: r.aircraft,
  }));
  const seen = new Set<string>();
  const routeList = rawRoutes.filter(r => {
    if (seen.has(r.other)) return false;
    seen.add(r.other);
    return true;
  });

  const otherAirports = AIRPORTS.filter(x => x.code !== a.code);

  const glanceRows: [string, string][] = [
    ['IATA / ICAO', `${a.code} / ${a.icao}`],
    ['Region',      a.region],
    ['Type',        a.type],
    ['Airlines',    `${a.airlines.length} carriers`],
    ['Routes',      `${routeList.length} destinations`],
  ];

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────── */}
      <section style={{ position: 'relative' }}>
        <PlaceholderMedia
          theme={a.hero}
          label={a.heroLabel}
          className="ap-hero-img"
          style={{ borderRadius: 0 }}
        />
        {/* Dark gradient overlay so white text is readable */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(12,26,58,.04) 0%, rgba(12,26,58,.62) 100%)',
          pointerEvents: 'none',
        }} />

        {/* Overlay content */}
        <div className="wrap" style={{
          position: 'absolute', left: '50%', transform: 'translateX(-50%)',
          bottom: 36, width: '100%',
        }}>
          {/* Breadcrumb */}
          <div className="crumb" style={{ marginBottom: 18, color: 'rgba(219,230,248,0.85)' }}>
            <Link href="/" style={{ color: 'inherit' }}>Home</Link>
            <Chevron />
            <Link href="/airports" style={{ color: 'inherit' }}>Airports</Link>
            <Chevron />
            <span style={{ color: '#fff' }}>{a.city}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
            <div>
              {/* Code badges + type */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                <span className="code-badge" style={{ fontSize: 13, letterSpacing: '.08em' }}>{a.code}</span>
                <span className="code-badge" style={{ background: 'rgba(255,255,255,.18)', backdropFilter: 'blur(4px)' }}>{a.icao}</span>
                <span className={`tag ${a.typeClass}`}>{a.type}</span>
              </div>
              <h1 className="h1" style={{ color: '#fff', maxWidth: '16ch', textShadow: '0 2px 12px rgba(12,26,58,.3)' }}>
                {a.name}
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#cdd9ec', marginTop: 14, fontWeight: 500, fontSize: 15 }}>
                <Pin />{a.city} · {a.region}
              </div>
            </div>

            {/* Route count pill */}
            <div style={{
              background: 'rgba(255,255,255,.12)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,.2)',
              borderRadius: 'var(--r-lg)', padding: '14px 22px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            }}>
              <span className="stat-value" style={{ fontSize: 26, color: '#fff' }}>{routeList.length}</span>
              <span style={{ fontSize: 12, color: '#b0c4e0', fontWeight: 500 }}>destinations</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── QUICK STATS BAR ────────────────────────────── */}
      <section className="wrap" style={{ marginTop: -44, position: 'relative', zIndex: 5 }}>
        <div className="card ap-stats-bar" style={{ padding: 0, boxShadow: 'var(--sh-lg)' }}>
          {a.stats.map((s) => (
            <div key={s.k} className="ap-stat">
              <div className="stat-value" style={{ fontSize: 28 }}>{s.v}</div>
              <div className="stat-label" style={{ marginTop: 4, fontSize: 13 }}>{s.k}</div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--faint)', marginTop: 3 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── OVERVIEW + AT A GLANCE ─────────────────────── */}
      <section className="section">
        <div className="wrap apdetail-overview-grid">
          <div>
            <span className="eyebrow">Overview</span>
            <h2 className="h2" style={{ margin: '16px 0 18px' }}>{a.tagline}</h2>
            <p className="lead">{a.overview}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 24 }}>
              {a.tags.map(t => <span key={t} className="tag blue">{t}</span>)}
            </div>
          </div>

          {/* At a glance card */}
          <div className="card" style={{ padding: 26 }}>
            <div className="mono" style={{ fontSize: 11, letterSpacing: '.12em', color: 'var(--blue)', textTransform: 'uppercase', marginBottom: 16 }}>
              At a glance
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {glanceRows.map(([k, v], i) => (
                <div
                  key={k}
                  style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: i < glanceRows.length - 1 ? '1px solid var(--line)' : undefined,
                  }}
                >
                  <span style={{ color: 'var(--muted)', fontSize: 13.5 }}>{k}</span>
                  <span style={{ fontWeight: 700, color: 'var(--ink)', fontSize: 14, textAlign: 'right', maxWidth: '55%' }}>{v}</span>
                </div>
              ))}
            </div>
            <Link
              href="/routes"
              className="btn btn--soft"
              style={{ width: '100%', justifyContent: 'center', marginTop: 20 }}
            >
              View route map <span className="btn-arrow"><Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FACILITIES ─────────────────────────────────── */}
      <section className="section section--soft" style={{ paddingTop: 72, paddingBottom: 72 }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Facilities</span>
            <h2 className="h2" style={{ marginTop: 14 }}>What&apos;s on the ground</h2>
          </div>
          <div className="grid g-3">
            {a.facilities.map(([name, desc], i) => (
              <Reveal key={name} delay={(i % 3) as 0|1|2}>
                <div className="facility">
                  <div className="ic">
                    <Icon name={FACILITY_ICON_MAP[name] || 'check'} />
                  </div>
                  <div>
                    <h4>{name}</h4>
                    <p>{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ROUTES + AIRLINES ──────────────────────────── */}
      <section className="section">
        <div className="wrap apdetail-routes-grid">
          {/* Routes column */}
          <div>
            <span className="eyebrow">Routes</span>
            <h2 className="h2" style={{ margin: '14px 0 22px' }}>Flying from {a.city}</h2>

            {routeList.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {routeList.map(r => {
                  const ct = CITIES[r.other];
                  const col = r.airline === 'zambia' ? '#16a34a' : '#2563eb';
                  const isDaily = r.freq === 'Daily';
                  const acKind = r.aircraft ? AIRCRAFT[r.aircraft]?.kind : undefined;
                  return (
                    <div key={r.other} className="card route-card card-hover">
                      <div className="route-card-main">
                        <div className="endpoints">
                          <div className="ep">
                            <div className="code">{a.code}</div>
                            <div className="city-name">{a.city}</div>
                          </div>
                          <div className="path-ic">
                            <div className="ln" />
                            <span style={{ color: col, display: 'flex' }}><Plane /></span>
                            <div className="ln" />
                          </div>
                          <div className="ep">
                            <div className="code">{r.other}</div>
                            <div className="city-name">{ct?.city}</div>
                          </div>
                        </div>
                        <div className="rmeta">
                          <div className="dur">{r.dur}</div>
                          <span
                            className={`tag ${r.airline === 'zambia' ? 'green' : 'blue'}`}
                            style={{ marginTop: 6, fontSize: 11 }}
                          >
                            {r.airline === 'zambia' ? 'Zambia Airways' : 'Proflight'}
                          </span>
                        </div>
                      </div>
                      {/* Enriched metadata row */}
                      {(r.freq || r.km || acKind) && (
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
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{
                padding: '28px 24px', borderRadius: 'var(--r-lg)',
                background: 'var(--surface-2)', border: '1px solid var(--line)',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>✈</div>
                <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.6 }}>
                  Charter and seasonal services connect this airport to the wider network.
                </p>
              </div>
            )}
          </div>

          {/* Airlines column */}
          <div>
            <span className="eyebrow green">Airlines</span>
            <h2 className="h2" style={{ margin: '14px 0 22px' }}>Who operates here</h2>
            <div className="card" style={{ padding: '6px 22px' }}>
              {a.airlines.map((al, i) => {
                const meta = AIRLINE_META[al] || { code: '—', color: 'var(--blue)', type: 'Airline' };
                const routeCount = meta.key
                  ? routeList.filter(r => r.airline === meta.key).length
                  : 0;
                return (
                  <div
                    key={al}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 14, padding: '15px 0',
                      borderBottom: i < a.airlines.length - 1 ? '1px solid var(--line)' : undefined,
                    }}
                  >
                    {/* Code badge */}
                    <div style={{
                      width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                      background: meta.color + '15',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <span style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 12, fontWeight: 700, color: meta.color,
                        letterSpacing: '.04em',
                      }}>
                        {meta.code}
                      </span>
                    </div>

                    {/* Name + type */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, color: 'var(--ink)', fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {al}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--faint)', marginTop: 2, fontFamily: "'JetBrains Mono', monospace", letterSpacing: '.04em' }}>
                        {meta.type}
                      </div>
                    </div>

                    {/* Route count or type badge */}
                    {routeCount > 0 ? (
                      <span style={{
                        fontSize: 11.5, fontWeight: 700, flexShrink: 0,
                        color: meta.color,
                        background: meta.color + '12',
                        padding: '4px 10px', borderRadius: 999,
                      }}>
                        {routeCount} route{routeCount !== 1 ? 's' : ''}
                      </span>
                    ) : (
                      <span className="tag" style={{ fontSize: 11, flexShrink: 0 }}>
                        Intl
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── DID YOU KNOW ───────────────────────────────── */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Did you know?</span>
            <h2 className="h2" style={{ marginTop: 14 }}>Stories behind the airport</h2>
          </div>
          <div className="grid g-2">
            {a.facts.map((f, i) => (
              <Reveal key={i} delay={(i % 2) as 0|1}>
                <div className={`fact${i % 2 ? ' green' : ''}`}>
                  <span className="q">&ldquo;</span>
                  <div className="label">Fact {String(i + 1).padStart(2, '0')}</div>
                  <p>{f}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OTHER AIRPORTS ─────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Keep exploring</span>
            <h2 className="h2" style={{ marginTop: 14 }}>Other gateways</h2>
          </div>
          <div className="grid g-3">
            {otherAirports.map((x, i) => (
              <AirportCard key={x.code} airport={x} delay={(i % 3) as 0|1|2} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
