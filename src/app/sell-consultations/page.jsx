import "../sell-consultations.css";
import "./scn-visuals.css";
import "./sales.css";
import ScnMotion from "../components/ScnMotion";
import SvMotion from "./SvMotion";
import { BUY, checkoutHref } from "../checkout/plans";
import { BeforeAfter, ClientScreens } from "./ScnVisuals";
import ConsultHero from "./ConsultHero";
import { PhotoStory, PhotoCards } from "./ScnPhotos";
import { dmSans, fraunces } from "./fonts";
import { BOOKING_URL } from "../lib/contact-links";
import { absoluteUrl } from "../lib/site";

const META_TITLE = "Online Booking & Payments for UK Therapists | Falcoon";
const META_DESC =
  "Clients book, pay and get their video link on their own. A done-for-you booking funnel for UK counsellors, therapists and coaches. From £99 a month.";

export const metadata = {
  title: { absolute: META_TITLE },
  description: META_DESC,
  keywords: null,
  alternates: { canonical: "/sell-consultations" },
  openGraph: {
    title: "Get paid before the session | Falcoon for UK therapists",
    description: META_DESC,
    url: absoluteUrl("/sell-consultations"),
    siteName: "Falcoon",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: absoluteUrl("/assets/images/falcoon_hero-image-v2.png"),
        width: 1200,
        height: 630,
        alt: "Falcoon consultation booking and payment system for UK therapists",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Get paid before the session | Falcoon for UK therapists",
    description: META_DESC,
    images: [absoluteUrl("/assets/images/falcoon_hero-image-v2.png")],
  },
};

/* ------------------------------------------------------------------ */
/* THE TWO ACTIONS                                                     */
/* Book a call: your free audit call.                                  */
/* Buy now: hero buttons scroll to pricing. Each plan's button opens   */
/* /checkout with this product and that plan already chosen.           */
/* Checkout prices are set in app/api/plans.js.                   */
/* ------------------------------------------------------------------ */
const PRODUCT_ID = "consultations";

