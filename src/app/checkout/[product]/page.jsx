// Save as: src/app/checkout/[product]/page.jsx
// One page for every product and plan, for example:
// /checkout/sell-consultations?plan=launch-care

import Link from "next/link";
import { notFound } from "next/navigation";
import { CALL_LINK, PRODUCTS, WHATSAPP_LINK } from "./products";
import PayButton from "./PayButton";
import "./checkout.css";

const gbp = (amount) => `£${amount.toLocaleString("en-GB")}`;

const planPrice = (plan) =>
  plan.upfront ? gbp(plan.upfront) : `${gbp(plan.monthly)}/month`;

const planTerms = (plan) => {
  if (!plan.monthly) return "One-time payment";
  const term = plan.minMonths ? `, ${plan.minMonths}-month minimum` : "";
  return plan.upfront ? `plus ${gbp(plan.monthly)}/month${term}` : `£0 setup${term}`;
};

export async function generateMetadata({ params }) {
  const { product } = await params;
  if (!Object.hasOwn(PRODUCTS, product)) return {};
  return { title: `Checkout: ${PRODUCTS[product].name}`, robots: { index: false } };
}

export default async function CheckoutPage({ params, searchParams }) {
  const { product: slug } = await params;
  const { plan: planId, error } = await searchParams;
  if (!Object.hasOwn(PRODUCTS, slug)) notFound();

  const product = PRODUCTS[slug];
  const plan =
    product.plans.find((p) => p.id === planId) ??
    product.plans.find((p) => p.id === product.defaultPlan) ??
    product.plans[0];

  const today = plan.upfront + plan.monthly;
  const minimum = plan.upfront + plan.monthly * (plan.minMonths ?? 0);

  // Which payment methods are connected (see .env.local)
  const hasCard = Boolean(process.env.STRIPE_SECRET_KEY);
  const hasPayPal = Boolean(process.env.PAYPAL_ID || plan.paypal);
  const method = hasCard ? "card" : hasPayPal ? "paypal" : "whatsapp";
  const button = { slug, planId: plan.id };

  return (
    <main className="sco">
      <header className="sco-top">
        <div className="sco-top__inner">
          <Link className="sco-top__back" href={`/${slug}`}>
            Back to details
          </Link>
          <h1 className="sco-top__title">{product.name}</h1>
          <p className="sco-top__summary">{product.summary}</p>
        </div>
      </header>

      <div className="sco-body">
        <div className="sco-main">
          <section aria-labelledby="sco-plans">
            <h2 id="sco-plans" className="sco-heading">Choose your plan</h2>
            <div className="sco-plans">
              {product.plans.map((p) => {
                const active = p.id === plan.id;
                return (
                  <Link
                    key={p.id}
                    href={`/checkout/${slug}?plan=${p.id}`}
                    replace
                    scroll={false}
                    aria-current={active ? "true" : undefined}
                    className={`sco-plan${active ? " sco-plan--active" : ""}`}
                  >
                    <span className="sco-plan__mark" aria-hidden="true" />
                    <span className="sco-plan__text">
                      <span className="sco-plan__name">{p.name}</span>
                      {p.badge && <span className="sco-plan__badge">{p.badge}</span>}
                    </span>
                    <span className="sco-plan__cost">
                      <span className="sco-plan__price">{planPrice(p)}</span>
                      <span className="sco-plan__terms">{planTerms(p)}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="sco-includes">
            <h2 id="sco-includes" className="sco-heading">What you get with {plan.name}</h2>
            <ul className="sco-includes">
              {plan.features.map((feature) => (
                <li key={feature} className="sco-includes__item">{feature}</li>
              ))}
            </ul>
            {plan.note && <p className="sco-note">{plan.note}</p>}
          </section>

          <section aria-labelledby="sco-next">
            <h2 id="sco-next" className="sco-heading">After you pay</h2>
            <ol className="sco-next">
              <li className="sco-next__item">You fill in one short form about your business.</li>
              <li className="sco-next__item">We build everything and send you a preview.</li>
              <li className="sco-next__item">You approve it and go live.</li>
            </ol>
          </section>
        </div>

        <aside className="sco-order" aria-labelledby="sco-order">
          <h2 id="sco-order" className="sco-order__title">Your order</h2>
          <dl className="sco-order__lines">
            {plan.upfront > 0 && (
              <div className="sco-order__line">
                <dt>{plan.name}, one-time</dt>
                <dd>{gbp(plan.upfront)}</dd>
              </div>
            )}
            {plan.monthly > 0 && (
              <div className="sco-order__line">
                <dt>{plan.upfront ? "Care, first month" : `${plan.name}, first month`}</dt>
                <dd>{gbp(plan.monthly)}</dd>
              </div>
            )}
            <div className="sco-order__line sco-order__line--total">
              <dt>Due today</dt>
              <dd className="sco-order__total">{gbp(today)}</dd>
            </div>
          </dl>

          {(plan.monthly > 0 || product.priceNote) && (
            <p className="sco-order__terms">
              {plan.monthly > 0 && `Then ${gbp(plan.monthly)} a month. `}
              {plan.monthly > 0 && plan.minMonths
                ? `Minimum ${plan.minMonths} months, ${gbp(minimum)} in total. Cancel any time after that. `
                : null}
              {product.priceNote}
            </p>
          )}

          <div className="sco-order__actions">
            {hasCard && (
              <PayButton {...button} method="card">Pay {gbp(today)} by card</PayButton>
            )}
            {hasPayPal && (
              <PayButton {...button} method="paypal" outline={hasCard}>
                Pay {gbp(today)} with PayPal
              </PayButton>
            )}
            {method === "whatsapp" && (
              <PayButton {...button} method="whatsapp">Buy now for {gbp(today)}</PayButton>
            )}
          </div>
          {error && (
            <p className="sco-order__error" role="alert">
              The payment page did not open and you have not been charged. Try again, or
              message us on WhatsApp.
            </p>
          )}
          <p className="sco-order__safe">
            {method === "whatsapp"
              ? "Your order opens in WhatsApp. Send it and we reply with a secure payment link."
              : "You pay on the payment provider's secure page. We never see your card details."}
          </p>

          <p className="sco-order__help">
            Not sure yet? <a href={WHATSAPP_LINK}>Ask on WhatsApp</a>
            {" or "}
            <a href={CALL_LINK}>book a free call</a>.
          </p>
          <p className="sco-order__legal">
            By ordering you agree to our <Link href="/terms">Terms</Link> and{" "}
            <Link href="/privacy">Privacy policy</Link>.
          </p>
        </aside>
      </div>

      <div className="sco-bar">
        <p className="sco-bar__price">
          <span className="sco-bar__label">Due today</span> {gbp(today)}
        </p>
        <PayButton {...button} method={method}>
          {method === "whatsapp" ? "Buy now" : "Pay now"}
        </PayButton>
      </div>
    </main>
  );
}
