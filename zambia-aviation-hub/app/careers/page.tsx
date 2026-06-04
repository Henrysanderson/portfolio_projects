import Link from 'next/link';
import { CAREERS, SCHOOLS } from '@/data';
import CareerCard from '@/components/cards/CareerCard';
import CountUp from '@/components/ui/CountUp';
import Reveal from '@/components/ui/Reveal';
import { Icon, Chevron, Arrow, Pin, Book } from '@/components/ui/Icons';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aviation Careers — Zambia Aviation Hub',
};

export default function CareersPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <header className="section--tight" style={{ paddingTop: 56, paddingBottom: 30 }}>
        <div className="wrap">
          <div className="crumb" style={{ marginBottom: 20 }}>
            <Link href="/">Home</Link>
            <Chevron />
            <span style={{ color: 'var(--ink)' }}>Careers</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 30, flexWrap: 'wrap' }}>
            <div style={{ maxWidth: 660 }}>
              <span className="eyebrow">Aviation careers</span>
              <h1 className="h1" style={{ margin: '16px 0 14px' }}>Build your future in the skies</h1>
              <p className="lead">Aviation is more than pilots. From engineering to air traffic control to operations and data, Zambia&apos;s growing industry needs talent — and there are clear paths to get there.</p>
            </div>
            <div style={{ display: 'flex', gap: 30 }}>
              <div>
                <CountUp value={6} className="stat-value" style={{ fontSize: 34, display: 'block' }} />
                <div className="stat-label">Career paths</div>
              </div>
              <div>
                <CountUp value={2} className="stat-value" style={{ fontSize: 34, display: 'block' }} />
                <div className="stat-label">Training routes</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CAREER CARDS */}
      <section className="section" style={{ paddingTop: 36 }}>
        <div className="wrap">
          <div className="grid g-3">
            {CAREERS.map((c, i) => (
              <div key={c.slug} id={c.slug} style={{ scrollMarginTop: 90 }}>
                <CareerCard career={c} delay={(i % 3) as 0|1|2} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PATHWAYS */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow green">Pathways</span>
            <h2 className="h2" style={{ marginTop: 14 }}>From classroom to cockpit</h2>
            <p className="lead">Every role has a route. Here&apos;s how three popular paths typically unfold.</p>
          </div>
          <div className="grid g-3" style={{ alignItems: 'start' }}>
            {CAREERS.slice(0, 3).map((c, ci) => (
              <Reveal key={c.slug} delay={(ci % 3) as 0|1|2}>
                <div className="card" style={{ padding: 28 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
                    <div
                      style={{
                        width: 44, height: 44, borderRadius: 12, display: 'grid', placeItems: 'center',
                        background: c.tone === 'green' ? 'var(--green-50)' : 'var(--blue-50)',
                        color: c.tone === 'green' ? 'var(--green-600)' : 'var(--blue)',
                      }}
                    >
                      <Icon name={c.icon} />
                    </div>
                    <h3 style={{ fontSize: 18 }}>{c.title}</h3>
                  </div>
                  <div className="pathway">
                    {c.path.map((step, si) => (
                      <div key={si} className="pstep">
                        <div className="marker">
                          <div className="dot">{si + 1}</div>
                          <div className="line" />
                        </div>
                        <div className="content">
                          <h4>{step}</h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHERE TO STUDY */}
      <section className="section" id="study" style={{ scrollMarginTop: 90 }}>
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Where to study</span>
            <h2 className="h2" style={{ marginTop: 14 }}>Train in Zambia</h2>
            <p className="lead">Local institutions offer the licences and qualifications that open the door to an aviation career.</p>
          </div>
          <div className="grid g-2" style={{ gap: 28 }}>
            {SCHOOLS.map((s, i) => (
              <Reveal key={s.name} delay={(i % 2) as 0|1}>
                <div className="card card-hover" style={{ padding: 30 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(145deg,var(--blue),var(--sky))', color: '#fff', display: 'grid', placeItems: 'center', boxShadow: 'var(--sh-sm)' }}>
                      <Book />
                    </div>
                    <span className={`tag ${i === 0 ? 'blue' : 'green'}`}>{s.tag}</span>
                  </div>
                  <h3 style={{ fontSize: 20, marginBottom: 6 }}>{s.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'var(--muted)', fontSize: 14, fontWeight: 500, marginBottom: 18 }}>
                    <Pin />{s.city}
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--faint)', marginBottom: 12 }}>
                    Programmes
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {s.programs.map(p => <span key={p} className="tag">{p}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section--tight" style={{ paddingBottom: 90 }}>
        <div className="wrap">
          <Reveal className="cta-band">
            <div style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
              <span className="eyebrow" style={{ color: '#7eb6ff' }}>Take the first step</span>
              <h2 className="h2" style={{ margin: '16px 0 14px' }}>Your aviation journey starts here</h2>
              <p className="lead" style={{ marginBottom: 28 }}>
                Explore the airports, study the fleet, and trace the routes you could one day fly, fix or coordinate.
              </p>
              <div className="cta-row flex flex-wrap gap-4">
                <Link className="btn btn--lg" style={{ background: '#fff', color: 'var(--ink)' }} href="/airlines">
                  Meet the fleet <span className="btn-arrow"><Arrow /></span>
                </Link>
                <Link className="btn btn--lg" style={{ background: 'rgba(255,255,255,.12)', color: '#fff', border: '1px solid rgba(255,255,255,.25)' }} href="/routes">
                  Explore routes
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
