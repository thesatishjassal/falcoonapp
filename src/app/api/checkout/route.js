// Save as: src/app/api/checkout/route.js
// Opens the payment page for the chosen plan: card (Stripe), PayPal or WhatsApp order.
// The price always comes from products.js, so a buyer cannot change it.

import Stripe from "stripe";
import { PRODUCTS, WHATSAPP_LINK } from "../../checkout/[product]/products";
// PayPal page built from one account ID. No API key needed.
function payPalUrl({ slug, product, plan, site, back }) {
  const fields = {
    business: process.env.PAYPAL_ID,
    item_name: `${product.name}: ${plan.name}`,
    item_number: `${slug}/${plan.id}`,
    currency_code: "GBP",
    no_shipping: "1",
    return: `${site}/checkout/thank-you?via=paypal`,
    cancel_return: back,
  };
  if (plan.monthly) {
    Object.assign(fields, { cmd: "_xclick-subscriptions", a3: plan.monthly, p3: "1", t3: "M", src: "1", no_note: "1" });
    // First month also includes the one-time amount
    if (plan.upfront) Object.assign(fields, { a1: plan.upfront + plan.monthly, p1: "1", t1: "M" });
  } else {
    Object.assign(fields, { cmd: "_xclick", amount: plan.upfront });
  }
  return `https://www.paypal.com/cgi-bin/webscr?${new URLSearchParams(fields)}`;
}

export async function POST(request) {
  const form = await request.formData();
  const slug = String(form.get("product"));
  const product = Object.hasOwn(PRODUCTS, slug) ? PRODUCTS[slug] : null;
  const plan = product?.plans.find((p) => p.id === form.get("plan"));
  if (!plan) return new Response("Plan not found", { status: 404 });

  const site = process.env.SITE_URL || new URL(request.url).origin;
  const back = `${site}/checkout/${slug}?plan=${plan.id}`;

  const method = form.get("method");

  if (method === "whatsapp") {
    const text = `Hi Falcoon, I want to buy ${product.name}: ${plan.name}. Due today: £${plan.upfront + plan.monthly}. Please send me the payment link.`;
    return Response.redirect(`${WHATSAPP_LINK}?text=${encodeURIComponent(text)}`, 303);
  }

  if (method === "paypal") {
    if (plan.paypal) return Response.redirect(plan.paypal, 303);
    if (!process.env.PAYPAL_ID) return Response.redirect(`${back}&error=1`, 303);
    return Response.redirect(payPalUrl({ slug, product, plan, site, back }), 303);
  }

  // Card payment with Stripe
  const line = (name, pounds, monthly) => ({
    quantity: 1,
    price_data: {
      currency: "gbp",
      unit_amount: Math.round(pounds * 100), // Stripe counts in pence
      product_data: { name },
      ...(monthly && { recurring: { interval: "month" } }),
    },
  });

  const items = [];
  if (plan.upfront) items.push(line(`${product.name}: ${plan.name}`, plan.upfront, false));
  if (plan.monthly) items.push(line(`${product.name}: ${plan.name}, monthly`, plan.monthly, true));

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create({
      mode: plan.monthly ? "subscription" : "payment",
      line_items: items,
      billing_address_collection: "required",
      phone_number_collection: { enabled: true },
      metadata: { product: slug, plan: plan.id },
      success_url: `${site}/checkout/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: back,
    });
    return Response.redirect(session.url, 303);
  } catch (error) {
    console.error("Stripe checkout failed:", error.message);
    return Response.redirect(`${back}&error=1`, 303);
  }
}
