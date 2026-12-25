import { Link } from 'react-router-dom';
import { effectivePrice, formatPrice, inquiryPath, isOfferLive, totalToStart, whatsappLink, type Service } from '../config/site';
import { Reveal } from './Reveal';
import { OfferBadge } from './Offer';
import { useTilt } from '../hooks/useMotion';
import { ArrowUpRight, WhatsAppIcon } from './Icons';

type Props = {
  service: Service;
  index?: number;
  paper?: boolean;
  description?: string;
  note?: string;
};

export function PricingCard({ service, index = 0, paper = false, description, note }: Props) {
  const tiltRef = useTilt<HTMLElement>(4);

  return (
    <Reveal
      as="article"
      className={`price-card tilt ${paper ? 'price-card--paper' : ''}`}
      delay={index}
      variant="scale"
      innerRef={tiltRef}
    >
      <div className="plan-card__topline">
        <div className="plan-card__number" aria-label={`Plan ${service.index}`}>
          <strong>{service.index}</strong>
          <span> / 05</span>
        </div>
        <span className="plan-card__tag"><i aria-hidden="true" /> Design service</span>
      </div>

      <OfferBadge className="price-card__offer" />

      <div className="plan-card__intro">
        <h3 className="price-card__name">{service.name}</h3>
        <p className="price-card__desc">{description ?? service.summary}</p>
      </div>

      <div className="plan-card__price">
        <span className="plan-card__label">Design price</span>
        {isOfferLive() ? <s className="plan-card__was">{formatPrice(service.wasPrice)}</s> : null}
        <strong className="plan-card__amount">{formatPrice(effectivePrice(service))}</strong>
      </div>

      <div className="plan-card__breakdown">
        <div className="plan-card__fee">
          <span>Registration fee<small>Non-refundable</small></span>
          <strong>+ {formatPrice(service.registrationFee)}</strong>
        </div>
        <div className="plan-card__total">
          <span>Total</span>
          <strong>{formatPrice(totalToStart(service))}</strong>
        </div>
      </div>

      {note ? <p className="price-card__note">{note}</p> : null}

      <div className="price-card__actions" data-fab-clear>
        <Link className={paper ? 'btn btn--ink' : 'btn btn--lime'} to={inquiryPath(service.id)}>
          Select this plan <ArrowUpRight className="btn__arrow" />
        </Link>
        <a className={paper ? 'btn btn--outline-ink' : 'btn btn--ghost'} href={whatsappLink(service.id)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> Discuss on WhatsApp
        </a>
      </div>
    </Reveal>
  );
}
