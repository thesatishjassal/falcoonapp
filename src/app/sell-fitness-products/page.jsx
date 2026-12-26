import "../sell-fitness-products.css";
import "./sfp-visuals.css";
import "./sales.css";
import ProductHero from "./ProductHero";
import { PhotoStory, PhotoCards } from "./SfpPhotos";
import SvMotion from "./SvMotion";
import { BUY, checkoutHref } from "../checkout/plans";
import { BeforeAfter, BuyerScreens } from "./SfpVisuals";
import { dmSans, fraunces } from "./fonts";
import { BOOKING_URL } from "../lib/contact-links";
import { absoluteUrl } from "../lib/site";

export const metadata = {
  title: "Sell Digital Fitness Products Online",
  description:
    "Sell training plans, ebooks and recipe books 24/7. Falcoon builds your sales page, checkout and instant delivery for UK fitness coaches. From £99 a month.",
  alternates: { canonical: "/sell-fitness-products" },
  openGraph: {
    title: "Sell Digital Fitness Products Online",
    description:
      "Sell training plans, ebooks and recipe books 24/7. Falcoon builds your sales page, checkout and instant delivery for UK fitness coaches. From £99 a month.",
    url: absoluteUrl("/sell-fitness-products"),
    type: "website",
    locale: "en_GB",
    siteName: "Falcoon",
    images: ["/assets/images/falcoon_hero-image-v2.png"],
  },
};

/* ------------------------------------------------------------------ */
/* THE TWO ACTIONS                                                     */
/* Book a call: your free strategy call.                               */
/* Buy now: hero buttons scroll to pricing. Each plan's button opens   */
/* /checkout with this product and that plan already chosen.           */
/* Checkout prices are set in app/api/plans.js.                   */
/* ------------------------------------------------------------------ */
const PRODUCT_ID = "products";

/* ------------------------------------------------------------------ */
/* Icons: one inline set, no dependency. Decorative (aria-hidden).     */
/* ------------------------------------------------------------------ */
const ICONS = {
  card: (<><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M2.5 10h19M6.5 15h4" /></>),
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  store: <path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M10 20v-6h4v6" />,
  layers: <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" />,
  download: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  bell: (<><path d="M6 16v-5a6 6 0 0112 0v5l1.5 2h-15z" /><path d="M10 21h4" /></>),
  layout: (<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>),
  truck: (<><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></>),
  refresh: (<><path d="M20 11a8 8 0 10-2.3 5.7" /><path d="M20 4v7h-7" /></>),
  chart: <path d="M4 20V11M10 20V5M16 20v-6M3 20h18" />,
  box: <path d="M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10" />,
  zap: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  lock: (<><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>),
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />,
  key: (<><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M17 6l3 3" /></>),
  moon: <path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z" />,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  leaf: (<><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" /><path d="M5 19l8-8" /></>),
  dumbbell: <path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12" />,
  phone: (<><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></>),
  form: (<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>),
  rocket: (<><path d="M5 15c-1 1.5-1 4-1 5 1 0 3.5 0 5-1" /><path d="M9 15l-2-2c2-6 6-10 13-10 0 7-4 11-10 13z" /><circle cx="14.5" cy="9.5" r="1.5" /></>),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  basket: <path d="M3 8h18l-2 11H5zM8 8l4-5 4 5" />,
};

function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}

