import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { whatsappLink } from '../config/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { useParallaxLayers } from '../hooks/useMotion';
import { SplitWords } from '../components/SplitWords';
import { ChapterRail, type RailItem } from '../components/ChapterRail';
import { LayoutDemo } from '../components/LayoutDemo';
import { ArrowDivider } from '../components/ArrowDivider';
import { Marquee } from '../components/Marquee';
import { Reveal } from '../components/Reveal';
import { ServiceIndex } from '../components/ServiceIndex';
import { PricingCarousel } from '../components/PricingCarousel';
import { DraftElevation } from '../components/DraftElevation';
import { PinnedStatement } from '../components/PinnedStatement';
import { Included } from '../components/Included';
import { SwapLabel } from '../components/SwapLabel';
import { ArrowField } from '../components/ArrowField';
import { Film } from '../components/Film';
import { Faq, type FaqEntry } from '../components/Faq';
import { ArrowUpRight, ArrowRight, CheckIcon, WhatsAppIcon } from '../components/Icons';

const faqs: FaqEntry[] = [
  { question: 'What is included in every plan?', answer: <>Desktop and mobile layouts, one revision round, an editable design file and exported images or PDF are included for the agreed scope.</> },
  { question: 'How do the plans differ?', answer: <>Section Redesign covers one existing section. Landing Page covers one page with up to five content sections. One-Page Website covers one page with up to eight sections. Multi-Page covers up to five pages, each with up to six sections. Web App Interface covers up to five distinct app screens.</> },
  { question: 'Do the plans include coding or publishing?', answer: <>No. These are design-only plans. Coding, publishing, domain or hosting setup, databases and functioning app features are not included.</> },
  { question: 'How are fees calculated?', answer: <>Each plan shows its design price plus a separate, non-refundable registration fee, along with the total. Extra sections, pages, screens or revision rounds are quoted separately before work begins.</> },
  { question: 'Does an inquiry confirm an order?', answer: <>No. An inquiry starts a conversation. Scope and details are discussed and confirmed before work begins.</> },
];

const reasons = [
  { title: 'Define the scope', text: 'Choose a section, page, multi-page website or app interface, with clear limits for each plan.' },
  { title: 'Design for two layouts', text: 'Each plan includes desktop and mobile layouts for the agreed scope.' },
  { title: 'Review and revise', text: 'One revision round is included: send one consolidated list of changes to the agreed design.' },
  { title: 'Receive design files', text: 'Receive an editable design file and exported images or a PDF.' },
];

const chapters: RailItem[] = [
  { id: 'first-impressions', index: '01', label: 'First impressions' },
  { id: 'services', index: '02', label: 'Choose your design' },
  { id: 'possibilities', index: '03', label: 'Website possibilities' },
  { id: 'pricing', index: '04', label: 'Clear pricing' },
  { id: 'conversation', index: '05', label: 'Start a conversation' },
];

