"use client";

import { useEffect, useState } from "react";
import Quotation from "./Quotation";
import { ADS_PER_PLATFORM, MIN_MONTHS, PAGE_CARE, PAYMENTS_LIVE, PLANS, PLATFORMS, PRODUCTS, getQuote } from "../api/quote/plans";

const BOOK_URL = "https://calendly.com/thesatishjassal/free-strategy-call-uk";

function Choice({ type = "radio", name, checked, onChange, title, text, price }) {
  return (
    <label className={`co-choice${checked ? " co-choice--on" : ""}`}>
      <input type={type} name={name} checked={checked} onChange={onChange} />
      <span className="co-choice__copy">
        <b>{title}</b>
        {text && <span>{text}</span>}
      </span>
      {price && <span className="co-choice__price">{price}</span>}
    </label>
  );
}

export default function CheckoutForm({ initial, cancelled }) {
  const [product, setProduct] = useState(initial.product);
  const [plan, setPlan] = useState(initial.plan);
  const [ads, setAds] = useState(initial.ads.length ? initial.ads : ["facebook"]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null); /* the finished quotation */
  const [details, setDetails] = useState({}); /* keeps typed details when they go back */

  const activeAds = PLANS[plan].ads ? ads : [];
  const quote = getQuote({ plan, ads: activeAds });

  /* keep the link in step with the choices, so it can be copied and shared */
  useEffect(() => {
    const q = new URLSearchParams({ product, plan });
    if (activeAds.length) q.set("ads", activeAds.join(","));
    if (initial.ref) q.set("ref", initial.ref);
    window.history.replaceState(window.history.state, "", `/checkout?${q.toString().replace(/%2C/g, ",")}`);
  }, [product, plan, activeAds.join(","), initial.ref]); // eslint-disable-line react-hooks/exhaustive-deps

  /* the browser's Back button can restore the page mid-submit */
  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  const toggleAds = (id) =>
    setAds((now) => {
      const next = now.includes(id) ? now.filter((x) => x !== id) : [...now, id];
      return next.length ? next : now; /* at least one platform */
    });

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch(PAYMENTS_LIVE ? "/api/checkout" : "/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product,
          plan,
          ads: activeAds.join(","),
          ref: initial.ref,
          name: form.get("name"),
          email: form.get("email"),
          website: form.get("website"),
          phone: form.get("phone"),
          company: form.get("company"),
          agreed: form.get("agreed") === "on",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !(data.url || data.number)) throw new Error(data.error || "Something went wrong. Please try again.");
      if (data.number) {
        setDetails(Object.fromEntries(form));
        setResult(data);
        setBusy(false);
        window.scrollTo(0, 0);
        return;
      }
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof TypeError ? "Check your connection and try again." : err.message);
      setBusy(false);
    }
  }

  if (result) return <Quotation data={result} onEdit={() => setResult(null)} />;

  return (
    <form className="co__in" onSubmit={submit}>
      <div className="co__main">
        <a className="co__back" href={PRODUCTS[product].page}>← Back to plan details</a>
        <h1 className="co__title">{PAYMENTS_LIVE ? "Checkout" : "Get your quotation"}</h1>
        {!PAYMENTS_LIVE && <p className="co__lead">Choose what you need and see your price straight away. No payment is taken.</p>}
        {cancelled && <p className="co__info" role="status">You haven't been charged. Your choices are still here.</p>}

        <fieldset className="co-set">
          <legend>1. What do you want to sell{plan === "complete" ? " first" : ""}?</legend>
          <div className="co-grid">
            {Object.entries(PRODUCTS).map(([id, p]) => (
              <Choice key={id} name="product" checked={product === id} onChange={() => setProduct(id)} title={p.name} text={p.text} />
            ))}
          </div>
          {plan === "complete" && <p className="co__hint">Complete includes all 3 pages. We'll build this one first.</p>}
        </fieldset>

        <fieldset className="co-set">
          <legend>2. Choose your plan</legend>
          <div className="co-stack">
            {Object.entries(PLANS).map(([id, p]) => (
              <Choice
                key={id} name="plan" checked={plan === id} onChange={() => setPlan(id)} title={p.name} text={p.text}
                price={p.setup ? `£${p.setup} once + monthly` : `£${PAGE_CARE} a month`}
              />
            ))}
          </div>
        </fieldset>

        {PLANS[plan].ads && (
          <fieldset className="co-set">
            <legend>3. Which ads should we run?</legend>
            <div className="co-stack">
              {Object.entries(PLATFORMS).map(([id, name]) => (
                <Choice key={id} type="checkbox" name="ads" checked={ads.includes(id)} onChange={() => toggleAds(id)} title={name} price={`£${ADS_PER_PLATFORM} a month`} />
              ))}
            </div>
            <p className="co__hint">Your ad budget is separate. You pay Facebook or Google directly.</p>
          </fieldset>
        )}

        <fieldset className="co-set">
          <legend>{PLANS[plan].ads ? "4" : "3"}. Your details</legend>
          <label className="co-field">Your name<input name="name" autoComplete="name" defaultValue={details.name} maxLength={100} required /></label>
          <label className="co-field">Email<input name="email" type="email" autoComplete="email" defaultValue={details.email} maxLength={200} required /></label>
          <label className="co-field">Website or Instagram (optional)<input name="website" defaultValue={details.website} maxLength={200} /></label>
          {!PAYMENTS_LIVE && (
            <>
              <label className="co-field">WhatsApp or phone (optional)<input name="phone" type="tel" autoComplete="tel" defaultValue={details.phone} maxLength={40} /></label>
              {/* hidden from people, catches bots */}
              <div className="co-hp" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
            </>
          )}
        </fieldset>
      </div>

      <aside className="co-sum" aria-label="Order summary">
        <h2 className="co-sum__title">{PAYMENTS_LIVE ? "Your order" : "Your price"}</h2>
        <p className="co-sum__plan">{PLANS[plan].name} · {plan === "complete" ? "All 3 pages" : PRODUCTS[product].name}</p>
        <dl className="co-sum__list">
          {quote.setup > 0 && <div><dt>{quote.setupLabel} (one-time)</dt><dd>£{quote.setup}</dd></div>}
          <div><dt>Page care (first month)</dt><dd>£{PAGE_CARE}</dd></div>
        </dl>
        <p className="co-sum__total" aria-live="polite"><span>{PAYMENTS_LIVE ? "Pay today" : "First bill"}</span><b>£{quote.today}</b></p>

        <div className="co-sum__next">
          <p><b>Then every month</b></p>
          <p>£{PAGE_CARE} for page care</p>
          {quote.adsMonthly > 0 && (
            <p>+ £{quote.adsMonthly} for ads management once your ads are live, so <b>£{quote.monthlyLater}</b> a month in total</p>
          )}
          <p className="co-sum__small">{MIN_MONTHS}-month minimum, then month to month.</p>
        </div>

        {PAYMENTS_LIVE && <label className="co-agree">
          <input type="checkbox" name="agreed" required />
          <span>
            I agree to the <a href="/terms" target="_blank" rel="noopener noreferrer">Terms</a>, the {MIN_MONTHS}-month minimum and the monthly payments shown above
            {quote.adsMonthly > 0 ? ", including ads management once my ads are live" : ""}.
          </span>
        </label>}

        {error && <p className="co__error" role="alert">{error} <a href={BOOK_URL} target="_blank" rel="noopener noreferrer">Or book a free call</a></p>}

        <button className="co-pay" type="submit" disabled={busy}>{busy ? "One moment…" : PAYMENTS_LIVE ? `Continue to pay £${quote.today}` : "Get my quotation"}</button>
        <p className="co-sum__small co-sum__center">{PAYMENTS_LIVE
            ? "You pay on Stripe's secure page. We never see your card number."
            : <>No payment now. We use your details only to reply about your quotation. <a href="/privacy">Privacy</a></>}</p>
        <a className="co-call" href={BOOK_URL} target="_blank" rel="noopener noreferrer">Not sure? Book a free call first</a>
      </aside>
    </form>
  );
}
