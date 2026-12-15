"use client";
// Save as: src/app/calculators/[[...tool]]/Calculator.jsx

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CALCULATORS, GROUPS, getCalculator } from "./calculators";

const CALENDLY = "https://calendly.com/thesatishjassal/free-strategy-call-uk";

/* Keeps answers while the visitor moves between calculators, so they type height and
   weight once. It lives in memory only: nothing is stored or sent anywhere. */
const memory = { values: {}, units: "metric" };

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
  } else if (units === "uk" && SPLIT[field.type]) {
    input = <PairBox key="uk" {...common} label={field.label} split={SPLIT[field.type]} value={value} onChange={onChange} />;
  } else if (units === "uk" && field.type === "length") {
    input = <SingleBox key="uk" {...common} unit="in" factor={2.54} value={value} onChange={onChange} />;
  } else {
    const unit = field.unit ?? (field.type === "weight" ? "kg" : "cm");
    input = <SingleBox key="metric" {...common} unit={unit} value={value} onChange={onChange} />;
  }

  return (
    <div className="clc-field">
      <label className="clc-field__label" htmlFor={id}>{field.label}</label>
      {input}
      {extras}
    </div>
  );
}

/* ---------- Result pictures ---------- */
function Scale({ value, min, max, bands }) {
  const place = (x) => ((Math.min(Math.max(x, min), max) - min) / (max - min)) * 100;
  const found = bands.findIndex(([to]) => value < to);
  const active = found < 0 ? bands.length - 1 : found;
  return (
    <div className="clc-scale">
      <p className="clc-scale__name">{bands[active][1]}</p>
      <div className="clc-scale__track" aria-hidden="true">
        {bands.map(([to, name], i) => (
          <span key={name} className={`clc-scale__band${i === active ? " clc-scale__band--active" : ""}`} style={{ width: `${place(to) - place(i ? bands[i - 1][0] : min)}%` }} />
        ))}
        <span className="clc-scale__dot" style={{ left: `${place(value)}%` }} />
      </div>
    </div>
  );
}

function Plates({ plates }) {
  return (
    <div className="clc-plates" role="img" aria-label={plates.length ? `Each side, from the inside: ${plates.join(", ")} kg` : "Empty bar"}>
      <span className="clc-plates__bar" />
      {plates.map((p, i) => <span key={i} className="clc-plates__plate" style={{ height: `${38 + Math.sqrt(p) * 12}px` }}>{p}</span>)}
      <span className="clc-plates__end" />
    </div>
  );
}

