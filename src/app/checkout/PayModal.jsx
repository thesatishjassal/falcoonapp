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
    s.onload = () => (window.Stripe ? resolve(window.Stripe) : reject(new Error("Stripe did not load")));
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

/* Card form, then thank you, in one modal.
   payment = { id, clientSecret } from the server
   onClose = closed without paying
   onDone  = paid, and the thank-you has been shown */
export default function PayModal({ payment, publishableKey, title, thanks, nextLabel, onClose, onDone }) {
  const [stage, setStage] = useState("loading"); /* loading, card, checking, thanks, unsure, failed */
  const [left, setLeft] = useState(SECONDS);
  const [look, setLook] = useState(null); /* fonts and colours of the page behind */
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

  /* Stripe's card form */
  useEffect(() => {
    if (!look) return;
    let gone = false;
    let form;

    async function finished() {
      form?.destroy();
      form = undefined;
      setStage("checking");
      for (let i = 0; i < 5 && !gone; i++) {
        const answer = await fetch(`/api/checkout/status?session_id=${payment.id}`).then((r) => r.json()).catch(() => null);
        if (gone) return;
        if (answer?.paid) return setStage("thanks");
        await wait(1200);
      }
      if (!gone) setStage("unsure");
    }

    (async () => {
      try {
        const Stripe = await loadStripe();
        if (gone) return;
        const made = await Stripe(publishableKey).createEmbeddedCheckoutPage({
          fetchClientSecret: async () => payment.clientSecret,
          onComplete: finished,
        });
        if (gone) return made.destroy();
        form = made;
        form.mount(box.current);
        setStage("card");
      } catch (err) {
        console.error("Payment form:", err);
        if (!gone) setStage("failed");
      }
    })();

    return () => {
      gone = true;
      form?.destroy();
    };
  }, [look, payment.id, payment.clientSecret, publishableKey]);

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

  const canClose = stage !== "checking" && stage !== "thanks";
  if (!look) return null;

  return createPortal(
    <div className={`${look} co-modal`} onKeyDown={(e) => e.key === "Escape" && canClose && onClose()}>
      <div className="co-modal__panel" role="dialog" aria-modal="true" aria-labelledby="co-modal-title" tabIndex={-1} ref={panel}>
        {stage !== "thanks" && (
          <header className="co-modal__head">
            <h2 id="co-modal-title">{title}</h2>
            {canClose && <button type="button" className="co-modal__x" onClick={onClose} aria-label="Close payment">×</button>}
          </header>
        )}

        {/* Stripe puts its form in here */}
        {(stage === "loading" || stage === "card") && <div className="co-modal__card" ref={box} />}

        {(stage === "loading" || stage === "checking") && (
          <p className="co-modal__msg" role="status">
            <span className="co-spin" aria-hidden="true" />
            {stage === "loading" ? "Opening the secure card form…" : "Confirming your payment…"}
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
            <button type="button" className="co-pay" onClick={onDone}>{nextLabel}</button>
            <p className="co-sum__small" aria-hidden="true">Opening by itself in {left}…</p>
          </div>
        )}

        {stage === "unsure" && (
          <div className="co-modal__msg co-modal__msg--text" role="alert">
            <p><b>Your payment is still being confirmed.</b></p>
            <p>Please don't pay again. Email <a href="mailto:hello@falcoon.in">hello@falcoon.in</a> and we'll check it for you.</p>
          </div>
        )}

        {stage === "failed" && (
          <div className="co-modal__msg co-modal__msg--text" role="alert">
            <p><b>The card form didn't open.</b></p>
            <p>You haven't been charged. Turn off any ad blocker for this page, then close this and try again.</p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
