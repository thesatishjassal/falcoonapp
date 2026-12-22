import { MIN_MONTHS, PAGE_CARE, PAYMENTS_LIVE, PLANS, PLATFORMS, PRODUCTS, getQuote, readChoice } from "../../checkout/plans";
/* Creates a Stripe Checkout session and returns its address.
   Prices come from plans.js on the server. Amounts sent by a browser are ignored.

   Environment variables:
   STRIPE_SECRET_KEY     required. sk_test_… while testing, sk_live_… when live
   NEXT_PUBLIC_SITE_URL  optional. Defaults to https://www.falcoon.in
   STRIPE_TAX            optional. Set to "true" only once Falcoon is VAT registered
                         and Stripe Tax is set up */
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.falcoon.in").replace(/\/$/, "");

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (error, status) => Response.json({ error }, { status });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail("Something went wrong. Please refresh the page and try again.", 400);
  }
  if (!body || typeof body !== "object") return fail("Something went wrong. Please refresh the page and try again.", 400);

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const website = clean(body.website, 200);
  if (!name) return fail("Please add your name.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please check your email address.", 400);
  if (body.agreed !== true) return fail("Please agree to the terms to continue.", 400);

  /* never quietly change what someone is buying */
  if (!Object.hasOwn(PRODUCTS, body.product) || !Object.hasOwn(PLANS, body.plan)) return fail("Please choose a plan.", 400);

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    console.error("Checkout: STRIPE_SECRET_KEY is not set");
    return fail("Online payment isn't available right now.", 503);
  }

  const choice = readChoice(body);
  const quote = getQuote(choice);
  const planName = `Falcoon ${PLANS[choice.plan].name}`;
  const adsNames = choice.ads.map((id) => PLATFORMS[id]).join(" and ");

  const p = new URLSearchParams();
  p.set("mode", "subscription");
  p.set("customer_email", email);
  p.set("billing_address_collection", "required"); /* Stripe needs this for payments taken from India */
  p.set("success_url", `${SITE}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);

  const back = new URLSearchParams({ product: choice.product, plan: choice.plan, cancelled: "1" });
  if (choice.ads.length) back.set("ads", choice.ads.join(","));
  if (choice.ref) back.set("ref", choice.ref);
  p.set("cancel_url", `${SITE}/checkout?${back}`);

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

  if (process.env.STRIPE_TAX === "true") {
    p.set("automatic_tax[enabled]", "true");
    p.set("tax_id_collection[enabled]", "true");
  }

  /* shown on the payment and the subscription in your Stripe dashboard */
  const details = {
    product: choice.product,
    plan: choice.plan,
    ads: choice.ads.join(","),
    ads_monthly_when_live: String(quote.adsMonthly),
    name,
    website,
    ref: choice.ref,
    agreed_to_terms_at: new Date().toISOString(),
  };
  for (const [k, v] of Object.entries(details)) {
    if (!v) continue;
    p.set(`metadata[${k}]`, v);
    p.set(`subscription_data[metadata][${k}]`, v);
  }

  try {
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: p.toString(),
      cache: "no-store",
    });
    const session = await res.json();
    if (!res.ok || !session.url) {
      console.error("Checkout: Stripe refused the session:", session?.error?.message);
      return fail("We couldn't open the payment page. Please try again.", 502);
    }
    return Response.json({ url: session.url });
  } catch (err) {
    console.error("Checkout: could not reach Stripe:", err);
    return fail("We couldn't open the payment page. Please try again.", 502);
  }
}
