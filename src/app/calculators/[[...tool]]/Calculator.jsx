"use client";
// Save as: src/app/calculators/[[...tool]]/Calculator.jsx

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GROUPS, ROLES, firstFor, forRole, getCalculator } from "./calculators";
import { Picture, Scene, ToolIcon } from "./Pictures";

const CALENDLY = "https://calendly.com/thesatishjassal/free-strategy-call-uk";

/* Keeps answers while the visitor moves between calculators, so they type height and
   weight once. It lives in memory only: nothing is stored or sent anywhere. */
const memory = { values: {}, units: "metric", role: "all" };
const UNITS = [["metric", "kg, cm"], ["uk", "st, ft"], ["us", "lb, ft"]];

const toNumber = (text) => (String(text).trim() === "" ? null : Number(text));
const round1 = (x) => Math.round(x * 10) / 10;
const LB = 0.45359237;

/* Split a metric value into the two boxes used for stones/pounds and feet/inches */
const SPLIT = {
  weight: { units: ["st", "lb"], names: ["stones", "pounds"], per: 14, size: LB },
  height: { units: ["ft", "in"], names: ["feet", "inches"], per: 12, size: 2.54 },
};

function show(value, units) {
  if (value === null || typeof value !== "object") return value;
  if (value.kg) {
    const list = [].concat(value.kg);
    if (units === "metric") return `${list.map(round1).join(" to ")} kg`;
    if (units === "us") return `${list.map((kg) => Math.round(kg / LB)).join(" to ")} lb`;
    return list.map((kg) => { const lb = Math.round(kg / LB); return `${Math.floor(lb / 14)} st ${lb % 14} lb`; }).join(" to ");
  }
  return units === "metric" ? `${round1(value.cm)} cm` : `${round1(value.cm / 2.54)} in`;
}

/* ---------- Inputs ---------- */
function NumberBox({ id, unit, name, value, onChange, invalid, describedBy, step = "any" }) {
  return (
    <span className={`clc-box${invalid ? " clc-box--error" : ""}`}>
      <input
        id={id} className="clc-box__input" type="number" inputMode="decimal" step={step} min="0"
        value={value} onChange={(e) => onChange(e.target.value)} onWheel={(e) => e.currentTarget.blur()}
        aria-label={name} aria-invalid={invalid || undefined} aria-describedby={describedBy}
      />
      <span className="clc-box__unit" aria-hidden="true">{unit}</span>
    </span>
  );
}

function PairBox({ id, label, split, value, onChange, ...rest }) {
  const [pair, setPair] = useState(() => {
    if (value == null) return ["", ""];
    const small = Math.round(value / split.size);
    return [String(Math.floor(small / split.per)), String(small % split.per)];
  });
  const update = (i, text) => {
    const next = pair.map((p, j) => (i === j ? text : p));
    setPair(next);
    const [big, small] = next.map(toNumber);
    onChange(big === null ? null : (big * split.per + (small ?? 0)) * split.size);
  };
  return (
    <span className="clc-pair">
      {[0, 1].map((i) => (
        <NumberBox key={i} id={i ? undefined : id} unit={split.units[i]} name={`${label}, ${split.names[i]}`} value={pair[i]} onChange={(t) => update(i, t)} {...rest} />
      ))}
    </span>
  );
}

function SingleBox({ factor = 1, value, onChange, ...rest }) {
  const [text, setText] = useState(() => (value == null ? "" : String(round1(value / factor))));
  return (
    <NumberBox {...rest} value={text} onChange={(t) => { setText(t); const n = toNumber(t); onChange(n === null ? null : n * factor); }} />
  );
}

function DurationBox({ id, value, onChange, ...rest }) {
  const [parts, setParts] = useState(() => {
    if (value == null) return ["", "", ""];
    const s = Math.round(value * 60);
    return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map(String);
  });
  const update = (i, text) => {
    const next = parts.map((p, j) => (i === j ? text : p));
    setParts(next);
    const [h, m, s] = next.map(toNumber);
    onChange(h === null && m === null && s === null ? null : (h ?? 0) * 60 + (m ?? 0) + (s ?? 0) / 60);
  };
  return (
    <span className="clc-pair clc-pair--three">
      {["hours", "minutes", "seconds"].map((name, i) => (
        <NumberBox key={name} id={i === 1 ? id : undefined} unit={["hr", "min", "sec"][i]} name={name} value={parts[i]} onChange={(t) => update(i, t)} {...rest} />
      ))}
    </span>
  );
}

