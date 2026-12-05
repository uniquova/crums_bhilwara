import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, SITE_INFO } from '../data/siteData';
import { BagIcon, BrandCupcakeIcon, BurgerIcon, CloseIcon } from './Icons';

export function Navbar({ scrolled, activeId }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (menuOpen) {
      closeBtnRef.current?.focus();
    } else {
      burgerRef.current?.focus({ preventScroll: true });
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
        <div className="wrap nav-in">
          <a className="brand" href="#home" aria-label="Berry N' Crumbs — home">
            <BrandCupcakeIcon />
            <span>
              <b>{SITE_INFO.brandName}</b>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={activeId === link.id ? 'active' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <a
              className="btn btn-primary btn-sm"
              href={SITE_INFO.orderWaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <BagIcon />
              Order Now
            </a>
            <button
              ref={burgerRef}
              type="button"
              className="burger"
              id="burger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <BurgerIcon />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
        id="mobileMenu"
        aria-hidden={!menuOpen}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="mclose"
          id="mclose"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          <CloseIcon />
        </button>

        <nav className="m-links" aria-label="Mobile">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              style={{ '--d': `${((idx + 1) * 0.05).toFixed(2)}s` }}
              onClick={() => setMenuOpen(false)}
            >
              <i>{link.num}</i>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="m-contact">
          <a
            className="btn btn-primary"
            href={SITE_INFO.orderWaUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Order Now
          </a>
          <a className="btn btn-outline" href={SITE_INFO.phoneHref}>
            Call Us
          </a>
        </div>
      </div>
    </>
  );
}
