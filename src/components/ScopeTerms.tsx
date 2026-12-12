import { Reveal } from './Reveal';

/** Shared scope boundary shown alongside plan prices and service details. */
export function ScopeTerms() {
  return (
    <Reveal>
      <div className="scope-terms">
        <p className="eyebrow">The design brief</p>
        <h2 className="h3">Clear scope. Clear boundaries.</h2>
        <ul>
          <li><strong>Section:</strong> one content block, such as a hero, services list or testimonials. The header and footer do not count as content sections.</li>
          <li><strong>Page:</strong> a separate website page with its own URL, such as Home or Contact.</li>
          <li><strong>App screen:</strong> one distinct interface, such as a dashboard or login. Pop-ups and extra states are not included in the five-screen limit.</li>
          <li><strong>Included in every plan:</strong> desktop and mobile layouts for the agreed scope, one revision round, an editable design file and exported images or PDF. A revision round means one consolidated list of changes to the agreed design.</li>
          <li><strong>Not included:</strong> coding, publishing, domain or hosting setup, databases and functioning app features. Extra sections, pages, screens or revision rounds are quoted separately and agreed before work begins.</li>
          <li><strong>Fees:</strong> the registration fee is additional to the design price and non-refundable; each card shows the total.</li>
        </ul>
      </div>
    </Reveal>
  );
}
