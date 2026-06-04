import Link from 'next/link';
import { PlaneFill } from '@/components/ui/Icons';
import { AIRPORTS } from '@/data';

const NAV_LINKS = [
  { href: '/',         label: 'Home' },
  { href: '/airports', label: 'Airports' },
  { href: '/routes',   label: 'Routes' },
  { href: '/airlines', label: 'Airlines & Aircraft' },
  { href: '/careers',  label: 'Careers' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Link className="brand" href="/">
              <span className="brand-mark"><PlaneFill /></span>
              <span>
                Zambia Aviation Hub
                <small>Explore · Learn · Fly</small>
              </span>
            </Link>
            <p style={{ marginTop: 18, maxWidth: 340, color: '#9fb1d6', fontSize: 14.5, lineHeight: 1.6 }}>
              A conceptual platform to make Zambia&apos;s aviation network more visual, educational and inspiring — for students, travellers and enthusiasts.
            </p>
          </div>

          <div className="footer-col">
            <h5>Explore</h5>
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </div>

          <div className="footer-col">
            <h5>Airports</h5>
            {AIRPORTS.map(a => (
              <Link key={a.code} href={`/airports/${a.code}`}>{a.city}</Link>
            ))}
          </div>

          <div className="footer-col">
            <h5>Learn</h5>
            <Link href="/careers">Aviation careers</Link>
            <Link href="/careers#study">Where to study</Link>
            <Link href="/airlines">Fleet & aircraft</Link>
            <Link href="/routes">Route network</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Zambia Aviation Hub — a conceptual educational project.</p>
          <p className="footer-note">Illustrative data · not for operational use</p>
        </div>
      </div>
    </footer>
  );
}
