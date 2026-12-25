import { Link } from 'react-router-dom';
import { effectivePrice, formatPrice, inquiryPath, site, whatsappLink } from '../config/site';
import { ScopeTerms } from '../components/ScopeTerms';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { LayoutDemo } from '../components/LayoutDemo';
import { Included } from '../components/Included';
import { Reveal } from '../components/Reveal';
import { ArrowUpRight, ArrowRight, WhatsAppIcon } from '../components/Icons';
import { SplitWords } from '../components/SplitWords';

export function Services() {
  usePageMeta(
    'Services — website and web app design',
    'Compare five design and redesign services, from a single website section to web app interfaces.',
    '/services'
  );
  useReveal();

  return (
    <>
      <section className="page-head">
        <div className="page-head__bg" aria-hidden="true" />
        <span className="page-head__room" aria-hidden="true">02</span>
        <span className="page-head__room-label mono-label" aria-hidden="true">Room 02 — services</span>
        <div className="shell">
          <div className="page-head__inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Services</span>
            </nav>
            <SplitWords
              as="h1"
              className="display display--sm"
              delay={120}
              segments={[
                { text: 'Five design plans.' },
                { text: 'One decision.', accent: true },
              ]}
            />
            <p className="lead">Clear design limits for websites and web app interfaces. Prices and registration fees are listed with each plan.</p>
          </div>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="shell">
          <Reveal className="mobile-simplify-hide">
            <Included className="included--section" compact />
          </Reveal>

          <div className="mobile-simplify-hide"><ScopeTerms /></div>
          <p className="mobile-scope-link">All plans are design-only. <Link to="/pricing#design-scope">See what is included and excluded.</Link></p>

          {site.services.map((service, index) => (
            <div
              className={`service-block ${index % 2 === 1 ? 'service-block--flip' : ''}`}
              key={service.id}
              id={service.id}
            >
              <Reveal className="service-block__media mobile-simplify-hide" variant="scale">
                <LayoutDemo
                  variant={service.visual}
                  caption={{ em: service.name, text: 'Illustrative layout preview' }}
                />
              </Reveal>

              <Reveal className="service-block__body" delay={1}>
                <p className="chapter__index">
                  <b>{service.index}</b> — Service
                </p>
                <h2 className="h2">{service.name}</h2>
                <p className="body-copy" style={{ maxWidth: '44ch' }}>
                  {service.description}
                </p>

                <ul className="spec-list mobile-simplify-hide">
                  <li>Desktop and mobile layouts for the agreed scope.</li>
                  <li>One revision round and an editable design file.</li>
                  <li>Design only; no coding or publishing.</li>
                </ul>
                <p className="body-copy">Design price: {formatPrice(effectivePrice(service))} + {formatPrice(service.registrationFee)} non-refundable registration fee. Total: {formatPrice(effectivePrice(service) + service.registrationFee)}.</p>

                <div className="service-block__actions">
                  <Link className="btn btn--lime" to={inquiryPath(service.id)}>
                    Select {service.name}
                    <ArrowUpRight className="btn__arrow" />
                  </Link>
                  <a
                    className="btn btn--ghost"
                    href={whatsappLink(service.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon />
                    Ask on WhatsApp
                  </a>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--paper section--tight mobile-simplify-hide">
        <div className="shell">
          <Reveal>
            <div className="section-head" style={{ marginBottom: 0 }}>
              <div className="section-head__main">
                <p className="eyebrow">Still deciding</p>
                <SplitWords
                  as="h2"
                  className="h2"
                  onScroll
                  style={{ marginTop: 14 }}
                  segments={[{ text: 'Describe the situation, not the' }, { text: 'package.', ink: true }]}
                />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Link className="btn btn--ink" to="/contact">
                  Open the form
                  <ArrowRight className="btn__arrow" />
                </Link>
                <Link className="btn btn--outline-ink" to="/pricing">
                  Compare prices
                  <ArrowUpRight className="btn__arrow" />
                </Link>
              </div>
            </div>
            <p className="body-copy" style={{ marginTop: 20, maxWidth: '56ch' }}>
              Tell us what you need designed or redesigned, and how many sections, pages or screens are involved.
              Prices start at {site.services.length > 0 ? formatPrice(effectivePrice(site.services[0])) : ''}.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
