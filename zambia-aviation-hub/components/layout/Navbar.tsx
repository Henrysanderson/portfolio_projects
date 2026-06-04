'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PlaneFill, Arrow, Burger, Close } from '@/components/ui/Icons';

const NAV_LINKS = [
  { href: '/',         label: 'Home' },
  { href: '/airports', label: 'Airports' },
  { href: '/routes',   label: 'Routes' },
  { href: '/airlines', label: 'Airlines & Aircraft' },
  { href: '/careers',  label: 'Careers' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [mounted, setMounted]     = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <Link className="brand" href="/" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark"><PlaneFill /></span>
            <span>
              Zambia Aviation Hub
              <small>Explore · Learn · Fly</small>
            </span>
          </Link>

          <div className="nav-links">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`nav-link${pathname === href ? ' active' : ''}`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="nav-cta">
            <Link className="btn btn--primary" href="/routes">
              Explore the map <span className="btn-arrow"><Arrow /></span>
            </Link>
            {/* Burger — only visible below 860px via CSS; no conflicting inline display */}
            {mounted && (
              <button
                className="nav-burger"
                onClick={() => setMenuOpen(o => !o)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <Close /> : <Burger />}
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile slide-down menu */}
      <div
        className="mobile-menu"
        aria-hidden={!menuOpen}
        style={{
          display: menuOpen ? 'flex' : 'none',
          zIndex: 99,
        }}
      >
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={pathname === href ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </Link>
        ))}
        <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '8px 0' }} />
        <Link
          className="btn btn--primary btn--lg"
          href="/routes"
          style={{ justifyContent: 'center' }}
          onClick={() => setMenuOpen(false)}
        >
          Explore the map <span className="btn-arrow"><Arrow /></span>
        </Link>
      </div>
    </>
  );
}
