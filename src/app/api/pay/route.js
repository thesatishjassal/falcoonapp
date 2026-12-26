import {
  CUSTOM_MAX,
  CUSTOM_MIN,
  PAYMENTS_LIVE,
  readPence,
} from "../../checkout/plans";
import { startPayment, stripeReady } from "../../checkout/stripe";

/* One-time payment for an agreed amount. The customer types the amount, so
   always compare it with the quotation or invoice before you start work. */
const clean = (v, max) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
const fail = (error, status) => Response.json({ error }, { status });

export async function POST(request) {
  if (!PAYMENTS_LIVE || !stripeReady())
    return fail(
      "Card payments aren't open yet. Please email hoshima@falcoon.in.",
      503,
    );

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object")
    return fail(
      "Something went wrong. Please refresh the page and try again.",
      400,
    );

  const pence = readPence(body.amount);
  const reference = clean(body.reference, 80);
  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  if (!pence)
    return fail(
      `Please enter an amount from £${CUSTOM_MIN} to £${CUSTOM_MAX.toLocaleString("en-GB")}.`,
      400,
    );
  if (!reference) return fail("Please say what the payment is for.", 400);
  if (!name) return fail("Please add your name.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return fail("Please check your email address.", 400);

  const p = new URLSearchParams({
    mode: "payment",
    customer_email: email,
    customer_creation: "always",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "gbp",
    "line_items[0][price_data][unit_amount]": String(pence),
    "line_items[0][price_data][product_data][name]": `Falcoon payment: ${reference}`,
    "payment_intent_data[description]": `Falcoon payment: ${reference}`,
  });
  for (const [k, v] of Object.entries({ kind: "custom", reference, name })) {
    p.set(`metadata[${k}]`, v);
    p.set(`payment_intent_data[metadata][${k}]`, v);
  }

  const back = new URLSearchParams({
    amount: (pence / 100).toFixed(2),
    for: reference,
    cancelled: "1",
  });
  const payment = await startPayment(p, `/pay?${back}`);
  if (payment.error) return fail(payment.error, 502);
  return Response.json({
    ...payment,
    order: { pence, reference, name, date: new Date().toISOString() },
  });
}
