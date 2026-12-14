"use client";

/*
  ScnIntakeModal: the "Fill in one form" step, as a modal.
  3 short steps (about 2 minutes). Posts multipart form data to /api/intake.
  Fields the old form asked for are still sent, with defaults, so your
  Make.com webhook mapping keeps working without changes.

  Usage:  <ScnIntakeModal label="Start my setup" className="scn-btn scn-d" />
*/

import { useEffect, useRef, useState } from "react";
import "./scn-intake-modal.css";

const DRAFT_KEY = "scn-intake-draft-v2";
const STEPS = ["You", "Sessions", "Finish"];

const PLANS = [
  { v: "launch", name: "Launch", price: "£499", note: "One-time" },
  { v: "care", name: "Launch + Care", price: "£499 + £49/mo", note: "Most popular" },
  { v: "growth", name: "Growth Care", price: "£499 + £89/mo", note: "Fully hands-off" },
];

const EMPTY = {
  fullName: "",
  practiceName: "",
  email: "",
  phone: "",
  sessions: [{ name: "First session", minutes: "50", price: "75" }],
  availability: "",
  bio: "",
  plan: "care",
  consent: false,
};

/* No longer asked in the form: sent as defaults, confirmed by email later. */
const DEFAULTS = {
  website: "",
  body: "",
  membership: "",
  payment: "full",
  cancelNotice: "48",
  video: "meet",
  colours: "",
  annual: "false",
  ico: "",
};

const MAX_MB = 5;
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const phoneOk = (v) => v.replace(/[^\d]/g, "").length >= 10;

function validate(step, d, photo) {
  const e = {};
  if (step === 0) {
    if (!d.fullName.trim()) e.fullName = "Enter your name.";
    if (!d.practiceName.trim()) e.practiceName = "Enter your practice name.";
    if (!emailOk(d.email)) e.email = "Enter an email like name@example.com.";
    if (!phoneOk(d.phone)) e.phone = "Enter your WhatsApp mobile number.";
  }
  if (step === 1) {
    d.sessions.forEach((s, i) => {
      if (!s.name.trim()) e[`s${i}name`] = "Name this session.";
      else if (!(Number(s.minutes) > 0)) e[`s${i}minutes`] = "Add the length in minutes.";
      else if (!(Number(s.price) > 0)) e[`s${i}price`] = "Add the price in pounds.";
    });
    if (!d.availability.trim()) e.availability = "Tell us roughly when you see clients.";
  }
  if (step === 2) {
    if (!photo) e.photo = "Add a photo of you.";
    else if (photo.size > MAX_MB * 1024 * 1024) e.photo = `Choose an image under ${MAX_MB} MB.`;
    if (d.bio.trim().length < 40) e.bio = "Write a couple of sentences (40+ characters).";
    if (!d.consent) e.consent = "Tick this so we can set things up.";
  }
  return e;
}

const a11y = (id, errors, hint) => ({
  "aria-invalid": !!errors[id],
  "aria-describedby": errors[id] ? `${id}-err` : hint ? `${id}-hint` : undefined,
});

