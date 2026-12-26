/* ------------------------------------------------------------------ */
import { MONTHLY_PRICE, OFFER } from "../lib/offer-config";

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

export const BUY = {
  label: "Book a free audit",
  step: ["Book a free audit", "We'll review your offer and confirm the right scope and next steps before you commit."],
  faq: ["How do I get started?", "Book a free audit and we'll review your offer, explain the monthly plan and confirm what is included. There is no obligation."],
  final: "Book your free audit",
};

/* ------------------------------------------------------------------ */
/* CHECKOUT PRICES: the only place the amounts charged are set.        */
/* The page shows them and the server charges them, so they can never  */
/* disagree. If you change a price here, also change the plan cards    */
/* and FAQ on the three product pages.                                 */
/* Amounts are whole pounds.                                           */
/* ------------------------------------------------------------------ */
export const PAGE_CARE = MONTHLY_PRICE;
export const ADS_PER_PLATFORM = 0;
export const MIN_MONTHS = OFFER.minimumMonths;

export const PRODUCTS = {
  consultations: { name: "Consultations", text: "Clients book and pay you online", page: "/sell-consultations" },
  products: { name: "Digital products", text: "Sell plans, ebooks and recipe books", page: "/sell-fitness-products" },
  programmes: { name: "Programmes", text: "Sell your coaching programme", page: "/sell-fitness-programmes" },
};

export const PLANS = {
  solo: { name: "Solo", text: "Your page, built and looked after", setup: 0, ads: false },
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
    adsMonthly: 0,
    monthlyLater: PAGE_CARE,
  };
}

/* Use this for every plan button: checkoutHref("consultations", "solo") */
export function checkoutHref(product, plan) {
  return `/checkout?product=${product}&plan=${plan}`;
}
