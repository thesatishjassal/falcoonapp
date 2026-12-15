"use client";
// The Pay now button. Shows "Opening payment..." after one click, so nobody pays twice.

import { useEffect, useState } from "react";

export default function PayButton({ slug, planId, method, outline, children }) {
  const [busy, setBusy] = useState(false);

  // Make the button work again if the buyer comes back with the browser's Back button
  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  return (
    <form className="sco-form" action="/api/checkout" method="post" onSubmit={() => setBusy(true)}>
      <input type="hidden" name="product" value={slug} />
      <input type="hidden" name="plan" value={planId} />
      <input type="hidden" name="method" value={method} />
      <button className={`sco-button${outline ? " sco-button--outline" : ""}`} type="submit" disabled={busy}>
        {busy ? "Opening payment…" : children}
      </button>
    </form>
  );
}