function Field({ id, label, hint, error, wide, children }) {
  return (
    <div className={`sim-field${wide ? " sim-wide" : ""}${error ? " sim-bad" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p className="sim-err" id={`${id}-err`}>{error}</p>
      ) : hint ? (
        <p className="sim-hint" id={`${id}-hint`}>{hint}</p>
      ) : null}
    </div>
  );
}

export default function ScnIntakeModal({ label = "Start my setup", className = "sim-primary" }) {
  const dlg = useRef(null);
  const headRef = useRef(null);
  const loaded = useRef(false);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [data, setData] = useState(EMPTY);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | failed
  const [trap, setTrap] = useState(""); // honeypot

  /* Open / close the native dialog (focus trap + Esc come free). */
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    const onClose = () => setOpen(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  /* Draft: restore once, then save as they type (text only). */
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(DRAFT_KEY) || "null");
      if (saved && typeof saved === "object") setData({ ...EMPTY, ...saved });
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current || status === "done") return;
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    } catch {}
  }, [data, status]);

  /* Photo preview. */
  useEffect(() => {
    if (!photo) return setPreview("");
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const set = (key) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setData((d) => ({ ...d, [key]: v }));
  };
  const setSession = (i, key) => (e) =>
    setData((d) => ({
      ...d,
      sessions: d.sessions.map((s, j) => (j === i ? { ...s, [key]: e.target.value } : s)),
    }));
  const addSession = () =>
    setData((d) => ({ ...d, sessions: [...d.sessions, { name: "", minutes: "50", price: "" }] }));
  const removeSession = (i) =>
    setData((d) => ({ ...d, sessions: d.sessions.filter((_, j) => j !== i) }));

  const focusFirstError = (e) =>
    requestAnimationFrame(() => document.getElementById(Object.keys(e)[0])?.focus());

  const goTo = (n) => {
    setStep(n);
    setErrors({});
    requestAnimationFrame(() => headRef.current?.focus());
  };

  const check = () => {
    const e = validate(step, data, photo);
    setErrors(e);
    if (Object.keys(e).length) {
      focusFirstError(e);
      return false;
    }
    return true;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!check()) return;
    if (step < STEPS.length - 1) return goTo(step + 1);

    setStatus("sending");
    try {
      const fd = new FormData();
      Object.entries({ ...DEFAULTS, ...data }).forEach(([k, v]) =>
        fd.append(k, k === "sessions" ? JSON.stringify(v) : String(v))
      );
      fd.append("photo", photo);
      fd.append("company_website", trap);
      fd.append("submittedAt", new Date().toISOString());
      const res = await fetch("/api/intake", { method: "POST", body: fd });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      try {
        window.localStorage.removeItem(DRAFT_KEY);
      } catch {}
      requestAnimationFrame(() => headRef.current?.focus());
    } catch {
      setStatus("failed");
    }
  };

  const close = () => {
    setOpen(false);
    if (status === "done") {
      setStep(0);
      setData(EMPTY);
      setPhoto(null);
      setStatus("idle");
    }
  };

  const sessionError = (i) =>
    errors[`s${i}name`] || errors[`s${i}minutes`] || errors[`s${i}price`];

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {label} <span aria-hidden="true">→</span>
      </button>

      <dialog
        ref={dlg}
        className="sim-modal"
        aria-labelledby="sim-title"
        onMouseDown={(e) => e.target === e.currentTarget && close()}
      >
        {status === "done" ? (
          <div className="sim-box sim-done" role="status">
            <button type="button" className="sim-x" onClick={close} aria-label="Close">×</button>
            <div className="sim-tick" aria-hidden="true">✓</div>
            <h2 id="sim-title" ref={headRef} tabIndex={-1}>You&apos;re all set</h2>
            <p className="sim-sub">We have everything we need to start building. Next:</p>
            <ol className="sim-next">
              <li><b>Within 1 working day</b> we email your Stripe link (10 minutes on your phone).</li>
              <li><b>Then</b> you forward us one WhatsApp code.</li>
              <li><b>After that</b> you approve a preview link. No meetings needed.</li>
            </ol>
            <button type="button" className="sim-primary sim-full" onClick={close}>Done</button>
          </div>
        ) : (
          <form className="sim-box" onSubmit={submit} noValidate>
            <header className="sim-head">
              <div className="sim-row">
                <h2 id="sim-title" ref={headRef} tabIndex={-1}>
                  {STEPS[step]} <span className="sim-count">Step {step + 1} of {STEPS.length}</span>
                </h2>
                <button type="button" className="sim-x" onClick={close} aria-label="Close">×</button>
              </div>
              <div className="sim-bar" aria-hidden="true">
                {STEPS.map((s, i) => (
                  <span key={s} className={i <= step ? "sim-on" : ""} />
                ))}
              </div>
            </header>

            <div className="sim-body">
              <div className="sim-trap" aria-hidden="true">
                <label htmlFor="company_website">Leave this empty</label>
                <input id="company_website" tabIndex={-1} autoComplete="off" value={trap}
                  onChange={(e) => setTrap(e.target.value)} />
              </div>

              {step === 0 && (
                <div className="sim-grid">
                  <Field id="fullName" label="Your name" error={errors.fullName}>
                    <input id="fullName" autoComplete="name" value={data.fullName}
                      onChange={set("fullName")} {...a11y("fullName", errors)} />
                  </Field>
                  <Field id="practiceName" label="Practice name" error={errors.practiceName}>
                    <input id="practiceName" autoComplete="organization" value={data.practiceName}
                      onChange={set("practiceName")} {...a11y("practiceName", errors)} />
                  </Field>
                  <Field id="email" label="Email" error={errors.email}>
                    <input id="email" type="email" inputMode="email" autoComplete="email"
                      value={data.email} onChange={set("email")} {...a11y("email", errors)} />
                  </Field>
                  <Field id="phone" label="WhatsApp mobile" hint="Meta texts a code here." error={errors.phone}>
                    <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="07…"
                      value={data.phone} onChange={set("phone")} {...a11y("phone", errors, true)} />
                  </Field>
                </div>
              )}

              {step === 1 && (
                <>
                  <fieldset className="sim-sessions">
                    <legend>What can clients book?</legend>
                    <div className="sim-srow sim-shead" aria-hidden="true">
                      <span>Session</span><span>Mins</span><span>Price £</span><span />
                    </div>
                    {data.sessions.map((s, i) => (
                      <div key={i} className={`sim-srow${sessionError(i) ? " sim-bad" : ""}`}>
                        <input id={`s${i}name`} aria-label={`Session ${i + 1} name`} value={s.name}
                          placeholder="e.g. 50-min session" onChange={setSession(i, "name")}
                          aria-invalid={!!errors[`s${i}name`]} />
                        <input id={`s${i}minutes`} aria-label={`Session ${i + 1} minutes`} inputMode="numeric"
                          value={s.minutes} onChange={setSession(i, "minutes")}
                          aria-invalid={!!errors[`s${i}minutes`]} />
                        <input id={`s${i}price`} aria-label={`Session ${i + 1} price in pounds`} inputMode="decimal"
                          value={s.price} onChange={setSession(i, "price")}
                          aria-invalid={!!errors[`s${i}price`]} />
                        {data.sessions.length > 1 ? (
                          <button type="button" className="sim-del" onClick={() => removeSession(i)}
                            aria-label={`Remove ${s.name || "this session"}`}>×</button>
                        ) : <span />}
                        {sessionError(i) && <p className="sim-err sim-span">{sessionError(i)}</p>}
                      </div>
                    ))}
                    {data.sessions.length < 3 && (
                      <button type="button" className="sim-add" onClick={addSession}>+ Add another</button>
                    )}
                  </fieldset>

                  <Field id="availability" label="When do you see clients?" wide
                    hint="Clients pay in full at booking, 48-hour cancellation, Google Meet links. Reply to our email to change these."
                    error={errors.availability}>
                    <input id="availability" placeholder="e.g. Mon–Thu, 9am–6pm" value={data.availability}
                      onChange={set("availability")} {...a11y("availability", errors, true)} />
                  </Field>
                </>
              )}

              {step === 2 && (
                <>
                  <div className={`sim-photo-wrap${errors.photo ? " sim-bad" : ""}`}>
                    <label htmlFor="photo" className="sim-photo">
                      <span className="sim-avatar" style={preview ? { backgroundImage: `url(${preview})` } : undefined}>
                        {!preview && <span aria-hidden="true">+</span>}
                      </span>
                      <span>
                        <b>{photo ? "Change photo" : "Add your photo"}</b>
                        <small>{photo ? photo.name : `JPG or PNG, under ${MAX_MB} MB`}</small>
                      </span>
                    </label>
                    <input id="photo" className="sim-sr" type="file" accept="image/jpeg,image/png"
                      onChange={(e) => setPhoto(e.target.files?.[0] || null)}
                      aria-invalid={!!errors.photo} aria-describedby={errors.photo ? "photo-err" : undefined} />
                    {errors.photo && <p className="sim-err" id="photo-err">{errors.photo}</p>}
                  </div>

                  <Field id="bio" label="Short bio" wide hint="Who you help and how. 2–3 sentences, no client details."
                    error={errors.bio}>
                    <textarea id="bio" rows={3} maxLength={600} value={data.bio}
                      onChange={set("bio")} {...a11y("bio", errors, true)} />
                  </Field>

                  <fieldset className="sim-plans">
                    <legend>Your plan</legend>
                    {PLANS.map((p) => (
                      <label key={p.v} className={`sim-plan${data.plan === p.v ? " sim-on" : ""}`}>
                        <input type="radio" className="sim-sr" name="plan" value={p.v}
                          checked={data.plan === p.v} onChange={set("plan")} />
                        <small>{p.note}</small>
                        <b>{p.name}</b>
                        <span>{p.price}</span>
                      </label>
                    ))}
                  </fieldset>

                  <div className={`sim-consent${errors.consent ? " sim-bad" : ""}`}>
                    <label>
                      <input id="consent" type="checkbox" checked={data.consent} onChange={set("consent")}
                        aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-err" : undefined} />
                      <span>Contact me about my setup. This form is for business details only, not client information.</span>
                    </label>
                    {errors.consent && <p className="sim-err" id="consent-err">{errors.consent}</p>}
                  </div>
                </>
              )}

              {status === "failed" && (
                <p className="sim-fail" role="alert">That didn&apos;t send. Please try again. Your answers are saved.</p>
              )}
            </div>

            <footer className="sim-foot">
              {step > 0 ? (
                <button type="button" className="sim-ghost" onClick={() => goTo(step - 1)}>← Back</button>
              ) : (
                <span className="sim-note">Takes about 2 minutes</span>
              )}
              <button type="submit" className="sim-primary" disabled={status === "sending"}>
                {step < STEPS.length - 1
                  ? <>Next <span aria-hidden="true">→</span></>
                  : status === "sending" ? "Sending…" : "Send my details"}
              </button>
            </footer>
            {step === STEPS.length - 1 && (
              <p className="sim-fine">No payment taken here. We confirm your plan by email first.</p>
            )}
          </form>
        )}
      </dialog>
    </>
  );
}