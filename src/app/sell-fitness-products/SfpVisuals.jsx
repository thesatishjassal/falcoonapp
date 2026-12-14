/* ------------------------------------------------------------------ */
/* Visual explainers for /sell-fitness-products.                       */
/* Markup + CSS only (sfp-visuals.css). Mocks are decorative           */
/* (aria-hidden); captions carry the meaning. data-sv = scroll reveal  */
/* via SvMotion.                                                       */
/* ------------------------------------------------------------------ */

const DEMO = {
  brand: "Your Brand",
  initials: "YB",
  buyer: "Sam",
  plan: "12-week strength plan",
  planPrice: "£49",
  bump: "High-protein recipe book",
  bumpPrice: "£9",
  bumpWas: "£19",
  total: "£58",
};

/* ---------- 1. The offer in 10 seconds -------------------------------- */

const TEN_SECONDS = [
  ["We build your store", "Sales page, checkout and delivery, in your brand. Done for you.", "build"],
  ["Buyers pay at checkout", "Card, PayPal, Apple Pay or Google Pay. Any time, day or night.", "pay"],
  ["Orders deliver themselves", "Downloads arrive instantly. Physical orders go to your fulfilment partner.", "ship"],
];

function TenIcon({ kind }) {
  const c = { width: 34, height: 34, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: "false" };
  if (kind === "build") return (<svg {...c}><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M10 20v-6h4v6" /></svg>);
  if (kind === "pay") return (<svg {...c}><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 11h18M7 15h4" /></svg>);
  return (<svg {...c}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>);
}

export function TenSeconds() {
  return (
    <section className="sv-ten" aria-labelledby="ten-title">
      <div className="sfp-c">
        <h2 id="ten-title" className="sfp-label">What we do, in 10 seconds</h2>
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
  ["in", "Hi, how do I buy the plan?"],
  ["in", "Can I pay by bank transfer?"],
  ["out", "Sure, sending my details now…"],
  ["in", "Sent! When do I get the PDF?"],
  ["in", "Still waiting… I’ll leave it"],
];

const AFTER = [
  ["New order · Paid", `${DEMO.total} · plan + recipe book`],
  ["Download sent", "Instantly, at 2:14am"],
  ["Protein order passed on", "To your fulfilment partner, with tracking"],
  ["Reorder reminder sent", "Before their tub runs out"],
];

export function BeforeAfter() {
  return (
    <div className="sv-ba">
      <figure className="sv-ba-card sv-ba-before">
        <figcaption>
          <span className="sv-pill sv-pill-bad">Today</span>
          Selling in DMs
        </figcaption>
        <div className="sv-chat" aria-hidden="true">
          {BEFORE.map(([dir, text], i) => (
            <p key={i} className={`sv-bub sv-bub-${dir}`} data-sv style={{ "--i": i }}>{text}</p>
          ))}
          <p className="sv-chat-tag" data-sv style={{ "--i": BEFORE.length + 1 }}>Sale lost · £0</p>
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

/* ---------- 3. What buyers see: three phone screens ------------------- */

function Phone({ children, tone = "" }) {
  return (
    <div className={`sv-phone ${tone}`} aria-hidden="true">
      <div className="sv-notch" />
      <div className="sv-screen">{children}</div>
    </div>
  );
}

function ProductScreen() {
  return (
    <Phone>
      <div className="sv-pimg"><span>Digital plan</span></div>
      <b className="sv-ptitle">{DEMO.plan}</b>
      <div className="sv-prow">
        <span className="sv-pprice">{DEMO.planPrice}</span>
        <span className="sv-stars">★★★★★</span>
      </div>
      <div className="sv-chip-row">
        <span className="sv-chip">12 weeks</span>
        <span className="sv-chip">Home or gym</span>
      </div>
      <div className="sv-chip-row">
        <span className="sv-chip">PDF + app</span>
        <span className="sv-chip">Instant download</span>
      </div>
      <span className="sv-btn sv-tapme">Add to basket</span>
    </Phone>
  );
}

function CheckoutScreen() {
  return (
    <Phone>
      <p className="sv-mini-h">Checkout</p>
      <div className="sv-sum">
        <div><small>{DEMO.plan}</small><b>{DEMO.planPrice}.00</b></div>
      </div>
      <div className="sv-bump">
        <span className="sv-box" />
        <div>
          <b>Add the {DEMO.bump.toLowerCase()} for {DEMO.bumpPrice}</b>
          <small>Usually {DEMO.bumpWas}. Meals to match your plan.</small>
        </div>
      </div>
      <div className="sv-sum sv-sum-total">
        <div>
          <small>Total</small>
          <b className="sv-swap" style={{ "--d": "1s" }}>
            <span className="sv-a">{DEMO.planPrice}.00</span>
            <span className="sv-b">{DEMO.total}.00</span>
          </b>
        </div>
      </div>
      <span className="sv-btn sv-btn-pay">Apple Pay</span>
      <span className="sv-btn sv-paybtn">
        <span className="sv-pay-a">Pay and download</span>
        <span className="sv-pay-b">✓ Paid · {DEMO.total}.00</span>
      </span>
      <small className="sv-secure">Secure payment · goes to your account</small>
    </Phone>
  );
}

function DeliveryScreen() {
  return (
    <Phone>
      <div className="sv-mail-top">
        <small>Inbox</small>
        <b>Your order is ready</b>
      </div>
      <div className="sv-mail" data-sv style={{ "--i": 3 }}>
        <div className="sv-mail-from">
          <span className="sv-avatar sv-avatar-sm">{DEMO.initials}</span>
          <div><b>{DEMO.brand}</b><small>just now</small></div>
        </div>
        <p>Thanks, {DEMO.buyer}! Your downloads are ready:</p>
        <span className="sv-file">12-week-plan.pdf <i>↓</i></span>
        <span className="sv-file">protein-recipes.pdf <i>↓</i></span>
      </div>
      <div className="sv-mail sv-mail-sm" data-sv style={{ "--i": 6 }}>
        <b>Protein (1kg) has shipped</b>
        <small>Tracking link inside</small>
      </div>
    </Phone>
  );
}

const SCREENS = [
  [ProductScreen, "Picks a product", "A clear page that explains the result and makes buying obvious."],
  [CheckoutScreen, "Pays, and adds a bump", "One tap adds the recipe book. The basket grows from £49 to £58."],
  [DeliveryScreen, "Gets it instantly", "Downloads arrive by email. Physical orders ship with tracking."],
];

const AUTO = [
  "Receipts sent automatically",
  "Review request after delivery",
  "Reorder reminders",
  "Every order in your sheet",
];

export function BuyerScreens() {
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
