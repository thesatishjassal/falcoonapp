import { CHECKED, VAT_NOTE, SERVICES, PAYMENT_FEES, gbp } from "../components/falcoon-pricing";
import "./pricing-v2.css";
import "./pricing-extra.css";
import { PhotoStory, ProductPhoto } from "./PricingPhotos";
import { dmSans, fraunces } from "./fonts";

const CALENDLY = "https://calendly.com/thesatishjassal/free-strategy-call-uk";

// The one Falcoon plan. Change the price, term or features here only.
const PLAN = {
  name: "Falcoon plan",
  monthly: 99,
  minMonths: 3,
  // Paste your £99/month subscription payment link here.
  // While this is empty, every main button books a free call instead.
  paymentLink: "",
  features: [
    "Booking page, built for you",
    "Payments into your own account",
    "Automatic booking reminders",
    "Lead follow-up",
    "Your own dashboard",
    "Domain and hosting",
    "Small edits",
    "Monthly report of leads, bookings and money taken",
  ],
};
const PRICE = gbp(PLAN.monthly);
const MIN_TOTAL = gbp(PLAN.monthly * PLAN.minMonths);
const BUY = PLAN.paymentLink
  ? { href: PLAN.paymentLink, label: `Start for ${PRICE}/month` }
  : { href: CALENDLY, label: "Book a free call to start" };

const DESCRIPTION = `Done-for-you funnels for UK counsellors, fitness coaches and programme creators. One plan at ${PRICE} a month, no setup fee, ${PLAN.minMonths}-month minimum.`;

export const metadata = {
  title: `Pricing: ${PRICE} a month | Falcoon`,
  description: DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: `Falcoon Pricing: ${PRICE} a Month, No Setup Fee`,
    description: DESCRIPTION,
    url: "/pricing",
    locale: "en_GB",
    type: "website",
    siteName: "Falcoon",
  },
};