/* The two buttons, used in the hero and the final section. */
function CtaPair({ dark = false, center = false }) {
  return (
    <div className={`sp-cta${dark ? " sp-cta--dark" : ""}${center ? " sp-cta--center" : ""}`}>
      <a className="sp-btn sp-btn--buy" href="#pricing">
        <Icon name="card" size={18} /> {BUY.label} <span className="sp-btn__arrow" aria-hidden="true">→</span>
      </a>
      <a className="sp-btn sp-btn--call" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
        <Icon name="phone" size={18} /> Book a free call
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Content: edit copy and prices here, not in the markup.              */
/* ------------------------------------------------------------------ */

const TRUST = [
  ["card", "Paid into your own Stripe"],
  ["download", "Instant digital delivery"],
  ["key", "No tech skills needed"],
];

const AT_A_GLANCE = [
  ["moon", "Checkout 24/7", "Buyers pay the moment they're ready"],
  ["download", "Instant delivery", "Downloads arrive in seconds"],
  ["layers", "Bigger baskets", "One-tap add-ons at checkout"],
  ["shield", "You own it all", "Stripe, domain and email in your name"],
];

/* THE VALUE: what changes for the coach, and how it helps */
const VALUE = [
  ["moon", "Sales while you sleep", "Followers buy at 11pm, straight after your reel, not when you're back online. Checkout never closes, so no sale waits for your reply.", "Open 24/7"],
  ["chat", "No more selling in DMs", "Stop sending prices, bank details and PDFs one message at a time. Your link explains, takes payment and delivers.", "Checkout, not chat"],
  ["layers", "Bigger baskets", "Offer the recipe book with the plan, or bundle two plans together. One-tap add-ons at checkout raise the value of every order.", "Bumps and bundles"],
  ["download", "Delivered in seconds", "Plans and ebooks arrive by secure download as soon as payment clears. No manual emails, no “did you get it?”", "Instant delivery"],
  ["chart", "Know what sells", "Every order lands in one sheet, with a weekly report, so you can see which plan or ebook people buy and what to make next.", "Orders and reports"],
  ["star", "Look like a real brand", "Your own domain, a clean sales page and a smooth checkout make buying from you feel as safe as buying from a big shop.", "Your name, your brand"],
];

const CHORES = [
  ["Replying to “How much is the plan?”", "Your sales page shows the price and what's inside"],
  ["Sending bank details and checking transfers", "Card, PayPal, Apple Pay or Google Pay at checkout"],
  ["Emailing PDFs to each buyer", "A secure download arrives the moment they pay"],
  ["Tracking sales in your notes app", "Every order in one sheet, plus a weekly report"],
];

/* first value = the photo name in SfpPhotos.jsx */
const WHO = [
  ["trainer", "Online PTs and coaches", "Sell training plans and programmes to followers without a call or a DM for every sale."],
  ["nutrition", "Nutrition coaches", "Turn meal plans and recipe books into products people can buy and download any time."],
  ["range", "Coaches with several products", "Sell plans, ebooks and recipe books from one page, with bundles that raise the value of each order."],
];

const PROCESS = [
  ["card", ...BUY.step],
  ["form", "Fill in one short form", "About 20 minutes of your time: one form and verifying payments on your phone. No meetings, no passwords to hand over."],
  ["rocket", "Approve and go live", "You review the full page and checkout before launch. Then buyers can check out 24/7."],
];

const INCLUDED = [
  ["layout", "Sales page", "Copy and design that make buying obvious."],
  ["card", "Fast checkout", "Card, PayPal, Apple Pay and Google Pay."],
  ["download", "Instant delivery", "A secure download the moment they pay."],
  ["layers", "Bumps and bundles", "One-tap add-ons that grow every basket."],
  ["key", "Domain and email", "Like hello@yourbrand.co.uk, in your name."],
  ["shield", "Hosting and fixes", "We keep your page running and fix problems."],
  ["form", "Page edits", "30 minutes of changes every month."],
  ["chart", "Orders and reports", "Every order in one sheet, plus a weekly report."],
];

const TOOLS = ["Stripe", "PayPal", "Apple Pay", "Google Pay", "Make.com", "Google Drive", "Mailchimp", "WhatsApp"];

const SAFEGUARDS = [
  ["lock", "Your money, your account", "Payments go straight to your Stripe. We never hold your money."],
  ["download", "Download consent", "Checkout asks buyers to agree to instant access, as UK rules expect for digital products."],
  ["star", "Real reviews only", "We only show reviews from genuine customers. Never invented ones."],
  ["shield", "Your claims stay yours", "We build the page. Product and health claims remain your responsibility."],
];

/* Founding offer: the struck-through price is what you will
   really charge after the first 5 customers. When they are sold, set
   active to false and raise the prices in PLANS (price and bill), FAQ and
   app/api/plans.js. */
const FOUNDING = {
  active: true,
  text: "Introductory offer for our first 5 customers. After that, new customers pay the higher price shown. You keep your £99 page care price for 12 months.",
};

/* was = price after the offer, shown struck through during the founding offer.
   price + unit = the big price. monthly = the line under it.
   bill = the breakdown: what is paid once and what is paid monthly.
   cta: "buy" = Buy now (opens /checkout), "call" = Book a free call. */
const PLANS = [
  {
    id: "solo", name: "Solo", tagline: "Your product page, built and looked after.", was: "£149", price: "£99", unit: "a month", monthly: "Nothing to pay upfront", badge: "Start here", cta: "buy",
    bill: [["Pay once", "£0"], ["Page care", "£99 a month"]],
    features: ["Sales page for your digital products", "Checkout: card, PayPal, Apple Pay, Google Pay", "Instant, secure downloads", "Order bumps and bundles", "Every order in one sheet", "Hosting, domain and email included", "Page edits every month (30 minutes)"],
    note: "3-month minimum, then month to month.",
  },
  {
    id: "ads", name: "Solo + Ads", tagline: "Your product page, plus ads to bring people to it.", was: "£499", price: "£349", unit: "one-time", monthly: "then from £198 a month", badge: "Get more buyers", popular: true, cta: "buy",
    bill: [["Pay once: ads setup", "£349"], ["Page care", "£99 a month"], ["Ads management", "£99 a month per platform"]],
    features: ["Everything in Solo", "Facebook and Google Ads set up for you", "Ads checked and improved every month", "Monthly report on your ads and sales"],
    note: "Ad budget is extra. 3-month minimum, then month to month.",
  },
  {
    id: "complete", name: "Complete", tagline: "Sell products, programmes and consultations.", was: "£799", price: "£499", unit: "one-time", monthly: "then from £198 a month", badge: "All 3 pages", cta: "buy",
    bill: [["Pay once: development and ads setup", "£499"], ["Page care", "£99 a month"], ["Ads management", "£99 a month per platform"]],
    features: ["Everything in Solo + Ads", "Landing page for your programme", "Booking page for your consultations", "Page care covers all 3 pages"],
    note: "Ad budget is extra. 3-month minimum, then month to month.",
  },
];

const PLAN_EXTRAS = [
  ["chart", "Your ad budget is separate. You choose it and pay Facebook or Google directly."],
  ["card", "Fixed prices in GBP, before VAT. No hidden fees."],
];

const DIRECT_COSTS = [
  ["Card fees", "about 1.5% + 20p", "Per standard UK card payment. About 94p on a £49 plan."],
  ["Ad budget", "you choose", "Only on Solo + Ads and Complete. Paid straight to Facebook or Google."],
];

const PROMISES = [
  ["shield", "Approve it before it goes live", "You review the full page and checkout before any buyer sees it."],
  ["key", "Your accounts, your money", "Stripe, domain and email are in your name. Payments go straight to you."],
  ["heart", "Leave whenever you like", "Month to month after the 3-month minimum. If you leave, we hand everything over."],
];

const FAQ = [
  BUY.faq,
  ["What do I pay once, and what do I pay monthly?", "You pay once for building: £349 for ads setup, or £499 for your programme and consultation pages plus ads setup. Solo has nothing to pay upfront. You pay monthly for running it: £99 for page care, and £99 for each ad platform we manage."],
  ["What will my first bill be?", "Solo is £99. Solo + Ads is £448: £349 setup plus your first £99 of page care. Complete is £598: £499 plus £99. Once your ads are live, you pay £198 a month with one ad platform, or £297 with both Facebook and Google. Prices are before VAT, and your ad budget is separate."],
  ["Can I stop the ads and keep my page?", "Yes. After the 3-month minimum you can stop ads management at any time and keep your page for £99 a month."],
  ["Which plan do I need?", "Choose Solo if you already have followers who want to buy and need a page that sells and delivers. Choose Solo + Ads if you want more people to find you. Choose Complete if you also sell a programme and consultations."],
  ["Do I need Shopify?", "No. You sell through Stripe checkout, so there's no monthly store fee."],
  ["Can I sell supplements or merch?", "No. We build for digital products only, such as training plans, ebooks, meal plans and recipe books."],
  ["Do I need to be technical?", "No. We set up a new login for you and connect every tool. Your part is about 20 minutes: fill in one form and verify payments on your phone. No meetings, no passwords to hand over."],
  ["Who owns the page and accounts?", "You do. Your Stripe, domain and email are in your name. If you leave, we hand everything over."],
  ["What does page care include?", "Hosting, domain renewal, email, automations, monitoring, fixes, 30 minutes of edits a month and a monthly sales report. 3-month minimum, then month to month."],
];

/* Add real quotes as you get them; the section only appears once this
   has at least one entry. First name + role only, with permission. */
const TESTIMONIALS = [
  // { quote: "…", name: "Jordan", role: "Online PT, Manchester" },
];

const buyHref = (id) => checkoutHref(PRODUCT_ID, id);

/* ------------------------------------------------------------------ */

function Head({ label, title, lead, id, dark = false }) {
  return (
    <div className={`sp-head${dark ? " sp-head--dark" : ""}`}>
      <span className="sp-head__label">{label}</span>
      <h2 className="sp-head__title" id={id}>{title}</h2>
      {lead && <p className="sp-head__lead">{lead}</p>}
    </div>
  );
}

export default function SellFitnessProductsPage() {
  return (
    <div className={`sfp-page sp ${dmSans.variable} ${fraunces.variable}`}>
      <SvMotion />

      {/* ============ HERO ============ */}
      <section className="sfp-hero sp-hero" aria-labelledby="hero-title">
        <div className="sfp-c sp-hero__in">
          <div className="sp-hero__copy">
            <div className="sfp-eyebrow">For UK fitness coaches and creators</div>
            <h1 id="hero-title" className="sp-hero__title">
              Sell products while you <em>sleep.</em>
            </h1>
            <p className="sp-hero__lead">
              Training plans, ebooks and recipe books, sold 24/7. Buyers pay at checkout and
              their download arrives straight away, without a single DM from you.
            </p>
            <CtaPair dark />
            <ul className="sp-trust" aria-label="Why it's safe">
              {TRUST.map(([icon, text]) => (
                <li className="sp-trust__item" key={text}>
                  <Icon name={icon} size={17} />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          {/* Buyer photo with the animated order story: ProductHero.jsx */}
          <ProductHero />
        </div>
      </section>

      {/* ============ VALUE AT A GLANCE ============ */}
      <section className="sp-glance" aria-label="What you get at a glance">
        <ul className="sfp-c sp-glance__list">
          {AT_A_GLANCE.map(([icon, title, text], i) => (
            <li className="sp-glance__item" key={title} data-sv style={{ "--i": i }}>
              <span className="sp-glance__icon"><Icon name={icon} size={24} /></span>
              <span><b className="sp-glance__title">{title}</b><span className="sp-glance__text">{text}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* ============ 01 PROBLEM: BEFORE / AFTER ============ */}
      <section className="sfp-sec sfp-dk sp-sec" aria-labelledby="problem-title">
        <div className="sfp-c">
          <Head dark id="problem-title" label="01 · Sound familiar?"
            title={<>Stop selling one DM <em>at a time.</em></>}
            lead="Buyers want to check out now, not when you're back online. Here's the difference." />
          <BeforeAfter />
        </div>
      </section>

      {/* ============ 02 THE VALUE ============ */}
      <section className="sfp-sec sp-sec sp-value" id="value" aria-labelledby="value-title">
        <div className="sfp-c">
          <Head id="value-title" label="02 · The value"
            title={<>What it does for <em>your business.</em></>}
            lead="This isn't just a shop page. It's the selling, the delivery and the follow-up, running on their own." />

          <PhotoStory
            photo="sleep"
            title="You sleep. Your page doesn't."
            text="Orders at 11pm run from start to finish without you."
            points={["Buyers pay at checkout", "Money goes to your Stripe", "Downloads send themselves"]}
          />

          <ul className="sp-value__grid">
            {VALUE.map(([icon, title, text, pill], i) => (
              <li className="sp-vcard" key={title} data-sv style={{ "--i": i % 3 }}>
                <span className="sp-vcard__icon"><Icon name={icon} size={26} /></span>
                <h3 className="sp-vcard__title">{title}</h3>
                <p className="sp-vcard__text">{text}</p>
                <span className="sp-vcard__pill"><Icon name="check" size={14} /> {pill}</span>
              </li>
            ))}
          </ul>

          <div className="sp-swap" data-sv>
            <div className="sp-swap__head">
              <h3 className="sp-swap__title">The jobs you'll <em>never do again.</em></h3>
              <p className="sp-swap__lead">Every job on the left now happens on its own.</p>
            </div>
            <div className="sp-swap__cols">
              <span className="sp-swap__col-title sp-swap__col-title--old"><Icon name="x" size={16} /> What you do today</span>
              <span className="sp-swap__col-title sp-swap__col-title--new"><Icon name="zap" size={16} /> What happens instead</span>
            </div>
            <ul className="sp-swap__list">
              {CHORES.map(([before, after], i) => (
                <li className="sp-chore" key={before} style={{ "--i": i }}>
                  <span className="sp-chore__old"><span className="sp-chore__strike">{before}</span></span>
                  <span className="sp-chore__arrow" aria-hidden="true"><Icon name="arrow" size={18} /></span>
                  <span className="sp-chore__new"><Icon name="check" size={16} /> {after}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sp-who">
            <h3 className="sp-who__title">Who it's for</h3>
            <PhotoCards items={WHO} />
          </div>
        </div>
      </section>

      {/* ============ 03 WHAT BUYERS SEE ============ */}
      <section className="sfp-sec sfp-ivory sp-sec" id="system" aria-labelledby="system-title">
        <div className="sfp-c">
          <Head id="system-title" label="03 · What buyers see"
            title={<>Browse, buy, <em>download.</em></>}
            lead="An example for a coach selling a training plan and a recipe book." />
          <PhotoStory
            flip
            numbered
            photo="buyer"
            title="Buying from you is this simple."
            text="No DMs, no bank transfer, no waiting for you to reply."
            points={["Choose a product", "Pay by card, Apple Pay or Google Pay", "Get the download straight away"]}
          />
          <BuyerScreens />
        </div>
      </section>

      {/* ============ 04 WHAT YOU GET ============ */}
      <section className="sfp-sec sp-sec" id="included" aria-labelledby="included-title">
        <div className="sfp-c">
          <Head id="included-title" label="04 · What you get"
            title={<>Everything, <em>done for you.</em></>}
            lead="From a buyer tapping your link to a paid order and a delivered download." />
          <ul className="sp-inc">
            {INCLUDED.map(([icon, title, text], i) => (
              <li className="sp-inc__item" key={title} data-sv style={{ "--i": i % 4 }}>
                <span className="sp-inc__icon"><Icon name={icon} /></span>
                <b className="sp-inc__title">{title}</b>
                <span className="sp-inc__text">{text}</span>
              </li>
            ))}
          </ul>

          <div className="sv-privbox" id="safeguards">
            <h3>Honest by <em>design.</em></h3>
            <ul className="sv-priv">
              {SAFEGUARDS.map(([icon, title, text], i) => (
                <li key={title} data-sv style={{ "--i": i }}>
                  <Icon name={icon} size={26} />
                  <strong>{title}</strong>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="sp-tools">
            <span className="sp-tools__label">Works with</span>
            <ul className="sp-tools__list" aria-label="Connected tools">
              {TOOLS.map((t) => <li className="sp-tools__chip" key={t}>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ 05 HOW IT WORKS ============ */}
      <section className="sfp-sec sfp-ivory sp-sec" aria-labelledby="process-title">
        <div className="sfp-c">
          <Head id="process-title" label="05 · How it works"
            title={<>From yes to selling in <em>3 steps.</em></>}
            lead="About 20 minutes of your time. We do the rest." />
          <ol className="sp-steps">
            {PROCESS.map(([icon, title, text], i) => (
              <li className="sp-steps__item" key={title} data-sv style={{ "--i": i }}>
                <span className="sp-steps__icon"><Icon name={icon} size={26} /><span className="sp-steps__num">{i + 1}</span></span>
                <b className="sp-steps__title">{title}</b>
                <p className="sp-steps__text">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ 06 PRICING ============ */}
      <section className="sfp-sec sp-sec sp-pricing" id="pricing" aria-labelledby="pricing-title">
        <div className="sfp-c">
          <Head id="pricing-title" label="06 · Pricing"
            title={<>Three plans. <em>Pick what you need.</em></>}
            lead="Building is paid once. Running it is paid monthly. You see both prices before you start." />

          {FOUNDING.active && (
            <p className="sp-founding" style={{ textAlign: "center", fontWeight: 600, margin: "0 auto 28px", maxWidth: 720 }}>{FOUNDING.text}</p>
          )}

          <div className="sp-plans">
            {PLANS.map((p, i) => (
              <article key={p.id} className={`sp-plan${p.popular ? " sp-plan--pop" : ""}`} aria-labelledby={`plan-${p.id}`} data-sv style={{ "--i": i }}>
                {p.badge && <span className="sp-plan__badge">{p.badge}</span>}
                <h3 className="sp-plan__name" id={`plan-${p.id}`}>{p.name}</h3>
                <p className="sp-plan__tag">{p.tagline}</p>
                <p className="sp-plan__price">
                  {FOUNDING.active && p.was && (
                    <span style={{ display: "block", fontSize: 15, opacity: 0.75 }}>
                      Price after this offer <s>{p.was}</s>
                    </span>
                  )}
                  <b>{p.price}</b> <span>{p.unit}</span>
                  {p.monthly && <span className="sp-plan__mo" style={{ display: "block" }}>{p.monthly}</span>}
                </p>
                <dl style={{ margin: "0 0 18px", padding: "10px 0", borderTop: "1px solid rgba(128,128,128,.3)", borderBottom: "1px solid rgba(128,128,128,.3)", fontSize: 15 }}>
                  {p.bill.map(([what, cost]) => (
                    <div key={what} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "4px 0" }}>
                      <dt>{what}</dt>
                      <dd style={{ margin: 0, fontWeight: 700, textAlign: "right" }}>{cost}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="sp-plan__feat">
                  {p.features.map((f) => (
                    <li key={f}><Icon name="check" size={17} />{f}</li>
                  ))}
                </ul>
                <p className="sp-plan__note">{p.note}</p>
                <div className="sp-plan__actions">
                  {p.cta === "buy" ? (
                    <>
                      <a className={`sp-btn sp-btn--block ${p.popular ? "sp-btn--gold" : "sp-btn--buy"}`} href={buyHref(p.id)}>
                        {BUY.label} <span className="sp-btn__arrow" aria-hidden="true">→</span>
                      </a>
                      <a className="sp-plan__call" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">or book a free call first</a>
                    </>
                  ) : (
                    <a className={`sp-btn sp-btn--block ${p.popular ? "sp-btn--gold" : "sp-btn--buy"}`} href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      Book a free call <span className="sp-btn__arrow" aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <ul className="sp-extras">
            {PLAN_EXTRAS.map(([icon, text]) => (
              <li className="sp-extras__item" key={text}><Icon name={icon} size={17} /> {text}</li>
            ))}
          </ul>

          <details className="sp-costs">
            <summary className="sp-costs__q">Are there any other costs?</summary>
            <p className="sp-costs__lead">Only these, paid to the provider in your name, because they handle your money.</p>
            <ul className="sp-costs__list">
              {DIRECT_COSTS.map(([name, price, note]) => (
                <li className="sp-costs__item" key={name}><b>{price}</b><span>{name}</span><small>{note}</small></li>
              ))}
            </ul>
            <p className="sp-costs__lead">List prices checked November 2026 and may change. Card fee is Stripe's standard UK rate.</p>
          </details>

          <ul className="sp-promise">
            {PROMISES.map(([icon, title, text]) => (
              <li className="sp-promise__item" key={title}>
                <span className="sp-promise__icon"><Icon name={icon} size={22} /></span>
                <span><b>{title}</b>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ TESTIMONIALS (only when real ones exist) ============ */}
      {TESTIMONIALS.length > 0 && (
        <section className="sfp-sec sfp-ivory sp-sec" aria-labelledby="stories-title">
          <div className="sfp-c">
            <Head id="stories-title" label="From coaches" title={<>In their <em>words.</em></>} />
            <ul className="sp-value__grid">
              {TESTIMONIALS.map((t) => (
                <li className="sp-vcard" key={t.name + t.role}>
                  <blockquote><p className="sp-vcard__text">“{t.quote}”</p><footer><b>{t.name}</b>, {t.role}</footer></blockquote>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ============ FAQ ============ */}
      <section className="sfp-sec sfp-ivory sp-sec" id="faq" aria-labelledby="faq-title">
        <div className="sfp-c">
          <Head id="faq-title" label="Questions" title={<>Quick <em>answers.</em></>} />
          <div className="sp-faq">
            {FAQ.map(([q, a]) => (
              <details className="sp-faq__item" key={q}>
                <summary className="sp-faq__q">{q}</summary>
                <p className="sp-faq__a">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="sp-final" id="start" aria-labelledby="cta-title">
        <div className="sfp-c sp-final__in">
          <span className="sp-final__icon" aria-hidden="true"><Icon name="basket" size={30} /></span>
          <h2 className="sp-final__title" id="cta-title">Ready to sell <em>while you sleep?</em></h2>
          <p className="sp-final__lead">{BUY.final}, or book a free call and we'll recommend the right plan and map out your checkout and upsells.</p>
          <CtaPair dark center />
          <p className="sp-final__team">Built and looked after by the Falcoon team. <a href="/team">Meet the people behind it</a></p>
        </div>
      </section>

      {/* ============ STICKY MOBILE BAR ============ */}
      <nav className="sp-mbar" aria-label="Quick actions">
        <a className="sp-mbar__call" href={BOOKING_URL} target="_blank" rel="noopener noreferrer" aria-label="Book a free call">
          <Icon name="phone" size={20} /><span>Free call</span>
        </a>
        <a className="sp-btn sp-btn--gold sp-mbar__buy" href="#pricing">
          See plans · from £99 <span className="sp-btn__arrow" aria-hidden="true">→</span>
        </a>
      </nav>
    </div>
  );
}