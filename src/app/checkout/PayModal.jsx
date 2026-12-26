"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/* Same release name as VERSION in stripe.js. Stripe asks sites to load this
   from their address, not to copy it. */
const STRIPE_JS = "https://js.stripe.com/dahlia/stripe.js";
const SECONDS = 5; /* how long the thank-you shows before it moves on */

let loading;
function loadStripe() {
  if (window.Stripe) return Promise.resolve(window.Stripe);
  loading ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = STRIPE_JS;
    s.onload = () =>
      window.Stripe
        ? resolve(window.Stripe)
        : reject(new Error("Stripe did not load"));
    s.onerror = () => {
      loading = undefined; /* so "try again" really tries again */
      s.remove();
      reject(new Error("Stripe did not load"));
    };
    document.head.append(s);
  });
  return loading;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* Stripe draws the card boxes itself (card numbers never touch our site).
   This makes them match .co-pm__field in the CSS. */
const CARD_LOOK = {
  theme: "stripe",
  labels: "above",
  variables: {
    fontFamily: "'DM Sans', system-ui, sans-serif",
    fontSizeBase: "16px",
    fontSizeSm: "14px",
    colorPrimary: "#96702f",
    colorText: "#241f1c",
    colorTextSecondary: "#665c52",
    colorTextPlaceholder: "#8a7f73",
    colorDanger: "#8a1c14",
    borderRadius: "8px",
    gridRowSpacing: "14px",
    gridColumnSpacing: "12px",
  },
  rules: {
    ".Label": { fontSize: "14px", fontWeight: "500", marginBottom: "6px" },
    ".Input": {
      border: "1px solid #9a8f82",
      boxShadow: "none",
      padding: "11px 12px",
      lineHeight: "20px",
    },
    ".Input:focus": {
      border: "1px solid #96702f",
      boxShadow: "0 0 0 3px rgba(150, 112, 47, .22)",
      outline: "none",
    },
    ".Input--invalid": { border: "1px solid #8a1c14", boxShadow: "none" },
  },
};
const CARD_FONTS = [
  {
    cssSrc:
      "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&display=swap",
  },
];

/* Small card form (email, card, name), then thank you, in one modal.
   payment = { id, clientSecret, note } from the server; note is optional small print
   onClose = closed without paying
   onDone  = paid, and the thank-you has been shown */
