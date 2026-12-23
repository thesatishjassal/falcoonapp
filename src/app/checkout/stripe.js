/* SERVER ONLY. Everything that talks to Stripe. Never import this in a
   "use client" file, because it reads your secret key.

   Environment variables:
   STRIPE_SECRET_KEY       sk_test_… while testing, sk_live_… when live
   STRIPE_PUBLISHABLE_KEY  pk_test_… or pk_live_…, from the same mode.
                           With it, payment opens in a modal on your page.
                           Without it, customers go to Stripe's own page.
   NEXT_PUBLIC_SITE_URL    optional. Defaults to https://www.falcoon.in
   STRIPE_TAX              optional. "true" only once Falcoon is VAT registered
                           and Stripe Tax is set up */

/* Fixed on purpose: Stripe renames things between versions. If you change it,
   change the script address in PayModal.jsx to the same release name. */
const VERSION = "2026-03-25.dahlia";
const API = "https://api.stripe.com/v1/checkout/sessions";
const DEV = process.env.NODE_ENV !== "production";

export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.falcoon.in").replace(/\/$/, "");
const secretKey = () => (process.env.STRIPE_SECRET_KEY || "").trim();
export const publishableKey = () => (process.env.STRIPE_PUBLISHABLE_KEY || "").trim();
export const stripeReady = () => Boolean(secretKey());

const headers = () => ({ Authorization: `Bearer ${secretKey()}`, "Stripe-Version": VERSION });

/* Spots the usual key mistakes and says so in plain words. */
function keyProblem() {
  const sk = secretKey();
  const pk = publishableKey();
  if (!/^(sk|rk)_(test|live)_/.test(sk)) return "STRIPE_SECRET_KEY should start with sk_test_ or sk_live_.";
  if (pk && !/^pk_(test|live)_/.test(pk)) return "STRIPE_PUBLISHABLE_KEY should start with pk_test_ or pk_live_.";
  if (pk && pk.split("_")[1] !== sk.split("_")[1]) return "One Stripe key is a test key and the other is live. Use two from the same mode.";
  return "";
}

/* Starts a payment. Returns { id, clientSecret } for the modal, { url } for
   Stripe's own page, or { error }. While you are testing, the error includes
   Stripe's reason. Customers on the live site only see the plain sentence. */
export async function startPayment(params, cancelPath) {
  const sorry = "We couldn't open the payment. Please try again.";
  const failed = (reason) => {
    console.error("Stripe payment could not start:", reason);
    return { error: DEV ? `${sorry} (Only you see this while testing: ${reason})` : sorry };
  };

  const problem = keyProblem();
  if (problem) return failed(problem);

  const p = new URLSearchParams(params);
  p.set("billing_address_collection", "required"); /* needed for payments taken from India */
  if (process.env.STRIPE_TAX === "true") p.set("automatic_tax[enabled]", "true");
  if (publishableKey()) {
    p.set("ui_mode", "embedded_page");
    p.set("redirect_on_completion", "never");
  } else {
    p.set("success_url", `${SITE}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
    p.set("cancel_url", `${SITE}${cancelPath}`);
  }

  try {
    const res = await fetch(API, {
      method: "POST",
      headers: { ...headers(), "Content-Type": "application/x-www-form-urlencoded" },
      body: p.toString(),
      cache: "no-store",
    });
    const session = await res.json();
    if (!res.ok) return failed(session?.error?.message || `Stripe answered ${res.status}.`);
    if (session.client_secret && publishableKey()) return { id: session.id, clientSecret: session.client_secret };
    if (session.url) return { url: session.url };
    return failed("Stripe sent back no payment form.");
  } catch (err) {
    return failed(`Could not reach Stripe: ${err.message}`);
  }
}

/* Asks Stripe whether a payment is really complete.
   Returns false, "plan" or "custom". */
export async function getPaid(id) {
  if (!stripeReady() || typeof id !== "string" || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(id)) return false;
  try {
    const res = await fetch(`${API}/${id}`, { headers: headers(), cache: "no-store" });
    if (!res.ok) return false;
    const session = await res.json();
    if (session.status !== "complete" || session.payment_status !== "paid") return false;
    return session.metadata?.kind === "custom" ? "custom" : "plan";
  } catch {
    return false;
  }
}