function Field({ field, value, units, error, onChange }) {
  const id = `clc-${field.id}`;
  const hintId = field.hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const common = { id, invalid: Boolean(error), describedBy };
  const extras = (
    <>
      {field.hint && <p id={hintId} className="clc-field__hint">{field.hint}</p>}
      {error && <p id={errorId} className="clc-field__error">{error}</p>}
    </>
  );

  if (field.type === "choice") {
    return (
      <fieldset className="clc-field" aria-describedby={describedBy}>
        <legend className="clc-field__label">{field.label}</legend>
        <div className="clc-choice">
          {field.options.map(([key, label], i) => (
            <label key={key} className="clc-choice__item">
              <input id={i ? undefined : id} className="clc-choice__input" type="radio" name={id} value={key} checked={value === key} onChange={() => onChange(key)} />
              <span className="clc-choice__text">{label}</span>
            </label>
          ))}
        </div>
        {extras}
      </fieldset>
    );
  }

  let input;
  if (field.type === "select") {
    input = (
      <select id={id} className="clc-select" value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={describedBy}>
        {field.options.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    );
  } else if (field.type === "time") {
    input = <input id={id} className="clc-select" type="time" value={value ?? ""} onChange={(e) => onChange(e.target.value)} aria-invalid={Boolean(error) || undefined} aria-describedby={describedBy} />;
  } else if (field.type === "duration") {
    input = <DurationBox {...common} value={value} onChange={onChange} />;
  } else if ((units === "uk" && field.type === "weight") || (units !== "metric" && field.type === "height")) {
    input = <PairBox key={units} {...common} label={field.label} split={SPLIT[field.type]} value={value} onChange={onChange} />;
  } else if (units === "us" && field.type === "weight") {
    input = <SingleBox key="us" {...common} unit="lb" factor={LB} value={value} onChange={onChange} />;
  } else if (units !== "metric" && field.type === "length") {
    input = <SingleBox key="in" {...common} unit="in" factor={2.54} value={value} onChange={onChange} />;
  } else {
    const unit = field.unit ?? (field.type === "weight" ? "kg" : "cm");
    input = <SingleBox key="metric" {...common} unit={unit} value={value} onChange={onChange} />;
  }

  return (
    <div className="clc-field">
      <label className="clc-field__label" htmlFor={id}>{field.label}{field.optional && <span className="clc-field__optional"> (optional)</span>}</label>
      {input}
      {extras}
    </div>
  );
}

/* ---------- Result panel ---------- */
/* Before the result: blank, filling in, ready, then loading */
function Waiting({ slug, done, total, next, loading }) {
  let title = "Your result will appear here";
  let text = total === 1 ? "Just one quick answer." : `Just ${total} quick answers.`;
  if (loading) [title, text] = ["Working it out", "Checking the numbers for you."];
  else if (done === total) [title, text] = ["All set", "Press Calculate to see your result."];
  else if (done > 0) [title, text] = [`${done} of ${total} done`, `Next: ${next}`];
  return (
    <div className="clc-wait">
      <Scene slug={slug} done={done} total={total} loading={loading} />
      <p className="clc-wait__title">{title}</p>
      <p className="clc-wait__text">{text}</p>
    </div>
  );
}

function Result({ calc, result, units }) {
  const [copied, setCopied] = useState(false);
  const say = (value) => show(value, units);
  const copy = async () => {
    const lines = [`${calc.name}: ${result.value} ${result.unit}`.trim(), ...(result.rows ?? []).map(([label, value]) => `${label}: ${say(value)}`)];
    try {
      await navigator.clipboard.writeText(`${lines.join("\n")}\n${window.location.origin}/calculators/${calc.slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="clc-answer">
      <p className="clc-result__label">{result.label}</p>
      <p className={`clc-result__value${result.small || String(result.value).length > 9 ? " clc-result__value--small" : ""}`}>
        {result.value} {result.unit && <span className="clc-result__unit">{result.unit}</span>}
      </p>
      {result.picture && <Picture picture={result.picture} show={say} />}
      {result.warn && <p className="clc-result__warn">{result.warn}</p>}
      {result.rows?.length > 0 && (
        <dl className="clc-result__rows">
          {result.rows.map(([label, value]) => (
            <div key={label} className="clc-result__row"><dt>{label}</dt><dd>{say(value)}</dd></div>
          ))}
        </dl>
      )}
      <div className="clc-result__actions">
        <button type="button" className="clc-copy" onClick={copy}>{copied ? "Copied" : "Copy result"}</button>
        {calc.slug === "calories" && <Link className="clc-result__link" href="/calculators/macros">Split into macros</Link>}
      </div>
    </div>
  );
}

/* ---------- The calculator ---------- */
export default function Calculator({ slug }) {
  const calc = getCalculator(slug);
  const router = useRouter();
  const resultRef = useRef(null);
  const [units, setUnits] = useState(memory.units);
  const [role, setRole] = useState(memory.role);
  const [loading, setLoading] = useState(false);
  const [run, setRun] = useState(0); /* goes up on each Calculate, so the picture plays again */
  const timer = useRef(null);
  const [pressed, setPressed] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [values, setValues] = useState(() =>
    Object.fromEntries(calc.fields.map((f) => {
      const first = f.initial ?? null;
      return [f.id, memory.values[f.id] ?? (first !== null && f.type === "number" ? Number(first) : first)];
    })),
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  const groups = GROUPS.map((g) => [g, forRole(role).filter((c) => c.group === g)]).filter(([, tools]) => tools.length);
  const fields = calc.fields.filter((f) => !f.when || f.when(values));
  const hasUnits = calc.fields.some((f) => ["weight", "height", "length"].includes(f.type));

  const set = (id, value) => {
    memory.values[id] = value;
    setValues((v) => ({ ...v, [id]: value }));
  };
  const changeUnits = (next) => {
    memory.units = next;
    setUnits(next);
  };

  let errors = {};
  for (const f of fields) {
    const v = values[f.id];
    if (f.optional && (v === null || v === undefined)) continue;
    const outside = f.min !== undefined && (Number.isNaN(v) || v < f.min - 0.01 || v > f.max + 0.01);
    const notWhole = ["age", "reps", "steps"].includes(f.id) && v !== null && !Number.isInteger(v);
    if (v === null || v === "" || outside || notWhole) errors[f.id] = notWhole && !outside ? "Enter a whole number." : f.error;
  }
  if (!Object.keys(errors).length) errors = calc.check?.(values) ?? {};
  const ready = Object.keys(errors).length === 0;
  const result = pressed && ready && !loading ? calc.run(values) : null;

  /* progress counts only the questions that start empty */
  const needed = fields.filter((f) => f.initial === undefined && !f.optional);
  const next = needed.find((f) => errors[f.id]);
  const total = Math.max(needed.length, 1);
  const done = needed.length ? needed.filter((f) => !errors[f.id]).length : 1;

  const submit = (e) => {
    e.preventDefault();
    setPressed(true);
    if (!ready) {
      const first = fields.find((f) => errors[f.id]);
      document.getElementById(`clc-${first.id}`)?.focus();
      return;
    }
    /* a short pause so the loading picture can be seen; shorter if motion is turned off */
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setLoading(true);
    setRun((n) => n + 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setLoading(false);
      /* on long forms the top of the result can be above the screen, so bring it back */
      requestAnimationFrame(() => {
        const box = resultRef.current;
        if (box && box.getBoundingClientRect().top < 60) box.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
      });
    }, calm ? 200 : 1100);
    /* on phones the result is below the form, so bring it into view */
    if (window.matchMedia("(max-width: 900px)").matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }));
    }
  };
  const clear = () => {
    memory.values = {};
    setValues(Object.fromEntries(calc.fields.map((f) => [f.id, f.initial === undefined ? null : f.type === "number" ? Number(f.initial) : f.initial])));
    setPressed(false);
    setLoading(false);
    clearTimeout(timer.current);
    setResetKey((k) => k + 1);
  };

  const chooseRole = (choice) => {
    memory.role = choice;
    setRole(choice);
    /* if this calculator isn't in the new list, open the main one for that group */
    if (!forRole(choice).some((c) => c.slug === slug)) router.push(`/calculators/${firstFor(choice)}`);
  };

  return (
    <div className="clc-wrap">
      {/* Who is it for? Buttons on desktop, a dropdown on phones */}
      <fieldset className="clc-roles">
        <legend className="clc-roles__title">Show calculators for</legend>
        <div className="clc-roles__list">
          {ROLES.map(([key, label]) => (
            <label key={key} className="clc-roles__item">
              <input className="clc-roles__input" type="radio" name="clc-role" checked={role === key} onChange={() => chooseRole(key)} />
              <span className="clc-roles__text">{label} <span className="clc-roles__count">{forRole(key).length}</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Choose a calculator: list on desktop, dropdown on phones */}
      <nav className="clc-nav" aria-label="Calculators">
        {groups.map(([group, tools]) => (
          <div key={group} className="clc-nav__group">
            <p className="clc-nav__title">{group}</p>
            {tools.map((c) => (
              <Link key={c.slug} href={`/calculators/${c.slug}`} className={`clc-nav__link${c.slug === slug ? " clc-nav__link--active" : ""}`} aria-current={c.slug === slug ? "page" : undefined}>
                <ToolIcon slug={c.slug} size={18} />
                {c.name}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className="clc-pick">
        <div>
          <label className="clc-pick__label" htmlFor="clc-role">Show calculators for</label>
          <select id="clc-role" className="clc-select" value={role} onChange={(e) => chooseRole(e.target.value)}>
            {ROLES.map(([key, label]) => <option key={key} value={key}>{`${label} (${forRole(key).length})`}</option>)}
          </select>
        </div>
        <div>
          <label className="clc-pick__label" htmlFor="clc-pick">Calculator</label>
          <select id="clc-pick" className="clc-select" value={slug} onChange={(e) => router.push(`/calculators/${e.target.value}`)}>
            {groups.map(([group, tools]) => (
              <optgroup key={group} label={group}>
                {tools.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      <div className="clc-main">
        <header className="clc-head">
          <h1 className="clc-head__title">{calc.name}</h1>
          <p className="clc-head__intro">{calc.intro}</p>
        </header>

        <div className="clc-tool">
          <form className="clc-form" onSubmit={submit} noValidate>
            {hasUnits && (
              <fieldset className="clc-units">
                <legend className="clc-sr">Units</legend>
                {UNITS.map(([key, label]) => (
                  <label key={key} className="clc-units__item">
                    <input className="clc-units__input" type="radio" name="clc-units" checked={units === key} onChange={() => changeUnits(key)} />
                    <span className="clc-units__text">{label}</span>
                  </label>
                ))}
              </fieldset>
            )}
            {fields.map((f) => (
              <Field key={`${f.id}-${resetKey}`} field={f} value={values[f.id]} units={units} error={pressed ? errors[f.id] : undefined} onChange={(v) => set(f.id, v)} />
            ))}
            <div className="clc-form__actions">
              <button className="clc-button" type="submit" disabled={loading}>{loading ? "Calculating…" : "Calculate"}</button>
              <button className="clc-clear" type="button" onClick={clear}>Clear</button>
            </div>
            <p className="clc-form__private">Your answers stay on this page. We don&apos;t save or send them.</p>
          </form>

          <section className="clc-result" ref={resultRef} aria-label="Result">
            <p className="clc-sr" aria-live="polite">
              {loading ? "Calculating" : result ? `${result.label}: ${result.value} ${result.unit}` : ""}
            </p>
            {result
              ? <Result key={run} calc={calc} result={result} units={units} />
              : <Waiting slug={slug} done={done} total={total} next={next?.label} loading={loading} />}
          </section>
        </div>

        <section className="clc-how">
          <h2 className="clc-how__title">How it works</h2>
          <p>{calc.how}</p>
          {calc.note && <p className="clc-how__note">{calc.note}</p>}
          {calc.sources && (
            <>
              <h3 className="clc-how__label">Based on</h3>
              <ul className="clc-how__sources">
                {calc.sources.map(([name, url]) => (
                  <li key={name}>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{name}</a> : name}</li>
                ))}
              </ul>
            </>
          )}
          <p className="clc-how__small">
            For adults only, as a guide. If you are pregnant, have a health condition or have had an
            eating disorder, speak to your GP or a dietitian first.
          </p>
        </section>

        <p className="clc-cta">
          Run a fitness business? <a href={CALENDLY} target="_blank" rel="noopener noreferrer">Book a free audit</a> of your website.
        </p>
      </div>
    </div>
  );
}