export default function PayModal({
  payment,
  publishableKey,
  title,
  thanks,
  nextLabel,
  onClose,
  onDone,
}) {
  const [stage, setStage] =
    useState("loading"); /* loading, card, checking, thanks, unsure, failed */
  const [left, setLeft] = useState(SECONDS);
  const [look, setLook] =
    useState(null); /* fonts and colours of the page behind */
  const [email, setEmail] = useState("");
  const [locked, setLocked] =
    useState(false); /* email already set by the server */
  const [bill, setBill] =
    useState(null); /* { today, monthly } as Stripe will charge it */
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const actions = useRef(null); /* Stripe's confirm() lives here */
  const finish = useRef(null);
  const box = useRef(null);
  const panel = useRef(null);
  const done = useRef(onDone);
  done.current = onDone;

  /* page behind: keep its look, stop it scrolling, give focus back at the end */
  useEffect(() => {
    const before = document.activeElement;
    const scroll = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setLook(document.querySelector(".co")?.className || "co");
    return () => {
      document.body.style.overflow = scroll;
      before?.focus?.();
    };
  }, []);

  useEffect(() => {
    if (look) panel.current?.focus();
  }, [look, stage === "thanks"]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Stripe's card boxes */
  useEffect(() => {
    if (!look) return;
    let gone = false;
    let card;

    const read = (session) => {
      setBill({
        today: session.total.total.amount,
        monthly:
          session.recurring?.interval === "month"
            ? session.recurring.dueNext?.total?.amount
            : null,
      });
    };

    finish.current = async () => {
      setStage("checking");
      for (let i = 0; i < 5 && !gone; i++) {
        const answer = await fetch(
          `/api/checkout/status?session_id=${payment.id}`,
        )
          .then((r) => r.json())
          .catch(() => null);
        if (gone) return;
        if (answer?.paid) return setStage("thanks");
        await wait(1200);
      }
      if (!gone) setStage("unsure");
    };

    (async () => {
      try {
        const Stripe = await loadStripe();
        if (gone) return;
        const checkout = Stripe(publishableKey).initCheckoutElementsSdk({
          clientSecret: payment.clientSecret,
          elementsOptions: {
            appearance: CARD_LOOK,
            fonts: CARD_FONTS,
            savedPaymentMethod: {
              enableSave: "never",
              enableRedisplay: "never",
            },
          },
        });
        checkout.on("change", (session) => !gone && read(session));

        card = checkout.createPaymentElement({
          layout: "tabs",
          fields: {
            billingDetails: {
              name: "always",
              email: "never",
              phone: "never",
              address: "if_required",
            },
          },
          wallets: { link: "never", applePay: "never", googlePay: "never" },
        });
        card.on(
          "ready",
          () => !gone && setStage((s) => (s === "loading" ? "card" : s)),
        );
        card.on("loaderror", ({ error: err }) => {
          console.error("Payment form:", err);
          if (!gone) setStage("failed");
        });
        card.mount(box.current);

        const loaded = await checkout.loadActions();
        if (gone) return;
        if (loaded.type === "error") throw new Error(loaded.error.message);
        actions.current = loaded.actions;
        const session = loaded.actions.getSession();
        read(session);
        if (session.email) {
          setEmail(session.email);
          setLocked(true);
        }
      } catch (err) {
        console.error("Payment form:", err);
        if (!gone) setStage("failed");
      }
    })();

    return () => {
      gone = true;
      actions.current = null;
      card?.destroy();
    };
  }, [look, payment.id, payment.clientSecret, publishableKey]);

  async function pay(e) {
    e.preventDefault();
    if (paying || !actions.current) return;
    setPaying(true);
    setError("");
    try {
      const result = await actions.current.confirm({
        redirect: "if_required" /* stay in this modal */,
        ...(locked ? {} : { email: email.trim() }),
      });
      if (result.type === "error") setError(result.error.message);
      else await finish.current();
    } catch (err) {
      console.error("Payment:", err);
      setError(
        "Something went wrong. Please check your details and try again.",
      );
    }
    setPaying(false);
  }

  /* thank you, then move on by itself */
  useEffect(() => {
    if (stage !== "thanks") return;
    if (left <= 0) {
      done.current();
      return;
    }
    const t = setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [stage, left]);

  const showForm = stage === "loading" || stage === "card";
  const canClose = !paying && stage !== "checking" && stage !== "thanks";
  if (!look) return null;

  return createPortal(
    <div
      className={`${look} co-modal`}
      onKeyDown={(e) => e.key === "Escape" && canClose && onClose()}
    >
      <div
        className="co-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="co-modal-title"
        tabIndex={-1}
        ref={panel}
      >
        {stage !== "thanks" && (
          <header className="co-modal__head">
            <h2 id="co-modal-title">{title}</h2>
            {canClose && (
              <button
                type="button"
                className="co-modal__x"
                onClick={onClose}
                aria-label="Close payment"
              >
                ×
              </button>
            )}
          </header>
        )}

        {showForm && (
          <form className="co-pm" onSubmit={pay}>
            {bill?.monthly && (
              <p className="co-pm__then">
                {bill.today} today, then {bill.monthly} a month
              </p>
            )}

            <label className="co-pm__field">
              Email
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                readOnly={paying || locked}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            {/* Stripe puts card number, expiry, CVC and name in here */}
            <div className="co-pm__card" ref={box} />

            {error && (
              <p className="co-pm__error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="co-pay"
              disabled={stage === "loading" || !bill || paying}
            >
              {paying ? "Paying…" : bill ? `Pay ${bill.today}` : "Loading…"}
            </button>
            {payment.note && <p className="co-pm__note">{payment.note}</p>}
            <p className="co-pm__note">Secure payment by Stripe</p>
          </form>
        )}

        {stage === "checking" && (
          <p className="co-modal__msg" role="status">
            <span className="co-spin" aria-hidden="true" />
            Confirming your payment…
          </p>
        )}

        {stage === "thanks" && (
          <div className="co-thanks" role="status">
            <svg viewBox="0 0 80 80" width="84" height="84" aria-hidden="true">
              <circle cx="40" cy="40" r="37" />
              <path d="M24 41l11 11 21-23" />
            </svg>
            <h2 id="co-modal-title">Thank you!</h2>
            <p>{thanks}</p>
            <button type="button" className="co-pay" onClick={onDone}>
              {nextLabel}
            </button>
            <p className="co-sum__small" aria-hidden="true">
              Opening by itself in {left}…
            </p>
          </div>
        )}

        {stage === "unsure" && (
          <div className="co-modal__msg co-modal__msg--text" role="alert">
            <p>
              <b>Your payment is still being confirmed.</b>
            </p>
            <p>
              Please don't pay again. Email{" "}
              <a href="mailto:hoshima@falcoon.in">hoshima@falcoon.in</a> and
              we'll check it for you.
            </p>
          </div>
        )}

        {stage === "failed" && (
          <div className="co-modal__msg co-modal__msg--text" role="alert">
            <p>
              <b>The card form didn't open.</b>
            </p>
            <p>
              You haven't been charged. Turn off any ad blocker for this page,
              then close this and try again.
            </p>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