/* ------------------------------------------------------------------ */
/* Icons: one inline set, no dependency. Decorative (aria-hidden).     */
/* ------------------------------------------------------------------ */
const ICONS = {
  calendar: (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
  card: (<><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M2.5 10h19M6.5 15h4" /></>),
  video: (<><rect x="2.5" y="6" width="13" height="12" rx="2" /><path d="M15.5 10.5l6-3.5v10l-6-3.5z" /></>),
  bell: (<><path d="M6 16v-5a6 6 0 0112 0v5l1.5 2h-15z" /><path d="M10 21h4" /></>),
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" /></>),
  layout: (<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>),
  table: (<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M3 15h18M9 4v16" /></>),
  zap: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  lock: (<><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>),
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>),
  users: (<><circle cx="9" cy="8" r="4" /><path d="M2 21c1-4 4-6 7-6s6 2 7 6" /><path d="M16 4a4 4 0 010 8M22 21c-.6-2.6-2-4.4-4-5.3" /></>),
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />,
  key: (<><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M17 6l3 3" /></>),
  sos: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v6M12 16.5h.01" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  moon: <path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z" />,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  coin: (<><circle cx="12" cy="12" r="9" /><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.4 0-2.6-.6-3-1.6M12 6v2M12 16v2" /></>),
  leaf: (<><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" /><path d="M5 19l8-8" /></>),
  seed: (<><path d="M12 21v-8" /><path d="M12 13c0-4 3-7 8-7 0 5-3 7-8 7zM12 15c0-3-2-5-6-5 0 4 2 5 6 5z" /></>),
  briefcase: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" /></>),
  laptop: (<><rect x="4" y="5" width="16" height="11" rx="1.5" /><path d="M2 19h20" /></>),
  phone: (<><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></>),
  form: (<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>),
  rocket: (<><path d="M5 15c-1 1.5-1 4-1 5 1 0 3.5 0 5-1" /><path d="M9 15l-2-2c2-6 6-10 13-10 0 7-4 11-10 13z" /><circle cx="14.5" cy="9.5" r="1.5" /></>),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}

/* The two buttons, used in the hero, the offer and the final section. */
function CtaPair({ dark = false, center = false, buyHref = "#pricing", buyLabel = BUY.label }) {
  return (
    <div className={`sp-cta${dark ? " sp-cta--dark" : ""}${center ? " sp-cta--center" : ""}`}>
      <a className="sp-btn sp-btn--buy" href={buyHref}>
        <Icon name="card" size={18} /> {buyLabel} <span className="sp-btn__arrow" aria-hidden="true">→</span>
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
  ["card", "Money goes to your Stripe"],
  ["key", "No tech skills needed"],
  ["lock", "No client notes stored"],
];

/* Quick value strip under the hero */
const AT_A_GLANCE = [
  ["coin", "Paid upfront", "Every session, before it starts"],
  ["moon", "Open 24/7", "Clients book whenever they're ready"],
  ["bell", "Auto reminders", "Email and WhatsApp, sent for you"],
  ["shield", "You own it all", "Stripe, domain and email in your name"],
];

/* THE VALUE: what changes for the practitioner, and how it helps */
const VALUE = [
  ["coin", "Get paid for every session", "Clients pay when they book, so the money is in your Stripe before you say hello. No awkward invoices, no chasing, no lost fees.", "Paid before the session"],
  ["clock", "Get your evenings back", "No more “are you free Tuesday?” messages, copying video links or texting reminders. Your page answers, books and reminds for you.", "Admin on autopilot"],
  ["bell", "Fewer empty chairs", "Reminders go out 24 hours and 2 hours before, by email and WhatsApp, with a one-tap link. People who've paid and been reminded are far more likely to turn up.", "Reminders that work"],
  ["moon", "Bookings while you sleep", "People often reach out late at night, when they finally feel ready. Your page lets them book there and then, instead of waiting for your reply.", "Open 24/7"],
  ["star", "Look established from day one", "Your own domain, a calm, professional page and a practice email build trust before the first session, even if you've only just qualified.", "hello@yourpractice.co.uk"],
  ["shield", "Private by design", "Booking and payment only. No clinical notes, discreet reminders, crisis signposting and a UK GDPR data agreement included.", "Built for counselling"],
];

/* Admin they stop doing (struck through) vs what runs on its own */
const CHORES = [
  ["Replying to “How much is a session?”", "Your page shows your fee and what's included"],
  ["Checking your diary for a free slot", "Clients see your real availability"],
  ["Sending bank details and chasing payment", "They pay by card, Apple Pay or Google Pay"],
  ["Copying Zoom or Meet links into messages", "The link is sent the moment they book"],
  ["Texting reminders the night before", "Email and WhatsApp reminders go out on their own"],
  ["Losing your fee to a no-show", "You've been paid before the session starts"],
];

/* first value = the photo name in ScnPhotos.jsx */
const WHO = [
  ["newly", "Newly qualified counsellors", "Start private practice looking established, without having to learn websites or payments."],
  ["busy", "Busy private practices", "Stop losing hours to admin and fees to no-shows, and free up time for more clients."],
  ["online", "Online therapists and coaches", "Take paid sessions from anywhere in the UK, on Google Meet or Zoom."],
];

const PROCESS = [
  ["card", ...BUY.step],
  ["form", "Fill in one short form", "About 10 minutes: your details, prices and policies. We set up everything else."],
  ["rocket", "Approve your preview and go live", "You see the full funnel first. Two rounds of changes are included before launch."],
];

const INCLUDED = [
  ["layout", "Your booking page", "Written and designed for you."],
  ["calendar", "Online booking", "Live availability, no double bookings."],
  ["card", "Pay at booking", "Straight into your Stripe."],
  ["video", "Video links", "Google Meet or Zoom, made for you."],
  ["bell", "Reminders", "Email and WhatsApp, sent for you."],
  ["zap", "Automations", "Cancellations, no-shows and rebooking."],
  ["globe", "Domain and email", "hello@yourpractice.co.uk"],
  ["table", "Client tracker", "Every booking and payment in one sheet."],
];

const TOOLS = ["Stripe", "Calendly", "Google Meet", "Zoom", "WhatsApp", "Gmail", "Google Calendar", "Make.com"];

/* Founding offer: the struck-through price is what you will
   really charge after the first 5 customers. When they are sold, set
   active to false and raise the prices in PLANS (price and bill), FAQ and
   app/api/plans.js. */
const FOUNDING = {
  active: true,
  text: "Introductory offer for our first 5 customers. After that, new customers pay the higher price shown. You keep your £99 page care price for 12 months.",
};

/* Every plan includes the full funnel. Bigger plans add more on top.
   cta: "buy" = Buy now (opens /checkout), "call" = Book a free call. */
/* was = price after the offer, shown struck through during the founding offer.
   price + unit = the big price. monthly = the line under it.
   bill = the breakdown: what is paid once and what is paid monthly. */
const PLANS = [
  {
    id: "solo", name: "Solo", tagline: "Your booking page, built and looked after.", was: "£149", price: "£99", unit: "a month", monthly: "Nothing to pay upfront", badge: "Start here", cta: "buy",
    bill: [["Pay once", "£0"], ["Page care", "£99 a month"]],
    features: ["Booking page for your consultations", "Clients pay when they book", "Video link and reminders sent for you", "Hosting, domain and email included", "Page edits every month (30 minutes)"],
    note: "3-month minimum, then month to month.",
  },
  {
    id: "ads", name: "Solo + Ads", tagline: "Your booking page, plus ads to bring people to it.", was: "£499", price: "£349", unit: "one-time", monthly: "then from £198 a month", badge: "Get more enquiries", popular: true, cta: "buy",
    bill: [["Pay once: ads setup", "£349"], ["Page care", "£99 a month"], ["Ads management", "£99 a month per platform"]],
    features: ["Everything in Solo", "Facebook and Google Ads set up for you", "Ads checked and improved every month", "Monthly report on your ads and bookings"],
    note: "Ad budget is extra. 3-month minimum, then month to month.",
  },
  {
    id: "complete", name: "Complete", tagline: "Sell consultations, programmes and products.", was: "£799", price: "£499", unit: "one-time", monthly: "then from £198 a month", badge: "All 3 pages", cta: "buy",
    bill: [["Pay once: development and ads setup", "£499"], ["Page care", "£99 a month"], ["Ads management", "£99 a month per platform"]],
    features: ["Everything in Solo + Ads", "Landing page for your programme", "Landing page for your digital product", "Page care covers all 3 pages"],
    note: "Ad budget is extra. 3-month minimum, then month to month.",
  },
];

const PLAN_EXTRAS = [
  ["layout", "Want a fully custom design? Custom builds start at £1,499."],
  ["card", "Fixed prices in GBP, before VAT. No hidden fees."],
];

const DIRECT_COSTS = [
  ["Stripe card fee", "1.5% + 20p", "£1.33 on a £75 session. Taken automatically."],
  ["Calendly", "about $12/month", "Lets clients pay when they book."],
  ["WhatsApp messages", "about $3/month", "A few pence per reminder."],
  ["Google Meet", "Free", "No time limit on one-to-one sessions."],
  ["Ad budget", "You choose", "Only on Solo + Ads and Complete. Paid straight to Facebook and Google."],
];

const PRIVACY = [
  ["lock", "No clinical data", "Booking and payment only. We never ask why someone needs support."],
  ["bell", "Discreet reminders", "“Your appointment on Tuesday at 6pm.” Nothing more on a lock screen."],
  ["sos", "Crisis signposting", "Every page and email shows 999, NHS 111 and Samaritans 116 123."],
  ["shield", "UK GDPR ready", "Data processing agreement included."],
];

const PROMISES = [
  ["shield", "Approve it before it goes live", "You see a full preview first, with two rounds of changes included."],
  ["key", "Your accounts, your money", "Stripe, domain and email are in your name. Payments go straight to you."],
  ["heart", "Leave whenever you like", "After your minimum term, cancel any time. We hand everything over."],
];

const FAQ = [
  BUY.faq,
  ["Is it okay to take payment before the session?", "Yes. Paying at booking is common in UK private practice. What matters is being clear about your fee and cancellation terms before the first session, so we show both on your booking page and in every confirmation."],
  ["Which plan do I need?", "Choose Solo if you already get enquiries and need a page that books and takes payment. Choose Solo + Ads if you want more people to find you. Choose Complete if you also sell a programme and a digital product."],
  ["Is the ad budget included?", "No. Ads management pays for our work. You set the ad budget and pay Facebook or Google directly. We can't promise a set number of bookings, but you'll see what your ads bring in every month."],
  ["What do I pay once, and what do I pay monthly?", "You pay once for building: £349 for ads setup, or £499 for your programme and product pages plus ads setup. Solo has nothing to pay upfront. You pay monthly for running it: £99 for page care, and £99 for each ad platform we manage."],
  ["What will my first bill be?", "Solo is £99. Solo + Ads is £448: £349 setup plus your first £99 of page care. Complete is £598: £499 plus £99. Once your ads are live, you pay £198 a month with one ad platform, or £297 with both Facebook and Google. Prices are before VAT, and your ad budget is separate."],
  ["Can I stop the ads and keep my page?", "Yes. After the 3-month minimum you can stop ads management at any time and keep your page for £99 a month."],
  ["Can I change plan later?", "Yes. Tell us and we'll move you to the plan that fits. You keep your page, domain and accounts."],
  ["Do I need to be technical?", "No. We set up a practice login (like hello@yourpractice.co.uk) and connect everything. Your part is about 20 minutes: fill in one form, verify Stripe on your phone and forward one WhatsApp code."],
  ["Who owns the accounts?", "You do. Stripe, Calendly, WhatsApp, your domain and email are in your name. We only have a separate admin login."],
  ["What if I stop?", "After your minimum term, cancel any time. We export your client sheet and remove our access. Bookings and payments keep working."],
];

/* Add real quotes as you get them; the section only appears once this
   has at least one entry. First name + role only, with permission. */
const TESTIMONIALS = [
  // { quote: "…", name: "Sarah", role: "Integrative counsellor, Leeds" },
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

export default function SellConsultationsPage() {
  return (
    <div className={`scn-page sp ${dmSans.variable} ${fraunces.variable}`}>
      <ScnMotion />
      <SvMotion />

      {/* ============ HERO ============ */}
      <section className="scn-hero sp-hero" aria-labelledby="hero-title">
        <div className="scn-c sp-hero__in">
          <div className="sp-hero__copy">
            <div className="scn-eyebrow">For UK counsellors, therapists and coaches</div>
            <h1 id="hero-title" className="sp-hero__title">
              Get paid before the <em>session.</em>
            </h1>
            <p className="sp-hero__lead">
              We build your booking website so clients pick a time, pay and get their video link
              on their own. You just turn up and do the work you love.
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

          {/* Therapist photo with the animated booking story: ConsultHero.jsx */}
          <ConsultHero />
        </div>
      </section>

      {/* ============ VALUE AT A GLANCE ============ */}
      <section className="sp-glance" aria-label="What you get at a glance">
        <ul className="scn-c sp-glance__list">
          {AT_A_GLANCE.map(([icon, title, text], i) => (
            <li className="sp-glance__item" key={title} data-sv style={{ "--i": i }}>
              <span className="sp-glance__icon"><Icon name={icon} size={24} /></span>
              <span><b className="sp-glance__title">{title}</b><span className="sp-glance__text">{text}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* ============ 01 PROBLEM: BEFORE / AFTER ============ */}
      <section className="scn-sec scn-dk sp-sec" aria-labelledby="problem-title">
        <div className="scn-c">
          <Head dark id="problem-title" label="01 · Sound familiar?"
            title={<>Stop <span className="scn-ul scn-red">chasing.</span> Start <em>getting paid.</em></>}
            lead="Booking by message eats your time. No-shows eat your income. Here's the difference." />
          <BeforeAfter />
        </div>
      </section>

      {/* ============ 02 THE VALUE ============ */}
      <section className="scn-sec sp-sec sp-value" id="value" aria-labelledby="value-title">
        <div className="scn-c">
          <Head id="value-title" label="02 · The value"
            title={<>What it does for <em>your practice.</em></>}
            lead="This isn't just a website. It's the admin, the chasing and the worry about empty sessions, taken off your plate." />

          <PhotoStory
            photo="evening"
            title="Your evening is yours again."
            text="While you switch off, your page keeps working."
            points={["Clients book themselves in", "Payment lands in your Stripe", "Links and reminders go out"]}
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

          {/* Admin you stop doing */}
          <div className="sp-swap" data-sv>
            <div className="sp-swap__head">
              <h3 className="sp-swap__title">The admin you'll <em>never do again.</em></h3>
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

          {/* Who it's for */}
          <div className="sp-who">
            <h3 className="sp-who__title">Who it's for</h3>
            <PhotoCards items={WHO} />
          </div>
        </div>
      </section>

      {/* ============ 03 WHAT YOUR CLIENTS SEE ============ */}
      <section className="scn-sec scn-ivory sp-sec" id="system" aria-labelledby="system-title">
        <div className="scn-c">
          <Head id="system-title" label="03 · What your clients see"
            title={<>Three screens. <em>That's it.</em></>}
            lead="Simple for your clients, so more of them finish booking." />
          <PhotoStory
            flip
            numbered
            photo="phone"
            title="Your client does it all on their phone."
            text="No calls, no bank details, no waiting for you to reply."
            points={["Pick a time that suits them", "Pay your session fee", "Get the video link by email"]}
          />
          <ClientScreens />
        </div>
      </section>

      {/* ============ 04 WHAT YOU GET ============ */}
      <section className="scn-sec sp-sec" id="included" aria-labelledby="included-title">
        <div className="scn-c">
          <Head id="included-title" label="04 · What you get"
            title={<>Everything, <em>done for you.</em></>}
            lead="Every plan includes this complete system. You don't set up anything." />
          <ul className="sp-inc">
            {INCLUDED.map(([icon, title, text], i) => (
              <li className="sp-inc__item" key={title} data-sv style={{ "--i": i % 4 }}>
                <span className="sp-inc__icon"><Icon name={icon} /></span>
                <b className="sp-inc__title">{title}</b>
                <span className="sp-inc__text">{text}</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 48 }}>
            <PhotoStory
              photo="build"
              title="We build it. You approve it."
              text="You see a full preview before anything goes live."
              points={["Your page written and designed", "Payments, calendar and reminders connected", "Two rounds of changes included"]}
            />
          </div>
          <div className="sv-privbox" id="privacy">
            <h3>Built for <em>counselling.</em></h3>
            <ul className="sv-priv">
              {PRIVACY.map(([icon, title, text], i) => (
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

      {/* ============ 05 HOW WE GET YOU LIVE ============ */}
      <section className="scn-sec scn-ivory sp-sec" aria-labelledby="process-title">
        <div className="scn-c">
          <Head id="process-title" label="05 · How it works"
            title={<>From yes to live in <em>3 steps.</em></>}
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
      <section className="scn-sec sp-sec sp-pricing" id="pricing" aria-labelledby="pricing-title">
        <div className="scn-c">
          <Head id="pricing-title" label="06 · Pricing"
            title={<>Three plans. <em>Pick what you need.</em></>}
            lead="Building is paid once. Running it is paid monthly. You see both prices before you start." />

          {FOUNDING.active && (
            <p className="sp-founding"><Icon name="star" size={18} /> {FOUNDING.text}</p>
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
                  {p.monthly && <span className="sp-plan__mo">{p.monthly}</span>}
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
            <p className="sp-costs__lead">Only these. You pay each company directly, from accounts in your name.</p>
            <ul className="sp-costs__list">
              {DIRECT_COSTS.map(([name, price, note]) => (
                <li className="sp-costs__item" key={name}><b>{price}</b><span>{name}</span><small>{note}</small></li>
              ))}
            </ul>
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
        <section className="scn-sec scn-ivory sp-sec" aria-labelledby="stories-title">
          <div className="scn-c">
            <Head id="stories-title" label="From practitioners" title={<>In their <em>words.</em></>} />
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
      <section className="scn-sec scn-ivory sp-sec" id="faq" aria-labelledby="faq-title">
        <div className="scn-c">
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
        <div className="scn-c sp-final__in">
          <span className="sp-final__icon" aria-hidden="true"><Icon name="calendar" size={30} /></span>
          <h2 className="sp-final__title" id="cta-title">Ready to get paid <em>before the session?</em></h2>
          <p className="sp-final__lead">{BUY.final}, or book a free call and we'll show you exactly how it would work for your practice.</p>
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
