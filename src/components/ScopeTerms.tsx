import { Reveal } from './Reveal';

const scopeItems = [
  <><strong>Section:</strong> One content block, such as a hero or testimonials. Headers and footers do not count.</>,
  <><strong>Page:</strong> A separate website page with its own URL.</>,
  <><strong>App screen:</strong> One distinct interface. Pop-ups and extra states are not included in the five-screen limit.</>,
  <><strong>Every plan includes:</strong> Desktop and mobile layouts for the agreed scope, one revision round, an editable design file, and exported images or PDF. One revision round means one consolidated list of changes.</>,
  <><strong>Not included:</strong> Coding, publishing, domain or hosting setup, databases or functioning app features. Extra sections, pages, screens and revision rounds are quoted and agreed before work begins.</>,
  <><strong>Fees:</strong> The registration fee is separate, additional to the design price and non-refundable. Each card shows the total.</>,
];

function ScopeList() {
  return <ul>{scopeItems.map((item, index) => <li key={index}>{item}</li>)}</ul>;
}

export function ScopeTerms() {
  return (
    <Reveal>
      <div className="scope-terms" id="design-scope">
        <div className="scope-terms__desktop">
          <p className="eyebrow">The design brief</p>
          <h2 className="h3">Clear scope. Clear boundaries.</h2>
          <ScopeList />
        </div>
        <details className="scope-terms__mobile">
          <summary>What’s included &amp; excluded <span aria-hidden="true">+</span></summary>
          <ScopeList />
        </details>
      </div>
    </Reveal>
  );
}
