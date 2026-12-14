/* ------------------------------------------------------------------ */
/* Visual explainers for /sell-consultations.                          */
/* Pure markup + CSS (scn-visuals.css), no images or client JS needed. */
/* Every mock is decorative (aria-hidden); the captions carry meaning. */
/* ------------------------------------------------------------------ */

const DEMO = {
  initials: "SM",
  name: "Sarah Mills",
  role: "Integrative counsellor · Online",
  price: "£75",
  length: "50 min",
  day: "Tue 13 Jan",
  time: "6:00pm",
};

/* ---------- 1. The offer in 10 seconds -------------------------------- */

const TEN_SECONDS = [
  ["We build your website", "With your photo, prices and diary. Done for you.", "build"],
  ["Clients book and pay", "On their own, any time. No messages back and forth.", "pay"],
  ["You just turn up", "Video link and reminders are sent for you.", "show"],
];

function TenIcon({ kind }) {
  const common = { width: 34, height: 34, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: "false" };
  if (kind === "build") return (<svg {...common}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 13h5M7 16h8" /></svg>);
  if (kind === "pay") return (<svg {...common}><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M2.5 10h19M6.5 15h4" /></svg>);
  return (<svg {...common}><rect x="2.5" y="6" width="13" height="12" rx="2" /><path d="M15.5 10.5l6-3.5v10l-6-3.5z" /></svg>);
}

export function TenSeconds() {
  return (
    <section className="sv-ten" aria-labelledby="ten-title">
      <div className="scn-c">
        <h2 id="ten-title" className="scn-label">What we do, in 10 seconds</h2>
        <ol className="sv-ten-row">
          {TEN_SECONDS.map(([title, text, kind], i) => (
            <li key={title} className="sv-ten-item" data-sv style={{ "--i": i }}>
              <span className="sv-ten-ico"><TenIcon kind={kind} /></span>
              <span className="sv-n">{i + 1}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 2. Before / after ----------------------------------------- */

const BEFORE = [
  ["in", "Hi, how much is a session?"],
  ["in", "Are you free Tuesday evening?"],
  ["out", "Yes, 6pm works! I'll send the link…"],
  ["in", "Sorry, can I move it?"],
  ["in", "Can’t make it today, sorry"],
];

const AFTER = [
  ["New booking · Paid", `${DEMO.price} · ${DEMO.day}, ${DEMO.time}`],
  ["Video link sent", "Email and WhatsApp"],
  ["Reminder sent", "24 hours and 2 hours before"],
  ["Rebooked · Paid", `${DEMO.price} · next Tuesday, ${DEMO.time}`],
];

export function BeforeAfter() {
  return (
    <div className="sv-ba">
      <figure className="sv-ba-card sv-ba-before">
        <figcaption>
          <span className="sv-pill sv-pill-bad">Today</span>
          Booking by message
        </figcaption>
        <div className="sv-chat" aria-hidden="true">
          {BEFORE.map(([dir, text], i) => (
            <p key={i} className={`sv-bub sv-bub-${dir}`} data-sv style={{ "--i": i }}>{text}</p>
          ))}
          <p className="sv-chat-tag" data-sv style={{ "--i": BEFORE.length + 1 }}>No-show · £0 paid</p>
        </div>
      </figure>

      <div className="sv-ba-arrow" aria-hidden="true">→</div>

      <figure className="sv-ba-card sv-ba-after">
        <figcaption>
          <span className="sv-pill sv-pill-good">With Falcoon</span>
          It runs itself
        </figcaption>
        <ul className="sv-notes" aria-hidden="true">
          {AFTER.map(([title, text], i) => (
            <li key={title} data-sv style={{ "--i": i + 1 }}>
              <span className="sv-tick">✓</span>
              <div>
                <strong>{title}</strong>
                <small>{text}</small>
              </div>
            </li>
          ))}
        </ul>
      </figure>
    </div>
  );
}

/* ---------- 3. What your client sees: three phone screens ------------- */

function Phone({ children, tone = "" }) {
  return (
    <div className={`sv-phone ${tone}`} aria-hidden="true">
      <div className="sv-notch" />
      <div className="sv-screen">{children}</div>
    </div>
  );
}

function BookingScreen() {
  const days = [["Mon", "12"], ["Tue", "13"], ["Wed", "14"], ["Thu", "15"]];
  const slots = [["09:30", ""], ["12:00", ""], ["18:00", "on"], ["19:00", "off"]];
  return (
    <Phone>
      <div className="sv-bk-top">
        <span className="sv-avatar">{DEMO.initials}</span>
        <div>
          <b>{DEMO.name}</b>
          <small>{DEMO.role}</small>
        </div>
      </div>
      <div className="sv-chip-row">
        <span className="sv-chip">{DEMO.price}</span>
        <span className="sv-chip">{DEMO.length}</span>
        <span className="sv-chip">Video</span>
      </div>
      <p className="sv-mini-h">Choose a time</p>
      <div className="sv-days">
        {days.map(([d, n]) => (
          <span key={n} className={n === "13" ? "sv-day on" : "sv-day"}>
            <small>{d}</small>{n}
          </span>
        ))}
      </div>
      <div className="sv-slots">
        {slots.map(([t, s]) => (
          <span key={t} className={`sv-slot ${s}`}>{t}</span>
        ))}
      </div>
      <span className="sv-btn">Continue</span>
    </Phone>
  );
}

function CheckoutScreen() {
  return (
    <Phone>
      <p className="sv-mini-h sv-mt0">Pay to confirm</p>
      <div className="sv-sum">
        <div><small>Session with</small><b>{DEMO.name}</b></div>
        <div><small>When</small><b>{DEMO.day}, {DEMO.time}</b></div>
        <div className="sv-sum-total"><small>Total</small><b>{DEMO.price}.00</b></div>
      </div>
      <span className="sv-btn sv-btn-pay">Apple Pay</span>
      <span className="sv-or">or pay by card</span>
      <span className="sv-field">1234 1234 1234 1234</span>
      <div className="sv-field-row">
        <span className="sv-field">MM / YY</span>
        <span className="sv-field">CVC</span>
      </div>
      <span className="sv-btn sv-paybtn">
        <span className="sv-pay-a">Pay {DEMO.price}.00</span>
        <span className="sv-pay-b">✓ Paid · Booked</span>
      </span>
      <small className="sv-secure">Secure payment by Stripe · goes to your account</small>
    </Phone>
  );
}

function WhatsAppScreen() {
  return (
    <Phone tone="sv-phone-wa">
      <div className="sv-wa-top">
        <span className="sv-avatar sv-avatar-sm">{DEMO.initials}</span>
        <b>{DEMO.name}</b>
      </div>
      <div className="sv-wa-body">
        <p className="sv-wa-bub" data-sv style={{ "--i": 3 }}>
          You’re booked ✓<br />
          <b>{DEMO.day}, {DEMO.time}</b><br />
          Join here:<br />
          <u>meet.google.com/abc-defg-hij</u>
          <time>18:02</time>
        </p>
        <p className="sv-wa-day" data-sv style={{ "--i": 5 }}>Monday</p>
        <p className="sv-wa-bub" data-sv style={{ "--i": 6 }}>
          Reminder: your appointment is tomorrow at {DEMO.time}.<br />
          Need to move it? <u>Reschedule</u>
          <time>18:00</time>
        </p>
      </div>
    </Phone>
  );
}

const SCREENS = [
  [BookingScreen, "Picks a time", "Your page shows your real free slots."],
  [CheckoutScreen, "Pays to book", "Card, Apple Pay or Google Pay. Money goes to your Stripe."],
  [WhatsAppScreen, "Gets the link", "Instant confirmation, then reminders. Discreet on a lock screen."],
];

const AUTO = [
  "Reminders 24h and 2h before",
  "One-click reschedule",
  "Rebook link after each session",
  "Every booking in your client sheet",
];

export function ClientScreens() {
  return (
    <>
      <ol className="sv-screens">
        {SCREENS.map(([Screen, title, text], i) => (
          <li key={title} className="sv-scr" data-sv style={{ "--i": i }}>
            <Screen />
            <div className="sv-scr-cap">
              <span className="sv-n">{i + 1}</span>
              <div>
                <strong>{title}</strong>
                <p>{text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <ul className="sv-after-row" aria-label="Also automatic">
        {AUTO.map((t, i) => (
          <li key={t} data-sv style={{ "--i": i }}>{t}</li>
        ))}
      </ul>
    </>
  );
}
