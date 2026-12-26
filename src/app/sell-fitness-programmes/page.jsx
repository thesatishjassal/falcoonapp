import "../sell-fitness-programmes.css";
import "./sales.css";
import ProgrammeHero from "./ProgrammeHero";
import { PhotoStory, PhotoCards } from "./PrgPhotos";
import SvMotion from "./SvMotion";
import { BUY, checkoutHref } from "../checkout/plans";
import { dmSans, fraunces } from "./fonts";
import { BOOKING_URL } from "../lib/contact-links";
import { absoluteUrl } from "../lib/site";

export const metadata = {
  title: "Sell Fitness Programmes Online",
  description:
    "Landing pages, offer positioning and WhatsApp automation that turn followers into booked calls and paying clients. For UK fitness coaches. From £99 a month.",
  alternates: { canonical: "/sell-fitness-programmes" },
  openGraph: {
    title: "Sell Fitness Programmes Online",
    description:
      "Landing pages, offer positioning and WhatsApp automation that turn followers into booked calls and paying clients. For UK fitness coaches. From £99 a month.",
    url: absoluteUrl("/sell-fitness-programmes"),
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
const PRODUCT_ID = "programmes";

/* ------------------------------------------------------------------ */
/* Icons: one inline set, no dependency. Decorative (aria-hidden).     */
/* ------------------------------------------------------------------ */
const ICONS = {
  trend: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  help: (<><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01" /></>),
  dm: <path d="M4 5h16v11H9l-5 4z" />,
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  megaphone: <path d="M3 11v2a1 1 0 001 1h3l7 4V6L7 10H4a1 1 0 00-1 1zM18 9a4 4 0 010 6" />,
  page: (<><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 9h16M8 13h8" /></>),
  qualify: (<><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>),
  calendar: (<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>),
  bell: (<><path d="M6 16v-5a6 6 0 0112 0v5l1.5 2h-15z" /><path d="M10 21h4" /></>),
  pen: <path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" />,
  card: (<><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M2.5 10h19M6.5 15h4" /></>),
  refresh: (<><path d="M20 11a8 8 0 10-2.3 5.7" /><path d="M20 4v7h-7" /></>),
  table: (<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M3 15h18M9 4v16" /></>),
  wave: <path d="M7 11V6a2 2 0 014 0v5M11 10V4a2 2 0 014 0v7M15 9a2 2 0 014 0v5a7 7 0 01-7 7h-1a7 7 0 01-6-3.5L3 14a2 2 0 013.4-2L7 13" />,
  play: (<><circle cx="12" cy="12" r="9" /><path d="M10 8.5l5.5 3.5-5.5 3.5z" /></>),
  form: (<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  zap: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  lock: (<><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>),
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>),
  key: (<><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M17 6l3 3" /></>),
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>),
  stop: (<><circle cx="12" cy="12" r="9" /><path d="M9 9h6v6H9z" /></>),
  chart: <path d="M4 20V11M10 20V5M16 20v-6M3 20h18" />,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />,
  dumbbell: <path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12" />,
  laptop: (<><rect x="4" y="5" width="16" height="11" rx="1.5" /><path d="M2 19h20" /></>),
  users: (<><circle cx="9" cy="8" r="4" /><path d="M2 21c1-4 4-6 7-6s6 2 7 6" /><path d="M16 4a4 4 0 010 8M22 21c-.6-2.6-2-4.4-4-5.3" /></>),
  phone: (<><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></>),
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
  ["dm", "Every enquiry answered"],
  ["calendar", "Calls booked into your diary"],
  ["key", "No tech skills needed"],
];

const AT_A_GLANCE = [
  ["dm", "Instant replies", "WhatsApp answers, day and night"],
  ["calendar", "Calls booked", "Good fits pick a time themselves"],
  ["bell", "Follow-ups", "Quiet leads get friendly nudges"],
  ["shield", "You own it all", "Stripe, domain and email in your name"],
];

const PROBLEMS = [
  ["trend", "Clients only when a post lands"],
  ["help", "Followers who don't know what you sell"],
  ["dm", "Leads going cold in your DMs"],
  ["clock", "Following up by hand, when you remember"],
];

/* THE VALUE: what changes for the coach, and how it helps */
const VALUE = [
  ["pen", "An offer people get at once", "We write who the programme is for, what's included and what it costs in plain words, so followers stop asking “what do you actually do?”", "Clear offer, clear price"],
  ["dm", "Every enquiry answered in seconds", "WhatsApp replies to common questions straight away, day and night, so a curious follower never waits for you to finish a session.", "Instant replies"],
  ["qualify", "Only talk to good fits", "Automatic questions about goals, experience and availability mean the calls in your diary are with people who are ready.", "Qualified calls"],
  ["bell", "No lead forgotten", "People who go quiet get up to 3 friendly nudges, then the messages stop. No more scrolling back through DMs to remember who to chase.", "Follow-ups on autopilot"],
  ["card", "Monthly fees, paid on time", "Clients pay by card or Direct Debit at checkout, and failed payments get a friendly update link instead of an awkward message from you.", "Card or Direct Debit"],
  ["trend", "Less feast and famine", "Your link works on good weeks and quiet ones, so new enquiries don't depend only on how your last post did.", "A steady system"],
];

const CHORES = [
  ["Explaining your programme in every DM", "Your page says who it's for, what's included and the price"],
  ["Replying to enquiries hours later", "WhatsApp answers common questions straight away"],
  ["Going back and forth to find a call time", "Good fits book a call straight into your calendar"],
  ["Chasing people who went quiet", "Up to 3 friendly follow-ups, then it stops"],
  ["Sending payment links every month", "Clients pay monthly by card or Direct Debit"],
  ["Writing welcome messages by hand", "New clients get a welcome and check-in times"],
];

/* first value = the photo name in PrgPhotos.jsx */
const WHO = [
  ["online", "Online coaches", "Selling a 12-week or monthly programme and tired of selling it one DM at a time."],
  ["moving", "PTs moving online", "Ready to add online clients without spending evenings on admin and messages."],
  ["following", "Coaches with a growing following", "Getting enquiries but losing too many of them between the first message and the call."],
];

const JOURNEY = [
  ["megaphone", "Attract", "Your content and ads send people to one link, not a bio full of options."],
  ["page", "Land", "A page that says who the programme is for, what they get and what it costs."],
  ["dm", "Message", "One tap opens WhatsApp with their question already started."],
  ["qualify", "Qualify", "Automatic replies ask about goals and availability, so you only talk to good fits."],
  ["calendar", "Book", "Good fits pick a time for a call, straight into your calendar, with reminders."],
  ["bell", "Follow up", "Leads who go quiet get up to 3 friendly nudges, then the messages stop."],
];

const INCLUDED = [
  ["page", "Landing page", "One page for your programme, with one clear button."],
  ["pen", "Offer positioning", "Who it's for, what they get and what it costs."],
  ["dm", "WhatsApp replies", "Instant answers, day and night."],
  ["qualify", "Qualifying questions", "Goals, experience and availability, before any call."],
  ["calendar", "Call booking", "With reminders 24 hours and 2 hours before."],
  ["refresh", "Quiet-lead follow-ups", "Up to 3 nudges, then it stops."],
  ["card", "Programme checkout", "One-off or monthly payments."],
  ["wave", "Welcome onboarding", "Welcome, access and check-in times."],
  ["table", "Lead tracker", "Every lead, call and new client in one sheet."],
  ["play", "Handover video", "A short walkthrough and a one-page guide."],
];

const TOOLS = ["Instagram", "TikTok", "WhatsApp Business", "Calendly", "Zoom", "Google Meet", "Stripe", "GoCardless", "Make.com", "Google Sheets"];

const SAFEGUARDS = [
  ["shield", "No promised numbers", "We build the system. Results depend on your offer, traffic and follow-up, and we say so up front."],
  ["stop", "Opt-in messaging", "Leads only get WhatsApp messages after they contact you, with an easy way to stop them."],
  ["card", "Clear monthly terms", "Checkout shows the monthly price, any minimum term and how to cancel."],
  ["lock", "Your money, your account", "Payments go straight to your Stripe or GoCardless. We never hold your money."],
];

const PROCESS = [
  ["card", ...BUY.step],
  ["form", "Do 3 small things", "Fill in one form, verify Stripe on your phone and forward one WhatsApp code. About 20 minutes, no meetings."],
  ["rocket", "Approve and go live", "We build and test every path: new lead, qualified, booked, no-show, paid. You approve the preview, then it goes live."],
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
    id: "solo", name: "Solo", tagline: "Your programme page, built and looked after.", was: "£149", price: "£99", unit: "a month", monthly: "Nothing to pay upfront", badge: "Start here", cta: "buy",
    bill: [["Pay once", "£0"], ["Page care", "£99 a month"]],
    features: ["Landing page for your programme", "Your offer written in plain words", "WhatsApp replies and follow-ups", "Call booking with reminders", "Checkout: card or Direct Debit", "Hosting, domain and email included", "Page edits every month (30 minutes)"],
    note: "3-month minimum, then month to month.",
  },
  {
    id: "ads", name: "Solo + Ads", tagline: "Your programme page, plus ads to bring people to it.", was: "£499", price: "£349", unit: "one-time", monthly: "then from £198 a month", badge: "Get more enquiries", popular: true, cta: "buy",
    bill: [["Pay once: ads setup", "£349"], ["Page care", "£99 a month"], ["Ads management", "£99 a month per platform"]],
    features: ["Everything in Solo", "Facebook and Google Ads set up for you", "Ads checked and improved every month", "Monthly report on your ads and leads"],
    note: "Ad budget is extra. 3-month minimum, then month to month.",
  },
  {
    id: "complete", name: "Complete", tagline: "Sell programmes, products and consultations.", was: "£799", price: "£499", unit: "one-time", monthly: "then from £198 a month", badge: "All 3 pages", cta: "buy",
    bill: [["Pay once: development and ads setup", "£499"], ["Page care", "£99 a month"], ["Ads management", "£99 a month per platform"]],
    features: ["Everything in Solo + Ads", "Landing page for your digital product", "Booking page for your consultations", "Page care covers all 3 pages"],
    note: "Ad budget is extra. 3-month minimum, then month to month.",
  },
];

const PLAN_EXTRAS = [
  ["chart", "Your ad budget is separate. You choose it and pay Facebook or Google directly."],
  ["card", "Fixed prices in GBP, before VAT. No hidden fees."],
];

const DIRECT_COSTS = [
  ["Card or Direct Debit fees", "about 1.5% + 20p", "About £3.94 on a £249 monthly payment."],
  ["Calendly Standard", "about $12/month", "Only if you charge for calls. Free discovery calls don't need it."],
  ["WhatsApp messages", "pennies each", "Paid to Meta. Follow-ups cost a little more than reminders."],
  ["Ad budget", "you choose", "Only on Solo + Ads and Complete. Paid straight to Facebook or Google."],
];

const PROMISES = [
  ["shield", "Approve it before it goes live", "You see the full page and every message flow before any lead does."],
  ["key", "Your accounts, your money", "Stripe, GoCardless, domain and email are in your name. Payments go straight to you."],
  ["user", "One login for everything", "Like hello@yourbrand.co.uk. No passwords to hand over."],
];

const FAQ = [
  BUY.faq,
  ["What do I pay once, and what do I pay monthly?", "You pay once for building: £349 for ads setup, or £499 for your product and consultation pages plus ads setup. Solo has nothing to pay upfront. You pay monthly for running it: £99 for page care, and £99 for each ad platform we manage."],
  ["What will my first bill be?", "Solo is £99. Solo + Ads is £448: £349 setup plus your first £99 of page care. Complete is £598: £499 plus £99. Once your ads are live, you pay £198 a month with one ad platform, or £297 with both Facebook and Google. Prices are before VAT, and your ad budget is separate."],
  ["Can I stop the ads and keep my page?", "Yes. After the 3-month minimum you can stop ads management at any time and keep your page for £99 a month."],
  ["Which plan do I need?", "Choose Solo if you already get enquiries and need a system that replies, books calls and takes payment. Choose Solo + Ads if you want more people to find you. Choose Complete if you also sell a digital product and consultations."],
  ["Is WhatsApp automation included?", "Yes, in every plan. Messages are charged by Meta at a few pence each, paid by you."],
  ["Can you promise a number of clients?", "No. Results depend on your offer, your traffic and how you follow up. We build the system that makes every lead easier to convert."],
  ["Can I sell monthly programmes?", "Yes. Clients can pay monthly by card or Direct Debit. Checkout shows the price, terms and how to cancel, and failed payments get a friendly update link."],
  ["Do I need to be technical?", "No. We set up a new login for you and connect every tool. You fill in one form, verify Stripe on your phone and forward one WhatsApp code."],
  ["Do I need to pay for other tools?", "Card or Direct Debit fees on each payment, WhatsApp messages if you use them, and Calendly Standard only if you charge for calls. If you run ads, you also pay your ad budget. Everything else is in your monthly page care."],
];

/* Add real quotes as you get them; the section only appears once this
   has at least one entry. First name + role only, with permission. */
const TESTIMONIALS = [
  // { quote: "…", name: "Sam", role: "Online coach, Bristol" },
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

export default function SellFitnessProgrammesPage() {
  return (
    <div className={`prg-page sp ${dmSans.variable} ${fraunces.variable}`}>
      <SvMotion />

      {/* ============ HERO ============ */}
      <section className="prg-hero sp-hero" aria-labelledby="hero-title">
        <div className="prg-c sp-hero__in">
          <div className="sp-hero__copy">
            <div className="prg-eyebrow">For UK personal brand fitness coaches</div>
            <h1 id="hero-title" className="sp-hero__title">
              Turn followers into <em>paying clients.</em>
            </h1>
            <p className="sp-hero__lead">
              One clear page, one clear offer, and WhatsApp replies that qualify leads and book
              calls for you, so new clients don&apos;t depend on your last post.
            </p>
            <CtaPair dark />
            <ul className="sp-trust" aria-label="What you get">
              {TRUST.map(([icon, text]) => (
                <li className="sp-trust__item" key={text}>
                  <Icon name={icon} size={17} />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          {/* Online coach photo with the animated client story: ProgrammeHero.jsx */}
          <ProgrammeHero />
        </div>
      </section>

      {/* ============ VALUE AT A GLANCE ============ */}
      <section className="sp-glance" aria-label="What you get at a glance">
        <ul className="prg-c sp-glance__list">
          {AT_A_GLANCE.map(([icon, title, text], i) => (
            <li className="sp-glance__item" key={title} data-sv style={{ "--i": i }}>
              <span className="sp-glance__icon"><Icon name={icon} size={24} /></span>
              <span><b className="sp-glance__title">{title}</b><span className="sp-glance__text">{text}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* ============ 01 PROBLEM ============ */}
      <section className="prg-sec prg-dk sp-sec" aria-labelledby="problem-title">
        <div className="prg-c">
          <Head dark id="problem-title" label="01 · Sound familiar?"
            title={<>Posting more won&apos;t fix it. A <em>system</em> will.</>}
            lead="Without a system, your income follows your posting. A good week fills your diary, a quiet one empties it, and every late reply is a lead you may have lost." />
          <ul className="prg-list sp-narrow">
            {PROBLEMS.map(([icon, text], i) => (
              <li className="prg-li" key={text} data-sv style={{ "--i": i }}>
                <span className="prg-ico"><Icon name={icon} /></span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ 02 THE VALUE ============ */}
      <section className="prg-sec sp-sec sp-value" id="value" aria-labelledby="value-title">
        <div className="prg-c">
          <Head id="value-title" label="02 · The value"
            title={<>What it does for <em>your coaching.</em></>}
            lead="This isn't just a landing page. It's the replies, the qualifying, the booking and the follow-up, running on their own." />

          <PhotoStory
            photo="session"
            title="You're mid-session. Your leads still get a reply."
            text="WhatsApp answers while you coach."
            points={["Common questions answered", "Goals and availability asked", "Good fits book a call"]}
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

      {/* ============ 03 THE JOURNEY ============ */}
      <section className="prg-sec prg-ivory sp-sec" id="system" aria-labelledby="system-title">
        <div className="prg-c">
          <Head id="system-title" label="03 · The system"
            title={<>From follower to <em>new client.</em></>}
            lead="Follow one lead from your post to a booked call. Every step runs on its own." />
          <p className="pgv-swipe" aria-hidden="true">Swipe to see each step <span>→</span></p>
          <ol className="pgv-steps pgv-rail" tabIndex={0} aria-label="The six steps, scroll sideways on small screens">
            {JOURNEY.map(([icon, title, text], i) => (
              <li key={title} className={i === 3 ? "pgv-step pgv-step-key" : "pgv-step"}>
                <span className="pgv-ico"><Icon name={icon} /></span>
                <span className="pgv-step-n">Step {i + 1}</span>
                <strong>{title}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ 04 WHAT LEADS SEE ============ */}
      <section className="prg-sec prg-dk sp-sec" aria-labelledby="show-title">
        <div className="prg-c">
          <Head dark id="show-title" label="04 · What leads see"
            title={<>One page. One offer. <em>One clear step.</em></>}
            lead="An example for a coach selling a 12-week programme at £249 a month." />
          <PhotoStory
            flip
            numbered
            photo="follower"
            title="Easy for your followers too."
            text="They do it all on their phone, in a chat they already use."
            points={["Tap the link in your bio", "Ask a question on WhatsApp", "Pick a time for a free call"]}
          />
          <p className="pgv-swipe pgv-swipe-dk" aria-hidden="true">Swipe <span>→</span></p>
          <div className="prg-grid3 pgv-rail pgv-show" tabIndex={0} role="group" aria-label="Example screens, scroll sideways on small screens">
            <figure>
              <figcaption className="prg-sl">Landing page</figcaption>
              <div className="prg-win" aria-hidden="true">
                <div className="prg-bar"><div className="prg-dots"><i></i><i></i><i></i></div><b>yourname.co.uk/12-week</b></div>
                <div className="prg-mock">
                  <div className="prg-sub" style={{ margin: "0 0 8px" }}>12-week programme · Online coaching</div>
                  <h4>Lose fat and build strength around a busy week</h4>
                  <div className="prg-sub" style={{ margin: "14px 0 6px" }}>What&apos;s included</div>
                  <div className="prg-row prg-s"><span>4 sessions a week</span><span>Gym or home</span></div>
                  <div className="prg-row prg-s"><span>Weekly check-ins</span><span>With your coach</span></div>
                  <div className="prg-row prg-s"><span>Meal plan</span><span>Included</span></div>
                  <div className="prg-row"><span>Price</span><span>£249/month</span></div>
                  <div className="prg-pay">Chat on WhatsApp</div>
                </div>
              </div>
              <p className="prg-cap">A page built for one programme, with one button.</p>
            </figure>
            <figure>
              <figcaption className="prg-sl">Offer positioning</figcaption>
              <div className="prg-win" aria-hidden="true">
                <div className="prg-bar"><div className="prg-dots"><i></i><i></i><i></i></div><b>Offer rewrite</b></div>
                <div className="prg-mock">
                  <h4>Say it clearly</h4>
                  <div className="prg-sub">Before and after</div>
                  <div className="prg-tier"><strong><span>Before</span></strong>&ldquo;Online coaching. DM for details.&rdquo;</div>
                  <div className="prg-tier prg-on"><strong><span>After</span><span className="prg-save">Clear</span></strong>12-week fat loss programme for busy professionals. Weekly check-ins, meal plan and WhatsApp support. £249 a month.</div>
                  <div className="prg-pay">Start with a free call</div>
                </div>
              </div>
              <p className="prg-cap">Who it&apos;s for, what they get and what it costs.</p>
            </figure>
            <figure>
              <figcaption className="prg-sl">WhatsApp replies</figcaption>
              <div className="prg-win" aria-hidden="true">
                <div className="prg-bar"><div className="prg-dots"><i></i><i></i><i></i></div><b>WhatsApp · Lead replies</b><div className="prg-badge">Auto</div></div>
                <div className="prg-mock">
                  <div className="prg-bub prg-light prg-in">Is the programme good for beginners?</div>
                  <div className="prg-bub prg-light prg-out">Yes, it starts at your level. How many days a week can you train?</div>
                  <div className="prg-bub prg-light prg-in">3 or 4</div>
                  <div className="prg-bub prg-light prg-out">Perfect. Pick a time for a free call:</div>
                  <div className="prg-row prg-s"><span>Tagged</span><span>Good fit</span></div>
                  <div className="prg-row prg-s"><span>Added to lead tracker</span><span>Yes</span></div>
                </div>
              </div>
              <p className="prg-cap">Replies, tags and bookings happen on their own.</p>
            </figure>
          </div>
        </div>
      </section>

      {/* ============ 05 WHAT YOU GET ============ */}
      <section className="prg-sec sp-sec" id="included" aria-labelledby="included-title">
        <div className="prg-c">
          <Head id="included-title" label="05 · What you get"
            title={<>Everything, <em>A to Z.</em></>}
            lead="From a follower tapping your link to a booked call, a paid client and their first check-in." />
          <ul className="sp-inc sp-inc--five">
            {INCLUDED.map(([icon, title, text], i) => (
              <li className="sp-inc__item" key={title} data-sv style={{ "--i": i % 4 }}>
                <span className="sp-inc__icon"><Icon name={icon} /></span>
                <b className="sp-inc__title">{title}</b>
                <span className="sp-inc__text">{text}</span>
              </li>
            ))}
          </ul>

          <PhotoStory
            gap
            tall
            photo="client"
            title="They join. You start coaching."
            text="New clients are set up for you, all online."
            points={["Monthly payment by card or Direct Debit", "Welcome message and access sent", "Check-in times shared"]}
          />
          <div className="sp-safe" id="safeguards">
            <h3 className="sp-safe__title">Honest by <em>design.</em></h3>
            <ul className="pgv-grid pgv-grid-4">
              {SAFEGUARDS.map(([icon, title, text], i) => (
                <li className="pgv-tile pgv-tile-dk" key={title} data-sv style={{ "--i": i }}>
                  <span className="pgv-ico"><Icon name={icon} /></span>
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

      {/* ============ 06 HOW IT WORKS ============ */}
      <section className="prg-sec prg-ivory sp-sec" aria-labelledby="process-title">
        <div className="prg-c">
          <Head id="process-title" label="06 · Getting live"
            title={<>From yes to live in <em>3 steps.</em></>}
            lead="No meetings, no screen-sharing, no passwords to hand over." />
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

      {/* ============ 07 PRICING ============ */}
      <section className="prg-sec sp-sec sp-pricing" id="pricing" aria-labelledby="pricing-title">
        <div className="prg-c">
          <Head id="pricing-title" label="07 · Pricing"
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
            <p className="sp-costs__lead">Only these, paid in your name, because they handle your money or your phone number.</p>
            <ul className="sp-costs__list">
              {DIRECT_COSTS.map(([name, price, note]) => (
                <li className="sp-costs__item" key={name}><b>{price}</b><span>{name}</span><small>{note}</small></li>
              ))}
            </ul>
            <p className="sp-costs__lead">List prices checked November 2026 and may change. Calendly and Meta charge in US dollars.</p>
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
        <section className="prg-sec prg-ivory sp-sec" aria-labelledby="stories-title">
          <div className="prg-c">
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
      <section className="prg-sec prg-ivory sp-sec" id="faq" aria-labelledby="faq-title">
        <div className="prg-c">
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
        <div className="prg-c sp-final__in">
          <span className="sp-final__icon" aria-hidden="true"><Icon name="users" size={30} /></span>
          <h2 className="sp-final__title" id="cta-title">Let&apos;s build your <em>client system.</em></h2>
          <p className="sp-final__lead">{BUY.final}, or book a free call and we&apos;ll recommend the right plan and map out your page, offer and follow-ups.</p>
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