import { Link } from 'react-router-dom';
import { site, whatsappLink } from '../config/site';
import { ArrowUpRight, WhatsAppIcon } from './Icons';

/** A compact, useful footer: navigation and direct contact, without repeated plans. */
export function Footer() {
  return (
    <footer className="simple-footer" data-fab-clear>
      <div className="simple-footer__inner">
        <div className="simple-footer__top">
          <div className="simple-footer__intro">
            <Link className="simple-footer__logo" to="/" aria-label={`${site.name} home`}>
              <img src={site.logo} alt="Webent" width="666" height="195" loading="lazy" decoding="async" />
            </Link>
            <p>Website &amp; web app design.</p>
          </div>

          <nav className="simple-footer__nav" aria-label="Footer navigation">
            <span className="simple-footer__label">Explore</span>
            <Link to="/services">Services</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <div className="simple-footer__contact">
            <span className="simple-footer__label">Get in touch</span>
            <a href={`mailto:${site.email}`}>
              {site.email}<ArrowUpRight />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="simple-footer__bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Design with intention.</span>
        </div>
      </div>
    </footer>
  );
}
