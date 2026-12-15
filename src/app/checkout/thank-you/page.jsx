// Save as: src/app/checkout/thank-you/page.jsx
// Buyers land here after payment. Card payments are checked with Stripe.
// PayPal payments are not checked here: confirm them in your PayPal account.

import Stripe from "stripe";
import { WHATSAPP_LINK } from "../[product]/products";
import "../[product]/checkout.css";

export const metadata = { title: "Thank you", robots: { index: false } };

async function isPaid(sessionId) {
  if (typeof sessionId !== "string" || !process.env.STRIPE_SECRET_KEY) return false;
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid";
  } catch {
    return false;
  }
}

export default async function ThankYouPage({ searchParams }) {
  const { session_id: sessionId, via } = await searchParams;

  let title = "Payment not confirmed";
  let text = "We could not confirm this payment. Message us before you try again, so you are not charged twice.";
  if (via === "paypal") {
    title = "Thank you";
    text = "Once we see your payment in PayPal, we will send you one short form about your business, then start your build.";
  } else if (await isPaid(sessionId)) {
    title = "Payment received";
    text = "Thank you. Next, we will send you one short form about your business, then start your build.";
  }

  return (
    <main className="sco">
      <header className="sco-top">
        <div className="sco-top__inner">
          <h1 className="sco-top__title">{title}</h1>
          <p className="sco-top__summary">
            {text}
          </p>
        </div>
      </header>
      <div className="sco-body">
        <a className="sco-button" href={WHATSAPP_LINK}>Message us on WhatsApp</a>
      </div>
    </main>
  );
}
