import Link from "next/link";
import "./home-v2.css";
import HvToolLogo from "./components/HvToolLogo";
import { PhotoStory } from "./components/HomePhotos";
import { gbp } from "./components/falcoon-pricing";
import { BOOKING_URL } from "./lib/contact-links";
import { absoluteUrl } from "./lib/site";

// Fonts load in the browser (no next/font), so the build never has to reach Google.
const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fraunces:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap";

/*
  PRICES: the same as falcoon.in/sell-consultations. Change both together.
  "later" is the price after the introductory offer for the first 5 customers.
*/
const SOLO = { monthly: 99, later: 149, minMonths: 3 };
const ADS = { setup: 349, later: 499, monthly: 99 };
const CUSTOM_FROM = 1499;
const FIRST_CUSTOMERS = 5;
const PRICE = `${gbp(SOLO.monthly)}/month`;
const PLANS_URL = "/sell-consultations#pricing";

/*
  LIVE: false = main buttons say "Get early access" and open the booking calendar.
        true  = main buttons say "Get my quotation" and open the plans.
  Switch to true once the dashboards are ready for real clients.
*/
const LIVE = false;
const START = LIVE
  ? { label: "Get my quotation", href: PLANS_URL }
  : { label: "Get early access", href: BOOKING_URL, target: "_blank", rel: "noopener noreferrer" };

