import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="container nav__inner">
          <a href="#home" className="nav__brand" aria-label={siteConfig.brandName}>
            <img
              src="/images/the-202-logo.png"
              alt={siteConfig.brandName}
              className="nav__logo-img"
            />
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav__links">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="nav__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__right">
            <a
              href="#menu"
              className={`btn nav__cta ${scrolled ? 'btn--dark' : 'btn--brass'}`}
            >
              View Menu
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="nav__burger"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
            >
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`drawer-backdrop ${drawerOpen ? 'is-open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="mobile-drawer"
        className={`drawer ${drawerOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
      >
        <div className="drawer__top">
          <div className="nav__brand">
            <img
              src="/images/the-202-logo.png"
              alt={siteConfig.brandName}
              className="nav__logo-img nav__logo-img--light"
            />
          </div>
          <button
            type="button"
            className="drawer__close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation"
          >
            <X size={17} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <ul className="drawer__nav">
          {siteConfig.navLinks.map((link, idx) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="drawer__link"
                onClick={() => setDrawerOpen(false)}
              >
                <span>0{idx + 1}</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="drawer__foot">
          <a
            href="#menu"
            className="btn btn--brass"
            onClick={() => setDrawerOpen(false)}
          >
            Explore Menu
            <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </aside>
    </>
  );
}