export function Home() {
  usePageMeta(
    'Webent — Website and web app design',
    'Website design and redesign, from individual sections to web app interfaces. Explore five clearly scoped design plans.',
    '/'
  );
  useReveal();
  useParallaxLayers();

  const heroRef = useRef<HTMLElement | null>(null);
  const [heroEntered, setHeroEntered] = useState(false);

  // The hero entrance replays whenever the top of the page comes back into
  // view — a visitor who landed once would otherwise never see it again.
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHeroEntered(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setHeroEntered(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ------------------------------------------------------ ROOM 00 · ARRIVAL */}
      <section className={`arrival ${heroEntered ? 'is-entered' : ''}`} ref={heroRef}>
        <Film mode="hero" className="arrival__film" />

        <div className="arrival__inner">
          <div className="arrival__main">
            <div className="arrival__type">
              <SplitWords
                as="h1"
                className="display arrival__title"
                delay={280}
                segments={[
                  { text: 'Your website' },
                  { text: 'is the first' },
                  { text: 'impression.', accent: true },
                ]}
              />
              <p className="arrival__lede">
                Website design, redesign and web app interfaces — with clear scope and prices.
              </p>
              <div className="arrival__actions">
                <Link className="btn btn--lime" to="/pricing">
                  <SwapLabel text="See the prices" />
                  <ArrowUpRight className="btn__arrow" />
                </Link>
                <Link className="btn btn--ghost" to="/contact">
                  <SwapLabel text="Start a conversation" />
                  <ArrowRight className="btn__arrow" />
                </Link>
              </div>
            </div>

          </div>

          <div className="arrival__foot">
            <span className="mono-label">Scroll — the page is a tour</span>
            <span className="arrival__cue" aria-hidden="true">
              <span />
            </span>
            <span className="mono-label">Design only · desktop + mobile</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- THE SHEET (PAPER) */}
      <section className="sheet mobile-simplify-hide" aria-label="A website drawn as an elevation">
        <div className="sheet__frame">
          <div className="sheet__head">
            <p className="mono-label">Fig. 01 — elevation</p>
            <p className="sheet__note">
              A design starts with structure, then takes shape through type, layout and detail.
            </p>
          </div>
          <DraftElevation />
          <div className="sheet__foot">
            <span className="mono-label">Drawn to scale</span>
            <span className="mono-label">webent / {new Date().getFullYear()}</span>
          </div>
        </div>
      </section>

      <ChapterRail items={chapters} />

      <div className="mobile-simplify-hide"><Marquee /></div>

      {/* ------------------------------------------------------- CH01 · DARK */}
      <section className="section mobile-simplify-hide" id="first-impressions">
        <div className="shell">
          <div className="chapter chapter--single">
            <Reveal className="chapter__aside">
              <p className="chapter__index">
                <b>01</b> — Room one · First impressions
              </p>
              <SplitWords
                as="h2"
                className="h2"
                onScroll
                segments={[{ text: 'Design with a' }, { text: 'clear purpose.', accent: true }]}
              />
              <p className="body-copy" style={{ maxWidth: '32ch' }}>
                We design the visual layout, typography and content hierarchy around your agreed brief.
              </p>
              <Link className="link-arrow" to="/services">
                Explore the services
                <ArrowUpRight />
              </Link>
            </Reveal>

            <div className="chapter__body">
              <Reveal delay={1}>
                <div className="statement">
                  <div className="statement__item">
                    <span className="statement__num">01</span>
                    <h3 className="statement__title">One clear idea</h3>
                    <p className="statement__text">One purpose per page.</p>
                  </div>
                  <div className="statement__item">
                    <span className="statement__num">02</span>
                    <h3 className="statement__title">Text that is read</h3>
                    <p className="statement__text">Sentences people actually finish.</p>
                  </div>
                  <div className="statement__item">
                    <span className="statement__num">03</span>
                    <h3 className="statement__title">A next step</h3>
                    <p className="statement__text">A button where the interest is.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ArrowDivider className="mobile-simplify-hide" label="Chapter 02" />

      {/* ------------------------------------------- CH02 · SERVICES (PAPER) */}
      <section className="section section--paper mobile-simplify-hide" id="services">
        <div className="shell">
          <div className="section-head">
            <Reveal className="section-head__main">
              <p className="chapter__index">
                <b>02</b> — Room two · Choose your design
              </p>
              <SplitWords
                as="h2"
                className="h2"
                onScroll
                style={{ marginTop: 14 }}
                segments={[{ text: 'Five ways to' }, { text: 'begin.', ink: true }]}
              />
            </Reveal>
            <Reveal delay={1}>
              <p className="body-copy" style={{ maxWidth: '30ch' }}>
                Choose the design scope that fits your project.
              </p>
            </Reveal>
          </div>

          <ServiceIndex />


        </div>
      </section>

      {/* ------------------------------------------------ CH03 · POSSIBILITIES */}
      <section className="section mobile-simplify-hide" id="possibilities">
        <div className="shell">
          <div className="section-head">
            <Reveal className="section-head__main">
              <p className="chapter__index">
                <b>03</b> — Website possibilities
              </p>
              <SplitWords
                as="h2"
                className="h2"
                onScroll
                style={{ marginTop: 14 }}
                segments={[{ text: 'What the page can' }, { text: 'hold.', accent: true }]}
              />
            </Reveal>
            <Reveal delay={1}>
              <p className="body-copy" style={{ maxWidth: '30ch' }}>
                Three example website layouts — design previews, not live websites.
              </p>
            </Reveal>
          </div>

          <div className="gallery">
            <Reveal variant="scale" className="gallery__row">
              <div className="gallery__figure" data-reveal="wipe">
                <LayoutDemo
                  variant="landing"
                  caption={{ em: 'One purpose, one action', text: 'Landing page design' }}
                />
              </div>
              <div>
                <h3 className="h3">Everything points one way</h3>
                <p className="body-copy">One message, one button, no side roads.</p>
              </div>
            </Reveal>

            <Reveal variant="scale" className="gallery__row gallery__row--flip">
              <div className="gallery__figure" data-reveal="wipe">
                <LayoutDemo
                  variant="one-page"
                  caption={{ em: 'A full story, one scroll', text: 'One-page website design' }}
                />
              </div>
              <div>
                <h3 className="h3">Several sections, no page changes</h3>
                <p className="body-copy">Services, pricing and contact, stacked in one scroll.</p>
              </div>
            </Reveal>

            <Reveal variant="scale" className="gallery__row">
              <div className="gallery__figure" data-reveal="wipe">
                <LayoutDemo
                  variant="multi-page"
                  caption={{ em: 'Room for every part', text: 'Multi-page website design' }}
                />
              </div>
              <div>
                <h3 className="h3">A place for each subject</h3>
                <p className="body-copy">Separate pages, one shared navigation.</p>
              </div>
            </Reveal>
          </div>


        </div>
      </section>

      {/* -------------------------------------------------------- ROOM · THE FILM */}
      <section className="film-room" aria-label="Film — the same page from ten angles">
        <Film mode="scroll" />
      </section>

      <ArrowDivider className="mobile-simplify-hide" label="How it works" flip />

      {/* ------------------------------------------- HOW IT WORKS (PAPER) */}
      <section className="section section--lime mobile-simplify-hide" id="how-it-works">
        <div className="shell">
          <div className="section-head">
            <Reveal className="section-head__main">
              <p className="eyebrow">How it works</p>
              <SplitWords
                as="h2"
                className="h2"
                onScroll
                style={{ marginTop: 14 }}
                segments={[{ text: 'Three steps, then a' }, { text: 'conversation.', ink: true }]}
              />
            </Reveal>
          </div>

          <div className="steps">
            {[
              {
                title: 'Select a service',
                text: 'Choose one of the five website or web app design plans.',
              },
              {
                title: 'Share your requirements',
                text: 'Send your details and describe the website or app design you need.',
              },
              {
                title: 'Discuss and confirm',
                text: 'Talk it through and confirm before anything starts.',
              },
            ].map((step, index) => (
              <Reveal as="article" className="step" delay={index} key={step.title}>
                <span className="step__num" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="mono-label">Step {index + 1}</span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__text">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PinnedStatement
        lines={['Designed with', 'intention.']}
        caption="Scroll — then read the price"
      />

      {/* -------------------------------------------- CH04 · PRICING (LIME EDGE) */}
      <section className="section" id="pricing">
        <div className="shell">
          <div className="section-head">
            <Reveal className="section-head__main">
              <p className="chapter__index">
                <b>04</b> — Room four · Clear pricing
              </p>
              <SplitWords
                as="h2"
                className="h2"
                onScroll
                style={{ marginTop: 14 }}
                segments={[{ text: 'The price is the' }, { text: 'price.', accent: true }]}
              />
            </Reveal>
          </div>

          <PricingCarousel />

          <div className="mobile-simplify-hide"><Included className="included--section" /></div>


        </div>
      </section>

      {/* ---------------------------------------------------- WHY (PAPER) */}
      <section className="section section--paper mobile-simplify-hide" id="why">
        <div className="shell">
          <div className="split">
            <Reveal className="split__content">
              <p className="eyebrow">Why a page at all</p>
              <SplitWords
                as="h2"
                className="h2"
                onScroll
                style={{ margin: '14px 0 22px' }}
                segments={[{ text: 'Somewhere to send' }, { text: 'people.', ink: true }]}
              />

              <div className="reason-list">
                {reasons.map((reason, index) => (
                  <Reveal className="reason" delay={index} key={reason.title}>
                    <span className="reason__bullet" aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <div>
                      <h3 className="reason__title">{reason.title}</h3>
                      <p className="reason__text">{reason.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>

            <Reveal className="split__media demo--paper" variant="scale" delay={1}>
              <LayoutDemo
                variant="multi-page"
                caption={{ em: 'Click the navigation', text: 'Multi-page layout' }}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- FAQ */}
      <section className="section mobile-simplify-hide" id="faq">
        <div className="shell">
          <div className="faq-room">
            <Reveal className="faq-room__aside">
              <p className="eyebrow">Questions</p>
              <SplitWords
                as="h2"
                className="h2"
                onScroll
                style={{ marginTop: 14 }}
                segments={[{ text: 'Before you' }, { text: 'choose.', accent: true }]}
              />
              <p className="faq-room__count mono-label">
                {String(faqs.length).padStart(2, '0')} answers
              </p>
              <a
                className="faq-room__link"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask something else
                <ArrowUpRight />
              </a>
            </Reveal>

            <Reveal className="faq-room__list" delay={1}>
              <Faq items={faqs} idPrefix="home" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------- CH05 · CONVERSATION */}
      <section className="section section--ink-2 mobile-simplify-hide" id="conversation">
        <div className="shell">
          <div className="chapter chapter--reverse">
            <div className="chapter__body">
              <Reveal variant="scale">
                <LayoutDemo
                  variant="one-page"
                  caption={{ em: 'The form on the contact page', text: 'Send a design inquiry' }}
                />
              </Reveal>
            </div>

            <Reveal className="chapter__aside">
              <p className="chapter__index">
                <b>05</b> — Start a conversation
              </p>
              <SplitWords
                as="h2"
                className="h2"
                onScroll
                segments={[{ text: 'Tell us what the page has to' }, { text: 'do.', accent: true }]}
              />
              <p className="body-copy" style={{ maxWidth: '32ch' }}>
                Describe the business, the design you need and the scope you have in mind.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Link className="btn btn--lime" to="/contact">
                  Open the form
                  <ArrowUpRight className="btn__arrow" />
                </Link>
                <a
                  className="btn btn--ghost"
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- FINAL CTA */}
      <section className="cta-band">
        <ArrowField className="cta-band__arrows" />
        <div className="shell" style={{ paddingBlock: 'clamp(56px, 8vw, 104px)', position: 'relative', zIndex: 1 }}>
          <div className="cta-band__inner">
            <Reveal>
              <p className="eyebrow eyebrow--plain" style={{ color: 'rgba(16,24,32,0.6)' }}>
                Ready when you are
              </p>
              <SplitWords
                as="h2"
                className="display display--sm"
                onScroll
                style={{ marginTop: 16 }}
                segments={[{ text: 'Start with the' }, { text: 'price.', accent: true }]}
              />
            </Reveal>
            <Reveal className="cta-band__actions" delay={1}>
              <Link className="btn btn--ink" to="/pricing">
                <SwapLabel text="View pricing" />
                <ArrowUpRight className="btn__arrow" />
              </Link>
              <Link className="btn btn--outline-ink" to="/contact">
                Contact
                <ArrowRight className="btn__arrow" />
              </Link>
              <a
                className="btn btn--outline-ink"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </Reveal>
            <p className="cta-band__note">Opens a message you can edit before sending.</p>
          </div>
        </div>
      </section>
    </>
  );
}
