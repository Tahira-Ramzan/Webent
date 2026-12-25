import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks, site, whatsappLink } from '../config/site';
import { ArrowUpRight, WhatsAppIcon } from './Icons';

/** Boxed desktop navigation with the full-screen mobile menu used by the live site. */
export function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location.pathname, location.search]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('menu-open');
    menuRef.current?.querySelector<HTMLElement>('.menu__link')?.focus({ preventScroll: true });
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (event.key !== 'Tab' || !menuRef.current) return;
      const elements = Array.from(menuRef.current.querySelectorAll<HTMLElement>('a, button')).filter((element) => element.offsetParent !== null);
      if (!elements.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    const handleResize = () => { if (window.innerWidth > 760) setOpen(false); };
    document.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
    };
  }, [open]);

  const closeMenu = () => { setOpen(false); buttonRef.current?.focus(); };

  return (
    <>
      <header className="clean-header">
        <div className="clean-header__inner">
          <Link className="clean-header__brand" to="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
            <img src={site.logo} alt={site.name} width={666} height={195} decoding="async" />
          </Link>
          <nav className="clean-header__desktop" aria-label="Main navigation">
            {navLinks.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'}>{link.label}</NavLink>)}
            <a className="clean-header__contact" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp <ArrowUpRight /></a>
          </nav>
          <button ref={buttonRef} type="button" className="clean-header__toggle" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(true)}>
            <span>Menu</span><span className="clean-header__toggle-icon" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>

      {open ? (
        <div className="menu live-menu" id="mobile-navigation" data-open="true" role="dialog" aria-modal="true" aria-label="Site menu" ref={menuRef}>
          <div className="live-menu__top">
            <Link to="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
              <img src={site.logo} alt={site.name} width={666} height={195} />
            </Link>
            <button type="button" className="live-menu__close" onClick={closeMenu} aria-label="Close menu">Close <span aria-hidden="true">×</span></button>
          </div>
          <div className="menu__inner">
            <nav className="menu__nav" aria-label="Menu">
              {navLinks.map((link, index) => (
                <NavLink key={link.to} className="menu__link" to={link.to} end={link.to === '/'} onClick={() => setOpen(false)} style={{ '--i': index } as CSSProperties}>
                  <span className="menu__index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="menu__word">{link.label}</span>
                  <ArrowUpRight className="menu__arrow" />
                </NavLink>
              ))}
            </nav>
            <div className="menu__foot">
              <a className="menu__cta" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Chat on WhatsApp</a>
              <div className="menu__meta"><a href={`mailto:${site.email}`}>{site.email}</a></div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