const FAQS = [
  {
    q: `Is there anything to pay on top of ${PRICE} a month?`,
    a: "There are no setup or service fees from Falcoon. Your payment provider takes its own fee on each payment you receive, and if you run ads, you pay for the ad spend.",
  },
  {
    q: "Which product do I need?",
    a: "Counsellors and coaches selling sessions need Sell Consultations. Choose Sell Fitness Products for plans, ebooks or supplements, and Sell Fitness Programmes if you sell coaching through discovery calls.",
  },
  {
    q: `What does the ${PRICE} plan include?`,
    a: "Your booking page, payments into your own account, reminders, lead follow-up, a dashboard, domain, hosting, small edits and a monthly report of leads, bookings and money taken.",
  },
  {
    q: "How long is the minimum term?",
    a: `${PLAN.minMonths} months, so the minimum total is ${MIN_TOTAL}. After that it runs month to month.`,
  },
  {
    q: "How quickly will I be live?",
    a: "Within 48 hours of you sending us your completed setup form.",
  },
  { q: "Do prices include VAT?", a: VAT_NOTE },
  {
    q: "Do I need my own Stripe, PayPal or GoCardless account?",
    a: "Yes. Payments go straight to your own account, never through Falcoon. We send you the link to set it up, and it takes about 10 minutes on your phone.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Done-for-you funnels for UK counsellors and fitness coaches",
      provider: { "@type": "ProfessionalService", name: "Falcoon" },
      areaServed: { "@type": "Country", name: "United Kingdom" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Falcoon plan (GBP)",
        itemListElement: [
          {
            "@type": "Offer",
            name: PLAN.name,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: String(PLAN.monthly),
              priceCurrency: "GBP",
              unitText: "MONTH",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const Tick = () => (
  <svg className="pv-tick" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const Phone = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
  </svg>
);

export default function PricingPage() {
  return (
    // The "pv" class is required: every style and colour in pricing-v2.css hangs off it.
    <div className={`pv ${dmSans.variable} ${fraunces.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO + AT A GLANCE */}
      <section className="pv-hero" aria-labelledby="pv-hero-h">
        <div className="pv-c">
          <p className="pv-label">Pricing</p>
          <h1 id="pv-hero-h">
            Know your cost <em>before you ask.</em>
          </h1>
          <p className="pv-lead">
            One plan at {PRICE} a month, with no setup or service fees. {VAT_NOTE}
          </p>
          <ol className="pv-glance">
            <li>
              <span className="pv-pnum" aria-hidden="true">1</span>
              <div>
                <h2>Monthly</h2>
                <p className="pv-big">{PRICE}</p>
                <p>One plan. The same price for every product.</p>
              </div>
            </li>
            <li>
              <span className="pv-pnum" aria-hidden="true">2</span>
              <div>
                <h2>Setup</h2>
                <p className="pv-big">{gbp(0)}</p>
                <p>No setup or service fees.</p>
              </div>
            </li>
            <li>
              <span className="pv-pnum" aria-hidden="true">3</span>
              <div>
                <h2>Minimum term</h2>
                <p className="pv-big">{PLAN.minMonths} months</p>
                <p>{MIN_TOTAL} minimum total, then month to month.</p>
              </div>
            </li>
          </ol>
          <div className="pv-hero-ctas">
            <a className="pv-btn pv-btn-gold" href="#packages">Choose your product <span aria-hidden="true">→</span></a>
            <a className="pv-btn pv-btn-ghost" href={CALENDLY} target="_blank" rel="noopener noreferrer"><Phone /> Book a free call</a>
          </div>
        </div>
      </section>

      {/* PRODUCTS AND PRICES (old #quote links land here too) */}
      <section className="pv-sec pv-ivory" id="packages" aria-labelledby="pv-pk-h">
        <span id="quote" aria-hidden="true" />
        <div className="pv-c">
          <div className="pv-head pv-center">
            <p className="pv-label">Products</p>
            <h2 id="pv-pk-h">Pick your product. <em>One simple price.</em></h2>
            <p className="pv-lead">Every product is {PRICE} a month with everything included. Open one to see how it works.</p>
          </div>
          <p className="pv-swipe" aria-hidden="true">Swipe to compare <span>→</span></p>
          <div className="pv-services pv-rail" tabIndex={0} role="group" aria-label="Products, scroll sideways on small screens">
            {SERVICES.map((s) => (
              <article className="pv-service" key={s.id} aria-labelledby={`pv-s-${s.id}`}>
                <ProductPhoto id={s.id} />
                <p className="pv-for">{s.for}</p>
                <h3 id={`pv-s-${s.id}`}>{s.name}</h3>
                <div className="pv-build">
                  <p className="pv-build-top">
                    <b>{PLAN.name}</b>
                    <span>{PRICE} <small>/month</small></span>
                  </p>
                </div>
                <div className="pvx-actions">
                  <a className="pv-btn pv-btn-gold pvx-buy" href={BUY.href} target="_blank" rel="noopener noreferrer">
                    {BUY.label} <span aria-hidden="true">→</span>
                  </a>
                  <a className="pv-link" href={s.href}>View product <span aria-hidden="true">→</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THE PLAN (old #care links land here too) */}
      <section className="pv-sec" id="care" aria-labelledby="pv-care-h">
        <div className="pv-c">
          <div className="pv-head pv-center">
            <p className="pv-label">What&apos;s included</p>
            <h2 id="pv-care-h">One plan. <em>Zero tech.</em></h2>
            <p className="pv-lead">No setup fee. {PLAN.minMonths}-month minimum ({MIN_TOTAL} total), then month to month.</p>
          </div>
          <div className="pv-cares" style={{ display: "grid", gridTemplateColumns: "minmax(0, 520px)", justifyContent: "center" }}>
            <article className="pv-care pv-care-pop" aria-labelledby="pv-plan-h">
              <h3 id="pv-plan-h">{PLAN.name}</h3>
              <p className="pv-care-price">{PRICE}<small>/month</small></p>
              <ul>{PLAN.features.map((f) => <li key={f}><Tick />{f}</li>)}</ul>
            </article>
          </div>

          <PhotoStory
            gap
            photo="care"
            title="Never think about the tech."
            text="We build your funnel and look after it every month."
            points={["Domain and hosting in one bill", "Small edits included", "A clear report every month"]}
          />

          {/* Third-party costs: folded away, one tap to open */}
          <details className="pvx-costs" id="uk-costs">
            <summary className="pvx-costs-q">
              <span>
                <b>Are there any other costs?</b>
                <small>Payment fees, and ad spend if you run ads. UK rates, checked {CHECKED}.</small>
              </span>
            </summary>
            <div className="pvx-costs-body">
              <div>
                <h3>Payment fees</h3>
                <dl className="pvx-ledger">
                  {PAYMENT_FEES.map((p) => (
                    <div key={p.id}>
                      <dt>{p.name}<small>{p.detail}</small></dt>
                      <dd>{p.rate}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3>Ads</h3>
                <p>Optional. Ad spend is not included in the plan.</p>
              </div>
            </div>
            <p className="pvx-costs-note">These companies bill you directly, never through Falcoon. Rates change, so confirm them with each provider before you set your own prices.</p>
          </details>
        </div>
      </section>

      {/* FAQ */}
      <section className="pv-sec pv-ivory" id="faq" aria-labelledby="pv-faq-h">
        <div className="pv-c pv-narrow">
          <h2 id="pv-faq-h" className="pv-center">Pricing <em>questions.</em></h2>
          <div className="pv-faq">
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pvx-final" aria-labelledby="pvx-final-h">
        <div className="pv-c pvx-final-in">
          <h2 id="pvx-final-h">Ready when <em>you are.</em></h2>
          <p>One plan, {PRICE} a month. Pick your product, or book a free call and we&apos;ll help you choose.</p>
          <div className="pvx-final-ctas">
            <a className="pv-btn pv-btn-gold" href="#packages">Choose your product <span aria-hidden="true">→</span></a>
            <a className="pvx-call" href={CALENDLY} target="_blank" rel="noopener noreferrer"><Phone /> Book a free call</a>
          </div>
        </div>
      </section>

      {/* Mobile sticky bar */}
      <nav className="pv-mbar" aria-label="Quick actions">
        <a href={CALENDLY} className="pv-mbar-price" target="_blank" rel="noopener noreferrer"><b>{PRICE}/month</b><span>Book a free call</span></a>
        <a className="pv-btn pv-btn-gold" href="#packages">Choose product <span aria-hidden="true">→</span></a>
      </nav>
    </div>
  );
}