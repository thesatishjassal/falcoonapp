"use client";

import { useEffect, useState } from "react";
import PayModal from "../checkout/PayModal";
import { CUSTOM_MAX, CUSTOM_MIN, readPence } from "../checkout/plans";

const money = (pence) =>
  `£${(pence / 100).toLocaleString("en-GB", { minimumFractionDigits: pence % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;

export default function PayForm({
  amount: startAmount,
  reference,
  cancelled,
  canPay,
  publishableKey,
}) {
  const [amount, setAmount] = useState(startAmount);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [payment, setPayment] = useState(null); /* open in the modal */
  const [paid, setPaid] = useState(null); /* finished */
  const pence = readPence(amount);

  /* the browser's Back button can restore the page mid-submit */
  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (!pence) {
      setError(
        `Please enter an amount from £${CUSTOM_MIN} to £${CUSTOM_MAX.toLocaleString("en-GB")}, for example 349 or 349.50.`,
      );
      return;
    }
    const form = new FormData(e.currentTarget);
    setBusy(true);
    try {
      const res = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          reference: form.get("reference"),
          name: form.get("name"),
          email: form.get("email"),
        }),
      });
      const data = (await res.json().catch(() => null)) || {};
      if (res.ok && data.clientSecret) {
        setPayment(data);
        setBusy(false);
        return;
      }
      if (!res.ok || !data.url)
        throw new Error(
          data.error || "We couldn't open the payment page. Please try again.",
        );
      window.location.assign(data.url);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Check your connection and try again."
          : err.message,
      );
      setBusy(false);
    }
  }

  if (paid) {
    return (
      <div className="co-done">
        <h1 className="co__title">Payment received</h1>
        <p>
          Thank you, {paid.name}. We've got your payment and will match it to
          your quotation or invoice.
        </p>
        <dl className="co-sum__list">
          <div>
            <dt>Amount paid</dt>
            <dd>{money(paid.pence)}</dd>
          </div>
          <div>
            <dt>For</dt>
            <dd>{paid.reference}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>
              {new Date(paid.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </dd>
          </div>
        </dl>
        <p className="co__hint">
          Questions? Email{" "}
          <a href="mailto:hoshima@falcoon.in">hoshima@falcoon.in</a>.
        </p>
      </div>
    );
  }

  return (
    <>
      {payment && (
        <PayModal
          payment={payment}
          publishableKey={publishableKey}
          title={`Pay ${money(payment.order.pence)}`}
          thanks={`Your ${money(payment.order.pence)} payment went through.`}
          nextLabel="See my payment details"
          onClose={() => setPayment(null)}
          onDone={() => {
            setPaid(payment.order);
            setPayment(null);
            window.scrollTo(0, 0);
          }}
        />
      )}
      <form className="co-one" onSubmit={submit}>
        <h1 className="co__title">Make a payment</h1>
        <p className="co__lead">
          Pay an amount you've agreed with Falcoon. This is a one-time payment.
        </p>
        {cancelled && (
          <p className="co__info" role="status">
            You haven't been charged. You can try again below.
          </p>
        )}

        {canPay ? (
          <div className="co-sum">
            <label className="co-field">
              Amount
              <span className="co-money">
                <input
                  name="amount"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  maxLength={10}
                  required
                />
              </span>
            </label>
            <label className="co-field">
              What is it for?
              <input
                name="reference"
                defaultValue={reference}
                placeholder="Quotation or invoice number"
                maxLength={80}
                required
              />
            </label>
            <label className="co-field">
              Your name
              <input name="name" autoComplete="name" maxLength={100} required />
            </label>
            <label className="co-field">
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                maxLength={200}
                required
              />
            </label>

            {error && (
              <p className="co__error" role="alert">
                {error}
              </p>
            )}

            <button className="co-pay" type="submit" disabled={busy}>
              {busy
                ? "One moment…"
                : pence
                  ? `Pay ${money(pence)} by card`
                  : "Pay by card"}
            </button>
            <p className="co-sum__small co-sum__center">
              Secure card payment by Stripe. We never see your card number.
            </p>
          </div>
        ) : (
          <p className="co__info">
            Card payments aren't open yet. Email{" "}
            <a href="mailto:hoshima@falcoon.in">hoshima@falcoon.in</a> and we'll
            send you another way to pay.
          </p>
        )}
      </form>
    </>
  );
}
