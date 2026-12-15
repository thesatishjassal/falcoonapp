// Save as: src/app/checkout/thank-you/page.jsx
// Stripe sends the buyer here after payment. We check with Stripe that it was paid.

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
  const { session_id: sessionId } = await searchParams;
  const paid = await isPaid(sessionId);

  return (
    <main className="sco">
      <header className="sco-top">
        <div className="sco-top__inner">
          <h1 className="sco-top__title">{paid ? "Payment received" : "Payment not confirmed"}</h1>
          <p className="sco-top__summary">
            {paid
              ? "Thank you. Next, we will send you one short form about your business, then start your build."
              : "We could not confirm this payment. Message us before you try again, so you are not charged twice."}
          </p>
        </div>
      </header>
      <div className="sco-body">
        <a className="sco-button" href={WHATSAPP_LINK}>Message us on WhatsApp</a>
      </div>
    </main>
  );
}
