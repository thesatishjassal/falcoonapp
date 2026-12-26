/* ------------------------------------------------------------------ */
/* PAYMENTS ON OR OFF                                                  */
/* true  = customers can pay by card on Stripe, or get a quotation.    */
/*         The card button only appears once STRIPE_SECRET_KEY is set. */
/* false = quotation only. No payment is taken anywhere.               */
/* This one setting also changes the buttons and wording on the        */
/* product pages.                                                      */
/* ------------------------------------------------------------------ */
export const PAYMENTS_LIVE = true;

/* Custom payments at /pay: the smallest and largest amount, in pounds */
export const CUSTOM_MIN = 1;
export const CUSTOM_MAX = 5000;

export const BUY = PAYMENTS_LIVE
  ? {
      label: "Get started",
      step: ["Choose your plan or book a call", "Pay by card or get a quotation online, or talk through the right plan with us on a free call."],
      faq: ["Pay by card, quotation or free call: which should I choose?", "If you're ready, choose your plan and pay by card. You'll see what you pay today and each month first. If you'd like the price in writing, get a quotation instead. If you're not sure, book the free call. There's no obligation."],
      final: "Choose your plan online",
    }
  : {
      label: "Get my quotation",
      step: ["Get a quotation or book a call", "Choose your plan and get your quotation straight away, or talk it through with us on a free call."],
      faq: ["Quotation or free call: which should I choose?", "If you know which plan suits you, get your quotation. It shows what you'd pay once and each month, and you pay nothing until you accept it. If you're not sure, book the free call. There's no obligation."],
      final: "Get your quotation in a minute",
    };

/* ------------------------------------------------------------------ */
/* CHECKOUT PRICES: the only place the amounts charged are set.        */
/* The page shows them and the server charges them, so they can never  */
/* disagree. If you change a price here, also change the plan cards    */
/* and FAQ on the three product pages.                                 */
/* Amounts are whole pounds.                                           */
/* ------------------------------------------------------------------ */
export const PAGE_CARE = 99; //        a month, every plan
export const ADS_PER_PLATFORM = 99; // a month each, starts when the ads go live
export const MIN_MONTHS = 3;

export const PRODUCTS = {
  consultations: { name: "Consultations", text: "Clients book and pay you online", page: "/sell-consultations" },
  // products: { name: "Digital products", text: "Sell plans, ebooks and recipe books", page: "/sell-fitness-products" },
  // programmes: { name: "Programmes", text: "Sell your coaching programme", page: "/sell-fitness-programmes" },
};

export const PLANS = {
  solo: { name: "Solo", text: "Your page, built and looked after", setup: 0, ads: false },
  ads: { name: "Solo + Ads", text: "Your page, plus ads to bring people to it", setup: 349, setupLabel: "Ads setup", ads: true },
  complete: { name: "Full Campaign", text: "Consultations, programme and digital product pages, plus ads", setup: 499, setupLabel: "Development and ads setup", ads: true },
};

export const PLATFORMS = { facebook: "Facebook ads", google: "Google Ads" };

const has = (obj, key) => typeof key === "string" && Object.prototype.hasOwnProperty.call(obj, key);
const first = (v) => (Array.isArray(v) ? v[0] : v);

/* Turns link parameters (or a posted form) into a valid choice.
   Anything missing or unknown falls back to a safe default. */
export function readChoice(input = {}) {
  const product = first(input.product);
  const plan = first(input.plan);
  const planId = has(PLANS, plan) ? plan : "solo";
  const asked = String(first(input.ads) ?? "").split(",").filter((id) => has(PLATFORMS, id));
  const ads = Object.keys(PLATFORMS).filter((id) => asked.includes(id));
  return {
    product: has(PRODUCTS, product) ? product : "consultations",
    plan: planId,
    ads: PLANS[planId].ads ? (ads.length ? ads : ["facebook"]) : [],
    ref: String(first(input.ref) ?? "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40),
  };
}

/* Reads an amount such as "349" or "349.50" and returns pence, or null.
   Used by the /pay page and checked again on the server. */
export function readPence(value) {
  const text = String(value ?? "").trim().replace(/^£/, "").replace(/,/g, "");
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(text)) return null;
  const pence = Math.round(Number(text) * 100);
  return pence >= CUSTOM_MIN * 100 && pence <= CUSTOM_MAX * 100 ? pence : null;
}

/* What the customer pays today, and every month after. */
export function getQuote({ plan, ads }) {
  const p = PLANS[plan];
  return {
    setup: p.setup,
    setupLabel: p.setupLabel,
    today: p.setup + PAGE_CARE,
    adsMonthly: ads.length * ADS_PER_PLATFORM,
    monthlyLater: PAGE_CARE + ads.length * ADS_PER_PLATFORM,
  };
}

/* Use this for every plan button: checkoutHref("consultations", "solo") */
export function checkoutHref(product, plan) {
  return `/checkout?product=${product}&plan=${plan}`;
}