function StartButton({ className = "", children }) {
  const { label, ...link } = START;
  return (
    <Link {...link} className={`hv-btn hv-btn-gold ${className}`.trim()}>
      {children || <>{label} <span aria-hidden="true">→</span></>}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Icons: one small inline set. Decorative; text always sits beside.   */
/* ------------------------------------------------------------------ */
const ICONS = {
  inbox: <path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5" />,
  bell: <path d="M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4" />,
  target: (<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="12" /></>),
  card: (<><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 11h18M7 15h4" /></>),
  calendar: (<><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>),
  box: <path d="M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  layout: (<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>),
  zap: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  table: (<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M3 15h18M9 4v16" /></>),
  play: (<><circle cx="12" cy="12" r="9" /><path d="M10 8.5l5.5 3.5-5.5 3.5z" /></>),
  form: (<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>),
  laptop: (<><rect x="4.5" y="5" width="15" height="10.5" rx="1.5" /><path d="M2.5 19h19" /></>),
  phone: (<><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5h2" /></>),
  rocket: <path d="M5 15c-1.5 1.5-2 4-2 6 2 0 4.5-.5 6-2M9 15l-3-3 2-4c3-5 7-6 12-6 0 5-1 9-6 12l-4 2zM15 9h.01" />,
  pointer: <path d="M5 3l14 7-6 2-2 6z" />,
  lock: (<><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></>),
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>),
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  scale: <path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0zM8 21h8" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  key: (<><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M17 6l3 3" /></>),
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  megaphone: <path d="M3 11v2a1 1 0 001 1h3l7 4V6L7 10H4a1 1 0 00-1 1zM18 9a4 4 0 010 6" />,
  consult: (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" /></>),
  basket: (<><path d="M3 8h18l-2 12H5z" /><path d="M8 8l4-5 4 5M9 13v3M15 13v3" /></>),
  dumbbell: <path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12" />,
  moon: <path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z" />,
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  call: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />,
};

function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */
// Keep exactly five words: the CSS animation is timed to that number.
const ROTATE = ["sessions", "counselling", "coaching", "expertise", "advice"];

const TRUST = [
  ["card", "Paid into your own account"],
  ["layout", "Domain and hosting included"],
  ["key", "No tech skills needed"],
];

/*
  "Works with" logo carousel.
  Logos load from Simple Icons (simpleicons.org) by `slug`. To host a logo
  yourself instead, save it in public/logos/ and set `src: "/logos/stripe.svg"`.
  If a logo can't load, the brand name still shows. Use logos as each brand's
  guidelines allow.
*/
const TOOLS = [
  { name: "Stripe", slug: "stripe" },
  { name: "PayPal", slug: "paypal" },
  { name: "Google Meet", slug: "googlemeet" },
  { name: "Zoom", slug: "zoom" },
  { name: "Gmail", slug: "gmail" },
  { name: "WhatsApp", slug: "whatsapp" },
  { name: "Instagram", slug: "instagram" },
  { name: "Meta Ads", slug: "meta" },
  { name: "Google Ads", slug: "googleads" },
];

function ToolItem({ tool, hidden }) {
  return (
    <li className="hv-logo" aria-hidden={hidden || undefined}>
      <HvToolLogo name={tool.name} slug={tool.slug} src={tool.src} />
    </li>
  );
}

// Before / after: short labels to scan; the pictures do the explaining.
const MESS_MSGS = [
  ["#e1306c", "Hi, how much is it?", "Instagram · 2 days, no reply"],
  ["#25d366", "Are you free Tuesday?", "WhatsApp · unanswered"],
  ["#25d366", "Did you get my payment?", "WhatsApp · check bank app"],
  ["#ea4335", "Sorry, can't make it today", "Email · slot lost"],
];
const MESS = ["Lost DMs", "Chasing payments", "No-shows", "Sending links by hand"];
const CALM_STEPS = [
  ["megaphone", "Taps your Instagram link"],
  ["layout", "Lands on your page"],
  ["card", "Pays £75 upfront"],
  ["bell", "Meet link and reminders sent"],
  ["check", "Client shows up"],
];
const CALM = ["One link to share", "Paid before the session", "Automatic reminders", "Everything in one dashboard"];

/* The three things every coach gets. */
const INCLUDED = [
  {
    id: "page",
    icon: "layout",
    who: "Built for you",
    title: "Your custom landing page",
    blurb: "One sales page that does one job: selling your one-to-one consultation. We design it, write it and put it live.",
    points: ["With or without video", "Your colours, photos and words", "Domain and hosting included"],
    mock: "page",
  },
  {
    id: "coach",
    icon: "table",
    who: "For you",
    title: "Your coach dashboard",
    blurb: "Your whole consultation business on one screen, so you always know who booked, who paid and what's next.",
    points: ["Bookings, clients and payments", "Set your own availability", "Rewards and reminders"],
    mock: "coach",
  },
  {
    id: "client",
    icon: "phone",
    who: "For your clients",
    title: "Your clients' dashboard",
    blurb: "Clients get their own login with everything about their session, so they stop messaging you to ask.",
    points: ["Meeting link ready to join", "Upcoming sessions and payments", "Automatic reminders"],
    mock: "client",
  },
];

/* What changes for the practice owner. */
const VALUE = [
  ["card", "Paid before you start", "Clients pay by Stripe or PayPal when they book, so every session in your diary is already paid for.", "Money first"],
  ["calendar", "The meeting link sends itself", "A Google Meet or Zoom link is created for each booking and sent to your client.", "No copy and paste"],
  ["bell", "Fewer missed sessions", "Reminders go out before every session, without you writing a single message.", "Automatic reminders"],
  ["megaphone", "One link for everything", "Use your page link in your Instagram bio, your ads, your stories and your DMs.", "Ready for ads"],
  ["moon", "Open 24/7", "People decide late at night. Your page lets them pick a time and pay there and then.", "Bookings while you sleep"],
  ["key", "Your money, your account", "Payments go straight into your own Stripe or PayPal account, never through us.", "Paid directly"],
];

const HOW = [
  ["form", "Tell us about your offer", "Fill in one form: what you offer, your price, your photos, and a video if you have one."],
  ["call", "Join one short call", "We go through your page together and agree what will help visitors book."],
  ["zap", "We build and connect it", "Landing page, both dashboards, payments and meeting links, all tested for you."],
  ["rocket", "Share your link", "Put it on Instagram, in your ads or in a message, and start taking paid bookings."],
];


const SAFEGUARDS = [
  ["lock", "Your accounts, your money"],
  ["shield", "No session notes stored"],
  ["star", "Real reviews only"],
  ["scale", "No promised results"],
];

/*
  TESTIMONIALS: publish only quotes from real clients who agreed to be named,
  and only results you can back up with evidence. UK rules treat fake or
  unverifiable reviews strictly. Delete any entry that doesn't meet that bar;
  the section hides itself when this list is empty.
*/
const TESTIMONIALS = [
  /* Hidden until confirmed: uncomment an entry only if it's a real client
     who agreed to be named and the result can be evidenced. Use a
     professional title only if they genuinely hold it.
  {
    initials: "JT",
    name: "James Turner",
    role: "Gym Owner, Manchester",
    quote: "Falcoon helped me automate my gym operations completely. From memberships to payments, everything is smooth now. I saved hours every day.",
    result: "+40% time saved",
  },
  {
    initials: "EC",
    name: "Dr. Emily Carter",
    role: "Consultant Psychologist, Clinical Psychology",
    quote: "My client bookings increased after using Falcoon. The system looks professional and clients trust it more than WhatsApp bookings.",
    result: "+60% bookings",
  },
  {
    initials: "DW",
    name: "Daniel Wright",
    role: "Fitness Studio Owner, Leeds",
    quote: "Before Falcoon, I was managing everything manually. Now I track clients, payments and progress in one place.",
    result: "All-in-one system",
  },
  */
];

const SITE_TITLE = "Booking Systems for UK Therapists & Coaches | Falcoon";
const SITE_DESCRIPTION = `Help clients book and pay for one-to-one consultations online. Falcoon builds your landing page, client dashboards, meeting links and reminders. ${PRICE}, domain and hosting included.`;

export const metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "online booking for therapists UK",
    "online payments for counsellors UK",
    "sell consultations online UK",
    "consultation booking system UK",
    "coach dashboard",
    "client dashboard for coaches",
    "counsellor online booking and payments UK",
    "Google Meet and Zoom booking with payment",
  ],
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: absoluteUrl("/"),
    locale: "en_GB",
    type: "website",
    siteName: "Falcoon",
    images: [absoluteUrl("/assets/images/falcoon_hero-image-v2.png")],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [absoluteUrl("/assets/images/falcoon_hero-image-v2.png")],
  },
};

const FAQS = [
  {
    q: "What exactly do I get?",
    a: "A custom landing page for your one-to-one consultation, a dashboard for you, a dashboard for your clients, and the automation that connects them: booking, payment, meeting links and reminders. Your domain and hosting are included.",
  },
  {
    q: "How much does it cost?",
    a: `Solo is ${gbp(SOLO.monthly)} a month with nothing to pay upfront. It has a ${SOLO.minMonths}-month minimum, then runs month to month. That covers your page, both dashboards, the automation, domain, hosting, email and 30 minutes of page edits a month. This is an introductory price for our first ${FIRST_CUSTOMERS} customers; after that it is ${gbp(SOLO.later)} a month for new customers. Prices are before VAT, and Stripe and PayPal charge their own payment fees.`,
  },
  {
    q: "What do ads cost?",
    a: `Ads are optional. Setup is ${gbp(ADS.setup)} one-time, then management is ${gbp(ADS.monthly)} a month for each platform, on top of the ${gbp(SOLO.monthly)} for your page. You pay your ad budget to Meta or Google. After our first ${FIRST_CUSTOMERS} customers, setup is ${gbp(ADS.later)}.`,
  },
  ...(LIVE
    ? []
    : [
        {
          q: "Can I use it today?",
          a: "We're opening early access first. Book a free call and we'll show you what's ready and agree your start date.",
        },
      ]),
  {
    q: "How is this different from a booking link?",
    a: "With most booking-link tools you get a profile, or you build the page yourself. We design and build a sales page around your offer and put it on your own domain. The booking, payment and reminders are already connected behind it.",
  },
  {
    q: "Is this a full website?",
    a: "No, and that's the point. It's one sales page with one goal: getting the visitor to book your consultation. That makes it a better place to send people from ads and Instagram than a website with lots of menus.",
  },
  {
    q: "Do I need a video?",
    a: "No. We build your page with or without video. If you have one that introduces you or your offer, we'll put it where visitors will see it.",
  },
  {
    q: "Which payment and meeting tools does it work with?",
    a: "Stripe and PayPal for payments, and Google Meet and Zoom for sessions. We connect them for you.",
  },
  {
    q: "Can I use the page for Instagram ads?",
    a: "Yes. It's one link you can use in ads, your bio, stories and messages. You can run ads yourself, or we can set them up for you.",
  },
  {
    q: "Do you store my session notes?",
    a: "No. The dashboards hold what's needed to run a booking, such as contact details, session times and payments. What you discuss with clients stays with you.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: "Falcoon",
      description: SITE_DESCRIPTION,
      areaServed: { "@type": "Country", name: "United Kingdom" },
      priceRange: PRICE,
      serviceType: ["Custom consultation landing pages", "Booking, payment and client dashboards for coaches", "Meta and Google Ads"],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

/*
  Hero picture: a coach's page taking a booking on its own.
  The page stays still and the booking window opens over it. After payment nothing is clicked:
  the Google Meet link and the WhatsApp reminder send themselves.
  Visitors can switch between laptop and phone. Words are shared by both views.
  All movement is in home-consult.css and stops for people who prefer reduced motion.
*/
const HERO_PHOTO = "https://images.pexels.com/photos/3958422/pexels-photo-3958422.jpeg?auto=compress&cs=tinysrgb&w=900";
const HERO_CAPTIONS = [
  "A client opens your page",
  "They pick a day and time",
  "They pay to confirm",
  "The Meet link sends itself",
  "So does the reminder",
];
const HERO_TOOLS = [
  { slug: "stripe", name: "Stripe", before: "Payment", after: "£75 paid" },
  { slug: "googlemeet", name: "Google Meet", before: "Video link", after: "Sent for you" },
  { slug: "whatsapp", name: "WhatsApp", before: "Reminder", after: "Sent for you" },
];
const logo = (slug) => `https://cdn.simpleicons.org/${slug}`;

function HeroBooking() {
  return (
    <div className="hb">
      <div className="hb-bar">
        <fieldset className="hb-switch">
          <legend className="hv-sr">Show the example on</legend>
          <label><input type="radio" name="hb-view" className="hb-laptop" defaultChecked /><Icon name="laptop" size={18} />Laptop</label>
          <label><input type="radio" name="hb-view" className="hb-phone" /><Icon name="phone" size={18} />Phone</label>
        </fieldset>
        <label className="hb-pause"><input type="checkbox" aria-label="Pause animation" /><span>Pause</span><span>Paused</span></label>
      </div>

      <div role="img" aria-label="Example: a client opens a coach's page, picks Tuesday at 11:30 and pays £75 by Stripe. The Google Meet link and WhatsApp reminder are then sent automatically.">
        <div className="hb-stage" aria-hidden="true">
          <div className="hb-device">
            {/* The coach's landing page */}
            <div className="hb-page">
              <div className="hb-nav"><b>Emma Clarke</b><span>About</span><span>Sessions</span></div>
              <div className="hb-photo"><img src={HERO_PHOTO} alt="" /></div>
              <div className="hb-copy">
                <b className="hb-title">Space to talk, online.</b>
                <p>One-to-one sessions<br />50 minutes, £75</p>
                <span className="hb-btn">Book a session<i className="hb-tap hb-tap1" /></span>
              </div>
            </div>

            {/* The booking window */}
            <div className="hb-shade" />
            <div className="hb-modal">
              <div className="hb-panel hb-p2">
                <b className="hb-title">Choose your time</b>
                <div className="hb-days">
                  <span>Mon<b>11</b></span><span className="hb-day">Tue<b>12</b></span><span>Wed<b>13</b></span><span>Thu<b>14</b></span>
                </div>
                <div className="hb-times"><span>09:30</span><span className="hb-time">11:30</span><span>14:00</span></div>
                <span className="hb-btn">Continue<i className="hb-tap hb-tap2" /></span>
              </div>
              <div className="hb-panel hb-p3">
                <b className="hb-title">Pay to confirm</b>
                <dl><div><dt>Tue 12 January, 11:30</dt><dd>£75</dd></div></dl>
                <div className="hb-card"><Icon name="card" size={20} /><span>Card •••• 4242</span></div>
                <span className="hb-btn">Pay £75<i className="hb-tap hb-tap3" /><em><Icon name="check" size={18} />Paid</em></span>
              </div>
              <div className="hb-panel hb-p4">
                <span className="hb-tick"><Icon name="check" size={26} /></span>
                <b className="hb-title">You&apos;re booked</b>
                <p>Tuesday 12 January at 11:30</p>
                <div className="hb-sent"><img src={logo("googlemeet")} alt="" /><span><b>Meet link sent</b><small>To your email</small></span><Icon name="check" size={20} /></div>
              </div>
            </div>

            {/* The reminder */}
            <div className="hb-note">
              <div><img src={logo("whatsapp")} alt="" /><b>WhatsApp</b><small>Mon 11:30</small></div>
              <p>Hi Sam, your session with Emma is tomorrow at 11:30.</p>
              <p><u>Join on Google Meet</u></p>
            </div>
          </div>
          <i className="hb-base" />
        </div>

        <div className="hb-captions" aria-hidden="true">
          {HERO_CAPTIONS.map((t, i) => <p key={t} className={`hb-c${i + 1}`}>{t}</p>)}
        </div>

        <ul className="hb-tools" aria-hidden="true">
          {HERO_TOOLS.map((t) => (
            <li key={t.slug} className={`hb-${t.slug}`}>
              <span className="hb-logo"><img src={logo(t.slug)} alt="" /></span>
              <b>{t.name}</b>
              <span className="hb-state"><small>{t.before}</small><small><Icon name="check" size={15} />{t.after}</small></span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Animated mini scenes on the service cards (decorative; one 8s loop).
   hv-a1..hv-a5 appear one after another; reduced motion shows the end state. */
function Mock({ kind }) {
  if (kind === "page")
    return (
      <div className="hv-mock" aria-hidden="true">
        <div className="hv-mock-bar"><Icon name="lock" size={14} />yourname.co.uk<span>Your page</span></div>
        <div className="hv-mock-row"><span>Watch: how I can help</span><b><Icon name="play" size={18} /></b></div>
        <div className="hv-mock-days"><span>Mon</span><span className="hv-pick1">Tue</span><span>Wed</span><span>Thu</span></div>
        <div className="hv-mock-pay hv-a3">Book and pay £75 <Icon name="arrow" size={14} /></div>
        <div className="hv-toast hv-a4"><Icon name="check" size={13} />Booked from Instagram</div>
      </div>
    );
  if (kind === "coach")
    return (
      <div className="hv-mock" aria-hidden="true">
        <div className="hv-mock-bar"><Icon name="table" size={14} />Coach dashboard<span>Today</span></div>
        <div className="hv-mock-row"><span>Sessions today</span><b>3</b></div>
        <div className="hv-mock-row"><span>Paid today</span><b>£225</b></div>
        <div className="hv-mock-pay hv-a3">New booking · Tue 11:30 <Icon name="check" size={14} /></div>
        <div className="hv-toast hv-a4"><Icon name="card" size={13} />£75 paid by Stripe</div>
      </div>
    );
  return (
    <div className="hv-mock" aria-hidden="true">
      <div className="hv-mock-bar"><Icon name="phone" size={14} />My sessions<span className="hv-online">Paid</span></div>
      <div className="hv-mock-row"><span>1:1 consultation</span><b>50 min</b></div>
      <div className="hv-mock-row"><span>Tuesday</span><b>11:30</b></div>
      <div className="hv-mock-pay hv-a3">Join Google Meet <Icon name="arrow" size={14} /></div>
      <div className="hv-toast hv-a4"><Icon name="bell" size={13} />Starts in 1 hour</div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="hv">
      {/* Fonts load in the browser, so the build never has to reach Google */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={GOOGLE_FONTS_URL} precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="hv-hero" aria-labelledby="hv-h1">
        <div className="hv-c hv-hero-in">
          <div className="hv-hero-copy">
            <p className="hv-eyebrow">For UK coaches, counsellors and therapists</p>
            <h1 id="hv-h1">
              <span className="hv-sr">Turn your sessions into paying clients, on autopilot.</span>
              <span aria-hidden="true">
                Turn your{" "}
                <span className="hv-rot">
                  <span className="hv-rot-track">
                    {ROTATE.concat(ROTATE[0]).map((w, i) => <b key={i}>{w}</b>)}
                  </span>
                </span>
                <br />
                into <em>paying clients.</em>
              </span>
            </h1>
            <p className="hv-sub">
              We build you a custom landing page and give you two dashboards: one for you,
              one for your clients. Bookings, payments, meeting links and reminders run on their own.
            </p>
            <div className="hv-ctas">
              <StartButton />
              <a href="#products" className="hv-btn hv-btn-ghost">See what you get</a>
            </div>
            <p className="hv-price">
              <b>{PRICE}</b> with nothing to pay upfront
            </p>
            <ul className="hv-trust" aria-label="Why it's safe">
              {TRUST.map(([i, t]) => (
                <li key={t}><Icon name={i} size={17} />{t}</li>
              ))}
            </ul>
          </div>

          <HeroBooking />
        </div>

        <div className="hv-tools">
          <p className="hv-tools-label"><span>Works with the tools you already trust</span></p>
          <div className="hv-marquee">
            <ul className="hv-marquee-track" aria-label="Works with">
              {TOOLS.map((t) => <ToolItem key={t.name} tool={t} />)}
              {/* second copy makes the loop seamless; hidden from screen readers */}
              {TOOLS.map((t) => <ToolItem key={`${t.name}-2`} tool={t} hidden />)}
            </ul>
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER: pictures first, a few words to scan */}
      <section className="hv-sec" id="problems" aria-labelledby="hv-prob-h">
        <div className="hv-c">
          <div className="hv-head hv-center">
            <p className="hv-label">Why Falcoon</p>
            <h2 id="hv-prob-h">Stop running your bookings <em>from your DMs.</em></h2>
          </div>
          <div className="hv-vs">
            <figure className="hv-side hv-side-no">
              <figcaption className="hv-side-tag"><Icon name="x" size={15} />Without a system</figcaption>
              <div className="hv-mess" aria-hidden="true">
                <div className="hv-mess-top"><b>Inbox</b><span className="hv-badge">12</span></div>
                {MESS_MSGS.map(([c, t, sub], i) => (
                  <div className={`hv-msg hv-a${i + 1}`} key={t}>
                    <i style={{ "--c": c }} />
                    <div><strong>{t}</strong><small>{sub}</small></div>
                  </div>
                ))}
              </div>
              <ul className="hv-chips">
                {MESS.map((t) => <li key={t}><Icon name="x" size={14} />{t}</li>)}
              </ul>
            </figure>

            <span className="hv-vs-arrow" aria-hidden="true"><Icon name="arrow" size={22} /></span>

            <figure className="hv-side hv-side-yes">
              <figcaption className="hv-side-tag"><Icon name="check" size={15} />With Falcoon</figcaption>
              <ol className="hv-calm" aria-hidden="true">
                {CALM_STEPS.map(([ic, t], i) => (
                  <li className={`hv-l${i + 1}`} key={t}>
                    <span className="hv-calm-ico"><Icon name={ic} size={16} /></span>
                    {t}
                  </li>
                ))}
              </ol>
              <ul className="hv-chips">
                {CALM.map((t) => <li key={t}><Icon name="check" size={14} />{t}</li>)}
              </ul>
            </figure>
          </div>
        </div>
      </section>

      {/* PRODUCTS HUB */}
      <section className="hv-sec hv-ivory" id="products" aria-labelledby="hv-svc-h">
        <span id="services" aria-hidden="true" />
        <div className="hv-c">
          <div className="hv-head hv-center">
            <p className="hv-label">What you get</p>
            <h2 id="hv-svc-h">One page. Two dashboards. <em>All connected.</em></h2>
            <p className="hv-lead">Everything you need to sell one-to-one consultations, built and set up for you.</p>
          </div>
          <div className="hv-services">
            {INCLUDED.map((s) => (
              <article className="hv-svc" key={s.id} aria-labelledby={`hv-s-${s.id}`}>
                <Mock kind={s.mock} />
                <div className="hv-svc-body">
                  <p className="hv-svc-who"><span className="hv-ico hv-ico-sm"><Icon name={s.icon} size={18} /></span>{s.who}</p>
                  <h3 id={`hv-s-${s.id}`}>{s.title}</h3>
                  <p>{s.blurb}</p>
                  <ul>{s.points.map((p) => <li key={p}><Icon name="check" size={16} />{p}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE */}
      <section className="hv-sec" id="value" aria-labelledby="hv-val-h">
        <div className="hv-c">
          <div className="hv-head hv-center">
            <p className="hv-label">The value</p>
            <h2 id="hv-val-h">What changes <em>for you.</em></h2>
            <p className="hv-lead">From the first tap to the video call, every step happens without you.</p>
          </div>
          <PhotoStory
            photo="evening"
            title="You do the work you love. The rest runs itself."
            text="Less time on messages and admin, more time for clients and for you."
            points={["Clients book and pay on their own", "Meeting links and reminders go out", "You see it all in your dashboard"]}
          />
          <ul className="hv-value">
            {VALUE.map(([ic, t, x, pill]) => (
              <li className="hv-vcard" key={t}>
                <span className="hv-vcard-ico"><Icon name={ic} size={24} /></span>
                <h3>{t}</h3>
                <p>{x}</p>
                <span className="hv-vcard-pill"><Icon name="check" size={14} />{pill}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="hv-sec hv-dk" id="how" aria-labelledby="hv-how-h">
        <div className="hv-c">
          <div className="hv-head">
            <p className="hv-label">How it works</p>
            <h2 id="hv-how-h">From idea to live link <em>in four steps.</em></h2>
            <p className="hv-lead">One form and one call from you. We handle the design, the tech and the setup.</p>
          </div>
          <ol className="hv-how">
            {HOW.map(([ic, t, x], i) => (
              <li key={t}>
                <span className="hv-ico"><Icon name={ic} /></span>
                <span className="hv-step">Step {i + 1}</span>
                <h3>{t}</h3>
                <p>{x}</p>
              </li>
            ))}
          </ol>
          <PhotoStory
            flip
            gap
            numbered
            photo="setup"
            title="Your part is this small."
            text="We do everything else."
            points={["Fill in one form", "Join one short call", "Approve your page"]}
          />
        </div>
      </section>

      {/* PRICING */}
      <section className="hv-sec hv-ivory" id="pricing" aria-labelledby="hv-price-h">
        <div className="hv-c">
          <div className="hv-head hv-center">
            <p className="hv-label">Pricing</p>
            <h2 id="hv-price-h">Nothing upfront. <em>One monthly price.</em></h2>
            <p className="hv-lead">Start with your page and dashboards. Add ads when you want more people to see it.</p>
          </div>
          <div className="hv-prices">
            <article className="hv-pcard hv-pcard-pop">
              <span className="hv-pop">Start here</span>
              <span className="hv-ico"><Icon name="consult" /></span>
              <h3>Solo</h3>
              <p className="hv-pbig">{gbp(SOLO.monthly)}<small>/month</small></p>
              <p>Your page, both dashboards, automation, domain, hosting and 30 minutes of page edits a month. {SOLO.minMonths}-month minimum, then month to month.</p>
              <StartButton />
            </article>
            <article className="hv-pcard">
              <span className="hv-ico"><Icon name="megaphone" /></span>
              <h3>Solo + Ads</h3>
              <p className="hv-pbig">{gbp(ADS.setup)}<small> one-time</small></p>
              <p>Then from {gbp(SOLO.monthly + ADS.monthly)} a month: {gbp(SOLO.monthly)} for your page and {gbp(ADS.monthly)} per ad platform. {SOLO.minMonths}-month minimum. Ad budget is extra.</p>
              <Link href={PLANS_URL} className="hv-btn hv-btn-dark">Compare plans <span aria-hidden="true">→</span></Link>
            </article>
            <article className="hv-pcard">
              <span className="hv-ico"><Icon name="layout" /></span>
              <h3>Fully custom design</h3>
              <p className="hv-pbig"><small>From </small>£{CUSTOM_FROM.toLocaleString("en-GB")}</p>
              <p>For practices that want something designed from scratch. We agree the details and price with you on a call.</p>
              <a href={BOOKING_URL} className="hv-btn hv-btn-dark" target="_blank" rel="noopener noreferrer">Talk it through <span aria-hidden="true">→</span></a>
            </article>
          </div>
          <p className="hc-offer">
            Introductory prices for our first {FIRST_CUSTOMERS} customers, who keep the {gbp(SOLO.monthly)} for 12 months. After that, new customers pay {gbp(SOLO.later)} a month for Solo and {gbp(ADS.later)} for ads setup. All prices are before VAT.
          </p>
          <ul className="hv-promise" aria-label="Our promises">
            {SAFEGUARDS.map(([ic, t]) => <li key={t}><Icon name={ic} size={18} />{t}</li>)}
          </ul>
          <PhotoStory
            gap
            photo="call"
            title="Not sure if it fits your practice? Let's talk."
            text="Book a free call before you commit to anything."
            points={["See how it would work for you", "Know the price before you start", "No obligation to buy"]}
          >
            <a href={BOOKING_URL} className="hv-btn hv-btn-gold" target="_blank" rel="noopener noreferrer">
              <Icon name="call" size={17} /> Book a free call
            </a>
          </PhotoStory>
        </div>
      </section>

      {/* TESTIMONIALS: only renders when there are real, approved quotes */}
      {TESTIMONIALS.length > 0 && (
        <section className="hv-sec" id="results" aria-labelledby="hv-res-h">
          <div className="hv-c">
            <div className="hv-head">
              <p className="hv-label">Clients</p>
              <h2 id="hv-res-h">What clients <em>say.</em></h2>
            </div>
            <div className="hv-quotes">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name}>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <span className="hv-av" aria-hidden="true">{t.initials}</span>
                    <span><b>{t.name}</b><small>{t.role}</small></span>
                    {t.result && <em>{t.result}</em>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="hv-sec hv-ivory" id="faq" aria-labelledby="hv-faq-h">
        <div className="hv-c hv-faq-grid">
          <div>
            <p className="hv-label">FAQ</p>
            <h2 id="hv-faq-h">Questions, <em>answered.</em></h2>
            <p className="hv-lead">Still unsure? We&apos;ll walk you through everything on a free call.</p>
          </div>
          <div className="hv-faq">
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
      <section className="hv-final" id="start" aria-labelledby="hv-final-h">
        <div className="hv-c hv-center">
          <h2 id="hv-final-h">Ready to sell more <em>consultations?</em></h2>
          <p className="hv-lead">Your own landing page, two dashboards and a system that runs itself, for {PRICE}.</p>
          <div className="hv-ctas hv-ctas-c">
            <StartButton />
            <a href="#products" className="hv-btn hv-btn-ghost">See what you get</a>
          </div>
        </div>
      </section>

      {/* Mobile sticky bar */}
      <nav className="hv-mbar" aria-label="Quick actions">
        <a href={BOOKING_URL} className="hv-mbar-call" target="_blank" rel="noopener noreferrer" aria-label="Book a free call">
          <Icon name="call" size={19} /><span>Free call</span>
        </a>
        <StartButton className="hv-mbar-buy">{START.label} · {PRICE}</StartButton>
      </nav>
    </div>
  );
}