function Split({ parts }) {
  return (
    <div className="clc-split">
      <div className="clc-split__bar" aria-hidden="true">
        {parts.map(([name, , share], i) => <span key={name} className={`clc-split__part clc-split__part--${i}`} style={{ width: `${share}%` }} />)}
      </div>
      <dl className="clc-split__list">
        {parts.map(([name, grams, share], i) => (
          <div key={name} className="clc-split__item">
            <dt><span className={`clc-split__key clc-split__part--${i}`} aria-hidden="true" />{name}</dt>
            <dd><b>{grams} g</b> {share}%</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Result({ calc, result, units }) {
  if (!result) {
    return (
      <div className="clc-result__empty">
        <p className="clc-result__label">Your result</p>
        <p>Fill in your details, then press Calculate. Your answer shows here.</p>
      </div>
    );
  }
  return (
    <>
      <p className="clc-result__label">{result.label}</p>
      <p className={`clc-result__value${result.small || String(result.value).length > 9 ? " clc-result__value--small" : ""}`}>
        {result.value} {result.unit && <span className="clc-result__unit">{result.unit}</span>}
      </p>
      {result.scale && <Scale {...result.scale} />}
      {result.plates && <Plates plates={result.plates} />}
      {result.split && <Split parts={result.split} />}
      {result.warn && <p className="clc-result__warn">{result.warn}</p>}
      {result.rows?.length > 0 && (
        <dl className="clc-result__rows">
          {result.rows.map(([label, value]) => (
            <div key={label} className="clc-result__row"><dt>{label}</dt><dd>{show(value, units)}</dd></div>
          ))}
        </dl>
      )}
      {calc.slug === "calories" && <Link className="clc-result__link" href="/calculators/macros">Split calories into macros</Link>}
    </>
  );
}

/* ---------- The calculator ---------- */
export default function Calculator({ slug }) {
  const calc = getCalculator(slug);
  const router = useRouter();
  const resultRef = useRef(null);
  const [units, setUnits] = useState(memory.units);
  const [pressed, setPressed] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [values, setValues] = useState(() =>
    Object.fromEntries(calc.fields.map((f) => {
      const first = f.initial ?? null;
      return [f.id, memory.values[f.id] ?? (first !== null && f.type === "number" ? Number(first) : first)];
    })),
  );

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
    const outside = f.min !== undefined && (Number.isNaN(v) || v < f.min - 0.01 || v > f.max + 0.01);
    const notWhole = ["age", "reps", "steps"].includes(f.id) && v !== null && !Number.isInteger(v);
    if (v === null || v === "" || outside || notWhole) errors[f.id] = notWhole && !outside ? "Enter a whole number." : f.error;
  }
  if (!Object.keys(errors).length) errors = calc.check?.(values) ?? {};
  const ready = Object.keys(errors).length === 0;
  const result = pressed && ready ? calc.run(values) : null;

  const submit = (e) => {
    e.preventDefault();
    setPressed(true);
    if (!ready) {
      const first = fields.find((f) => errors[f.id]);
      document.getElementById(`clc-${first.id}`)?.focus();
      return;
    }
    /* on phones the result is below the form, so bring it into view */
    if (window.matchMedia("(max-width: 900px)").matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };
  const clear = () => {
    memory.values = {};
    setValues(Object.fromEntries(calc.fields.map((f) => [f.id, f.initial === undefined ? null : f.type === "number" ? Number(f.initial) : f.initial])));
    setPressed(false);
    setResetKey((k) => k + 1);
  };

  return (
    <div className="clc-wrap">
      {/* Choose a calculator: list on desktop, dropdown on phones */}
      <nav className="clc-nav" aria-label="Calculators">
        {GROUPS.map((group) => (
          <div key={group} className="clc-nav__group">
            <p className="clc-nav__title">{group}</p>
            {CALCULATORS.filter((c) => c.group === group).map((c) => (
              <Link key={c.slug} href={`/calculators/${c.slug}`} className={`clc-nav__link${c.slug === slug ? " clc-nav__link--active" : ""}`} aria-current={c.slug === slug ? "page" : undefined}>
                {c.name}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className="clc-pick">
        <label className="clc-pick__label" htmlFor="clc-pick">Choose a calculator</label>
        <select id="clc-pick" className="clc-select" value={slug} onChange={(e) => router.push(`/calculators/${e.target.value}`)}>
          {GROUPS.map((group) => (
            <optgroup key={group} label={group}>
              {CALCULATORS.filter((c) => c.group === group).map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </optgroup>
          ))}
        </select>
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
                {[["metric", "kg, cm"], ["uk", "stones, feet"]].map(([key, label]) => (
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
              <button className="clc-button" type="submit">Calculate</button>
              <button className="clc-clear" type="button" onClick={clear}>Clear</button>
            </div>
            <p className="clc-form__private">Your answers stay on this page. We don&apos;t save or send them.</p>
          </form>

          <section className="clc-result" ref={resultRef} aria-live="polite" aria-label="Result">
            <Result calc={calc} result={result} units={units} />
          </section>
        </div>

        <section className="clc-how">
          <h2 className="clc-how__title">How it works</h2>
          <p>{calc.how}</p>
          {calc.note && <p className="clc-how__note">{calc.note}</p>}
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
