import { randomInt } from "node:crypto";
import { MIN_MONTHS, PAGE_CARE, PAYMENTS_LIVE, PLANS, PLATFORMS, PRODUCTS, getQuote, readChoice } from "../../checkout/plans";
import { startPayment, stripeReady } from "../../checkout/stripe";

/* Starts the card payment for a plan. Prices come from plans.js on the server.
   Amounts sent by a browser are ignored. Stripe settings are in checkout/stripe.js. */
const clean = (v, max) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const fail = (error, status) => Response.json({ error }, { status });

function quoteNumber(now) {
  const set = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const tail = Array.from({ length: 4 }, () => set[randomInt(set.length)]).join("");
  return `FQ-${now.toISOString().slice(0, 10).replace(/-/g, "")}-${tail}`;
}

export async function POST(request) {
  if (!PAYMENTS_LIVE || !stripeReady()) return fail("Card payment isn't open yet. Please get a quotation instead.", 503);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Something went wrong. Please refresh the page and try again.", 400);

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const website = clean(body.website, 200);
  const phone = clean(body.phone, 40);
  if (!name) return fail("Please add your name.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please check your email address.", 400);
  if (body.agreed !== true) return fail("Please tick the box to agree before you pay.", 400);
  /* never quietly change what someone is buying */
  if (!Object.hasOwn(PRODUCTS, body.product) || !Object.hasOwn(PLANS, body.plan)) return fail("Please choose a plan.", 400);

  const now = new Date();
  const number = quoteNumber(now);
  const choice = readChoice(body);
  const quote = getQuote(choice);
  const planName = `Falcoon ${PLANS[choice.plan].name}`;
  const adsNames = choice.ads.map((id) => PLATFORMS[id]).join(" and ");

  const p = new URLSearchParams({ mode: "subscription", customer_email: email });
  const addLine = (i, label, pounds, monthly) => {
    p.set(`line_items[${i}][quantity]`, "1");
    p.set(`line_items[${i}][price_data][currency]`, "gbp");
    p.set(`line_items[${i}][price_data][unit_amount]`, String(pounds * 100));
    p.set(`line_items[${i}][price_data][product_data][name]`, label);
    if (monthly) p.set(`line_items[${i}][price_data][recurring][interval]`, "month");
  };
  addLine(0, `${planName}: page care`, PAGE_CARE, true);
  if (quote.setup) addLine(1, `${planName}: ${quote.setupLabel} (one-time)`, quote.setup, false);

  p.set(
    "custom_text[submit][message]",
    `${MIN_MONTHS}-month minimum, then month to month.` +
      (quote.adsMonthly ? ` Ads management (${adsNames}) adds £${quote.adsMonthly} a month once your ads are live.` : "")
  );
  p.set("subscription_data[description]", `${planName}, quotation ${number}`);

  /* shown on the payment and the subscription in your Stripe dashboard */
  const details = {
    kind: "plan",
    quotation: number,
    product: choice.product,
    plan: choice.plan,
    ads: choice.ads.join(","),
    ads_monthly_when_live: String(quote.adsMonthly),
    name,
    website,
    phone,
    ref: choice.ref,
    agreed_to_terms_at: now.toISOString(),
  };
  for (const [k, v] of Object.entries(details)) {
    if (!v) continue;
    p.set(`metadata[${k}]`, v);
    p.set(`subscription_data[metadata][${k}]`, v);
  }

  const back = new URLSearchParams({ product: choice.product, plan: choice.plan, cancelled: "1" });
  if (choice.ads.length) back.set("ads", choice.ads.join(","));
  if (choice.ref) back.set("ref", choice.ref);

  const payment = await startPayment(p, `/checkout?${back}`);
  if (payment.error) return fail(payment.error, 502);
  return Response.json({ ...payment, order: { number, date: now.toISOString(), choice, name, email, website } });
}
