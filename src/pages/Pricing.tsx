import { Link } from 'react-router-dom';
import { site, whatsappLink } from '../config/site';
import { ScopeTerms } from '../components/ScopeTerms';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { Reveal } from '../components/Reveal';
import { PricingCarousel } from '../components/PricingCarousel';
import { Included } from '../components/Included';
import { Faq, type FaqEntry } from '../components/Faq';
import { ArrowUpRight, WhatsAppIcon } from '../components/Icons';
import { SplitWords } from '../components/SplitWords';

const faqs: FaqEntry[] = [
  { question: 'What do the prices include?', answer: <>Each plan includes desktop and mobile layouts for its stated scope, one revision round, an editable design file and exported images or PDF. The separate registration fee is non-refundable.</> },
  { question: 'Are coding and hosting included?', answer: <>No. These are design-only plans. Coding, publishing, domain or hosting setup, databases and functioning app features are not included.</> },
  { question: 'What if I need more pages or revisions?', answer: <>Extra sections, pages, screens or revision rounds are quoted separately and agreed before work begins.</> },
  { question: 'How do I choose a plan?', answer: <>Select a plan to open the contact form with it preselected. You can change your selection before submitting.</> },
];

export function Pricing() {
  usePageMeta(
    'Pricing — Five website and web app design plans',
    'Compare design-only plans for sections, landing pages, websites and web app interfaces, with clear registration fees and totals.',
    '/pricing'
  );
  useReveal();

  return (
    <>
      <section className="page-head">
        <div className="page-head__bg" aria-hidden="true" />
        <span className="page-head__room" aria-hidden="true">03</span>
        <span className="page-head__room-label mono-label" aria-hidden="true">Room 03 — pricing</span>
        <div className="shell">
          <div className="page-head__inner">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Pricing</span>
            </nav>
            <SplitWords
              as="h1"
              className="display display--sm"
              delay={120}
              segments={[{ text: 'Prices, in full' }, { text: 'view.', accent: true }]}
            />
            <p className="lead">
              The registration fee and the total to start, in plain sight.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="shell">
          <PricingCarousel />

          <div className="mobile-simplify-hide"><Included className="included--section" /></div>

          <ScopeTerms />
          <p className="body-copy" style={{ marginTop: 24 }}>Submitting an inquiry does not confirm an order. Details are agreed before work starts.</p>
        </div>
      </section>

      <section className="section section--paper section--tight mobile-simplify-hide">
        <div className="shell">
          <div className="section-head">
            <Reveal className="section-head__main">
              <p className="eyebrow">Comparing</p>
              <SplitWords
                as="h2"
                className="h2"
                onScroll
                style={{ marginTop: 14 }}
                segments={[{ text: 'Not sure which one' }, { text: 'fits?', ink: true }]}
              />
            </Reveal>
            <Reveal delay={1}>
              <p className="body-copy" style={{ maxWidth: '34ch' }}>
                Compare the number of sections, pages or app screens you need designed.
              </p>
            </Reveal>
          </div>

          <Reveal>
            <Faq items={faqs} paper idPrefix="pricing" />
          </Reveal>

          <Reveal delay={1}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 34 }}>
              <Link className="btn btn--ink" to="/contact">
                Ask a question
                <ArrowUpRight className="btn__arrow" />
              </Link>
              <a
                className="btn btn--outline-ink"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                WhatsApp {site.whatsapp.display}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
