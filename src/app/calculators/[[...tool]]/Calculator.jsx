"use client";
// Save as: src/app/calculators/[[...tool]]/Calculator.jsx

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GROUPS, ROLES, firstFor, forRole, getCalculator } from "./calculators";
import { Picture, Scene, ToolIcon } from "./Pictures";
import { IN, LB, equivalent, readDuration, readEntry, readPair, splitDuration, splitPair } from "./units";

const CALENDLY = "https://calendly.com/thesatishjassal/free-strategy-call-uk";

/* Keeps answers while the visitor moves between calculators, so they type height and
   weight once. Results also fill in later calculators (Daily calories into Macros, Body fat
   into Daily calories). It lives in memory only: nothing is stored or sent anywhere. */
const memory = { values: {}, carried: {}, units: null, role: "all" };
const UNITS = [["metric", "kg, cm"], ["uk", "st, ft"], ["us", "lb, ft"]];
const PAIR_NAMES = { weight: [["st", "stones"], ["lb", "pounds"]], height: [["ft", "feet"], ["in", "inches"]] };
const WAIT = 350; /* ms after the last key press before the result updates */

const round1 = (x) => Math.round(x * 10) / 10;
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* First visit: pick units from the browser language. en-GB gets stones and feet, en-US pounds. */
function guessUnits() {
  const lang = (navigator.languages?.[0] || navigator.language || "").toLowerCase();
  if (lang.endsWith("-us")) return "us";
  if (lang.endsWith("-gb")) return "uk";
  return "metric";
}

/* What kind of answer a field takes, so the right reader is used */
const kindOf = (f) =>
  ["height", "weight", "length"].includes(f.type) ? f.type
  : f.id === "age" ? "age"
  : f.unit === "kg" ? "kg"
  : f.unit === "minutes" ? "minutes"
  : "number";

const startValue = (f, remembered) => {
  const first = f.initial ?? null;
  const base = first !== null && f.type === "number" ? Number(first) : first;
  return remembered ? memory.values[f.id] ?? memory.carried[f.id]?.value ?? base : base;
};

function validate(calc, values) {
  const fields = calc.fields.filter((f) => !f.when || f.when(values));
  let errors = {};
  for (const f of fields) {
    const v = values[f.id];
    if (f.optional && (v === null || v === undefined)) continue;
    const outside = f.min !== undefined && (Number.isNaN(v) || v < f.min - 0.01 || v > f.max + 0.01);
    const notWhole = ["age", "reps", "steps"].includes(f.id) && v !== null && !Number.isInteger(v);
    if (v === null || v === "" || outside || notWhole) errors[f.id] = notWhole && !outside ? "Enter a whole number." : f.error;
  }
  if (!Object.keys(errors).length) errors = calc.check?.(values) ?? {};
  return { fields, errors };
}

function show(value, units) {
  if (value === null || typeof value !== "object") return value;
  if (value.kg) {
    const list = [].concat(value.kg);
    if (units === "metric") return `${list.map(round1).join(" to ")} kg`;
    if (units === "us") return `${list.map((kg) => Math.round(kg / LB)).join(" to ")} lb`;
    return list.map((kg) => { const lb = Math.round(kg / LB); return `${Math.floor(lb / 14)} st ${lb % 14} lb`; }).join(" to ");
  }
  return units === "metric" ? `${round1(value.cm)} cm` : `${round1(value.cm / IN)} in`;
}

/* ---------- Inputs ---------- */
/* Text boxes (not type="number") so people can type 5'10, 11st 4, 10k or 25:30 */
function NumberBox({ id, unit, name, value, onChange, onBlur, invalid, describedBy, inputRef }) {
  return (
    <span className={`clc-box${invalid ? " clc-box--error" : ""}`}>
      <input
        ref={inputRef} id={id} className="clc-box__input" type="text" inputMode="decimal"
        autoComplete="off" spellCheck={false} enterKeyHint="next"
        value={value} onChange={(e) => onChange(e.target.value)} onBlur={onBlur}
        onFocus={(e) => e.currentTarget.select()}
        aria-label={name} aria-invalid={invalid || undefined} aria-describedby={describedBy}
      />
      <span className="clc-box__unit" aria-hidden="true">{unit}</span>
    </span>
  );
}

function PairBox({ id, label, kind, value, onChange, onNote, ...rest }) {
  const names = PAIR_NAMES[kind];
  const second = useRef(null);
  const [pair, setPair] = useState(() => (value == null || !Number.isFinite(value) ? ["", ""] : splitPair(value, kind)));

  const update = (i, raw) => {
    /* "5'10" or "5ft10" typed straight through: the 5 jumps to inches, so drop the ' or ft that follows */
    const text = i === 1 && kind === "height" ? raw.replace(/^\s*(?:['’′]|f(?:t|e{1,2}t?|o{1,2}t?)?)\s*/i, "") : raw;
    const next = pair.map((p, j) => (i === j ? text : p));
    setPair(next);
    onNote(null);
    onChange(readPair(next[0], next[1], kind).value);
    /* nobody is 10 ft tall, so one digit of feet means they're done: move to inches */
    if (i === 0 && kind === "height" && /^[4-7]$/.test(text) && text.length > pair[0].length) second.current?.focus();
  };

  /* when focus leaves both boxes: 5 ft 14 in becomes 6 ft 2 in, 11.5 st becomes 11 st 7 lb */
  const tidyUp = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    const r = readPair(pair[0], pair[1], kind);
    if (!Number.isFinite(r.value) || r.value <= 0) return;
    const next = splitPair(r.value, kind, 1);
    if (next[0] !== pair[0] || next[1] !== pair[1]) setPair(next);
    if (r.note) onNote(r.note);
  };

  return (
    <span className="clc-pair" onBlur={tidyUp}>
      {[0, 1].map((i) => (
        <NumberBox
          key={i} id={i ? undefined : id} inputRef={i ? second : undefined}
          unit={names[i][0]} name={`${label}, ${names[i][1]}`} value={pair[i]} onChange={(t) => update(i, t)} {...rest}
        />
      ))}
    </span>
  );
}

function SingleBox({ kind, boxUnit, factor = 1, value, onChange, onNote, ...rest }) {
  const [text, setText] = useState(() => (value == null || !Number.isFinite(value) ? "" : String(round1(value / factor))));
  const change = (t) => {
    setText(t);
    onNote(null);
    onChange(readEntry(t, kind, boxUnit).value);
  };
  /* after typing 5.10, 1.78, 154lb, 10k or 1990, show the number the sum actually uses */
  const tidyUp = () => {
    const r = readEntry(text, kind, boxUnit);
    if (!Number.isFinite(r.value)) return;
    if (r.note || !/^\d*\.?\d+$/.test(text.trim())) setText(String(round1(r.value / factor)));
    if (r.note) onNote(r.note);
  };
  return <NumberBox {...rest} value={text} onChange={change} onBlur={tidyUp} />;
}

function DurationBox({ id, value, onChange, onNote, ...rest }) {
  const [parts, setParts] = useState(() => (value == null || !Number.isFinite(value) ? ["", "", ""] : splitDuration(value)));
  const update = (i, text) => {
    const next = parts.map((p, j) => (i === j ? text : p));
    setParts(next);
    onChange(readDuration(...next).value);
  };
  /* 90 min becomes 1 hr 30 min; 25:30 typed in one box is spread across the boxes */
  const tidyUp = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    const r = readDuration(...parts);
    if (!Number.isFinite(r.value) || r.value <= 0) return;
    const next = splitDuration(r.value);
    if (next.some((p, j) => p !== parts[j])) setParts(next);
  };
  return (
    <span className="clc-pair clc-pair--three" onBlur={tidyUp}>
      {["hours", "minutes", "seconds"].map((name, i) => (
        <NumberBox key={name} id={i === 1 ? id : undefined} unit={["hr", "min", "sec"][i]} name={name} value={parts[i]} onChange={(t) => update(i, t)} {...rest} />
      ))}
    </span>
  );
}

function Field({ field, value, units, error, carried, onChange, onTouch }) {
  const [note, setNote] = useState(null);
  const id = `clc-${field.id}`;
  const kind = kindOf(field);
  const fits = typeof value === "number" && Number.isFinite(value) && (field.min === undefined || (value >= field.min - 0.01 && value <= field.max + 0.01));
  const eq = fits ? equivalent(kind, value, units) : null;
  const auto = note ? `${note}.` : eq ? `That's ${eq}.` : null;
  const hint = carried ? `Filled in from your ${carried} result. Change it if you like.` : field.hint;

  const hintId = hint ? `${id}-hint` : undefined;
  const autoId = auto ? `${id}-auto` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, autoId, errorId].filter(Boolean).join(" ") || undefined;
  const common = { id, invalid: Boolean(error), describedBy, onNote: setNote };
  /* errors wait until the visitor leaves the question, not while they are still typing */
  const leave = (e) => { if (!e.currentTarget.contains(e.relatedTarget)) onTouch(); };

  const extras = (
    <>
      {hint && <p id={hintId} className={`clc-field__hint${carried ? " clc-field__hint--carried" : ""}`}>{hint}</p>}
      {auto && <p id={autoId} className="clc-field__auto">{auto}</p>}
      {error && <p id={errorId} className="clc-field__error">{error}</p>}
    </>
  );

  if (field.type === "choice") {
    return (
      <fieldset className="clc-field" aria-describedby={describedBy} onBlur={leave}>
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
    input = <PairBox key={units} {...common} label={field.label} kind={field.type} value={value} onChange={onChange} />;
  } else if (units === "us" && field.type === "weight") {
    input = <SingleBox key="us" {...common} kind="weight" boxUnit="lb" unit="lb" factor={LB} value={value} onChange={onChange} />;
  } else if (units !== "metric" && field.type === "length") {
    input = <SingleBox key="in" {...common} kind="length" boxUnit="in" unit="in" factor={IN} value={value} onChange={onChange} />;
  } else {
    const unit = field.unit ?? (field.type === "weight" ? "kg" : "cm");
    input = <SingleBox key="metric" {...common} kind={kind} boxUnit={unit} unit={unit} value={value} onChange={onChange} />;
  }

  return (
    <div className="clc-field" onBlur={leave}>
      <label className="clc-field__label" htmlFor={id}>{field.label}{field.optional && <span className="clc-field__optional"> (optional)</span>}</label>
      {input}
      {extras}
    </div>
  );
}

/* ---------- Result panel ---------- */
/* Before the result: blank, filling in, then working it out */
function Waiting({ slug, done, total, next, loading }) {
  let title = "Your result will appear here";
  let text = total === 1 ? "Answer one quick question. Your result shows as you type." : `Answer ${total} quick questions. Your result shows as you type.`;
  if (loading) [title, text] = ["Working it out", "Checking the numbers for you."];
  else if (done === total) [title, text] = ["Nearly there", "Check the answer marked in red."];
  else if (done > 0) [title, text] = [`${done} of ${total} done`, `Next: ${next}`];
  return (
    <div className="clc-wait">
      <Scene slug={slug} done={done} total={total} loading={loading} />
      <p className="clc-wait__title">{title}</p>
      <p className="clc-wait__text">{text}</p>
    </div>
  );
}

function Result({ calc, result, units, stale }) {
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
    <div className={`clc-answer${stale ? " clc-answer--stale" : ""}`}>
      {stale && <p className="clc-result__stale">Finish your answers to update this.</p>}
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
        <button type="button" className="clc-copy" onClick={copy} disabled={stale}>{copied ? "Copied" : "Copy result"}</button>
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
  const [units, setUnits] = useState(memory.units ?? "metric");
  const [role, setRole] = useState(memory.role);
  const [values, setValues] = useState(() => Object.fromEntries(calc.fields.map((f) => [f.id, startValue(f, true)])));
  const [live, setLive] = useState(values); /* values after the visitor pauses typing */
  const [touched, setTouched] = useState({});
  const [pressed, setPressed] = useState(false);
  const [seen, setSeen] = useState(false); /* the first result has played its intro */
  const [last, setLast] = useState(null); /* last good result, kept while an answer is being changed */
  const [run, setRun] = useState(0); /* goes up so the picture plays again */
  const [resetKey, setResetKey] = useState(0);
  const [resultInView, setResultInView] = useState(true);

  /* first visit: choose units from the browser language */
  useEffect(() => {
    if (memory.units) return;
    memory.units = guessUnits();
    setUnits(memory.units);
  }, []);

  /* update the result a moment after the last key press, not on every key */
  useEffect(() => {
    const t = setTimeout(() => setLive(values), WAIT);
    return () => clearTimeout(t);
  }, [values]);

  const groups = GROUPS.map((g) => [g, forRole(role).filter((c) => c.group === g)]).filter(([, tools]) => tools.length);
  const hasUnits = calc.fields.some((f) => ["weight", "height", "length"].includes(f.type));
  const { fields, errors } = validate(calc, values);
  const ready = Object.keys(errors).length === 0;
  const result = useMemo(() => {
    const check = validate(calc, live);
    return Object.keys(check.errors).length ? null : calc.run(live);
  }, [calc, live]);

  /* a new result: pass it on to later calculators, and play the intro the first time */
  useEffect(() => {
    if (!result) return;
    for (const [id, c] of Object.entries(result.carry ?? {})) {
      memory.carried[id] = c;
      delete memory.values[id];
    }
    setLast(result);
    if (seen) return;
    const t = setTimeout(() => { setSeen(true); setRun((n) => n + 1); }, calm() ? 150 : 700);
    return () => clearTimeout(t);
  }, [result, seen]);

  /* on phones the result is below the form: know when it is off screen */
  useEffect(() => {
    const box = resultRef.current;
    if (!box || !("IntersectionObserver" in window)) return;
    const watch = new IntersectionObserver(([entry]) => setResultInView(entry.isIntersecting), { threshold: 0.15 });
    watch.observe(box);
    return () => watch.disconnect();
  }, []);

  /* progress counts only the questions that start empty */
  const needed = fields.filter((f) => f.initial === undefined && !f.optional);
  const next = needed.find((f) => errors[f.id]);
  const total = Math.max(needed.length, 1);
  const done = needed.length ? needed.filter((f) => !errors[f.id]).length : 1;
  const shown = seen ? result ?? last : null;

  const set = (id, value) => {
    memory.values[id] = value;
    delete memory.carried[id];
    setValues((v) => ({ ...v, [id]: value }));
  };
  const touch = (id) => setTouched((t) => (t[id] ? t : { ...t, [id]: true }));
  const changeUnits = (choice) => {
    memory.units = choice;
    setUnits(choice);
  };

  const toResult = () => {
    const box = resultRef.current;
    if (box) box.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
  };

  const submit = (e) => {
    e.preventDefault();
    setPressed(true);
    setLive(values);
    if (!ready) {
      const first = fields.find((f) => errors[f.id]);
      document.getElementById(`clc-${first.id}`)?.focus();
      return;
    }
    if (seen) setRun((n) => n + 1);
    requestAnimationFrame(() => {
      const top = resultRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 60 || top > window.innerHeight - 120) toResult();
    });
  };

  /* Enter (or Next on a phone keyboard) goes to the next empty question instead of submitting */
  const enterMovesOn = (e) => {
    if (e.key !== "Enter" || e.target.tagName !== "INPUT" || e.target.type === "radio") return;
    const boxes = [...e.currentTarget.querySelectorAll("input:not([type=radio]), select")];
    const following = boxes.slice(boxes.indexOf(e.target) + 1).find((el) => el.value === "");
    if (following) {
      e.preventDefault();
      following.focus();
    }
  };

  const clear = () => {
    memory.values = {};
    memory.carried = {};
    const fresh = Object.fromEntries(calc.fields.map((f) => [f.id, startValue(f, false)]));
    setValues(fresh);
    setLive(fresh);
    setTouched({});
    setPressed(false);
    setSeen(false);
    setLast(null);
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
          <form className="clc-form" onSubmit={submit} onKeyDown={enterMovesOn} noValidate>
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
              <Field
                key={`${f.id}-${resetKey}`} field={f} value={values[f.id]} units={units}
                error={pressed || touched[f.id] ? errors[f.id] : undefined}
                carried={memory.values[f.id] === undefined ? memory.carried[f.id]?.from : undefined}
                onChange={(v) => set(f.id, v)} onTouch={() => touch(f.id)}
              />
            ))}
            <div className="clc-form__actions">
              <button className="clc-button" type="submit">{shown ? "See result" : "Calculate"}</button>
              <button className="clc-clear" type="button" onClick={clear}>Clear</button>
            </div>
            <p className="clc-form__private">Your answers stay on this page. We don&apos;t save or send them.</p>
          </form>

          <section className="clc-result" ref={resultRef} aria-label="Result">
            <p className="clc-sr" aria-live="polite">
              {shown && result ? `${result.label}: ${result.value} ${result.unit}` : ""}
            </p>
            {shown
              ? <Result key={run} calc={calc} result={shown} units={units} stale={!result} />
              : <Waiting slug={slug} done={done} total={total} next={next?.label} loading={Boolean(result) || ready} />}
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

      {/* Phones: the result is below the form, so show a peek of it at the bottom of the screen */}
      {shown && result && !resultInView && (
        <button type="button" className="clc-peek" onClick={toResult}>
          <span className="clc-peek__text">
            <span className="clc-peek__label">{result.label}</span>
            <span className="clc-peek__value">{result.value} {result.unit}</span>
          </span>
          <span className="clc-peek__go" aria-hidden="true">↓</span>
        </button>
      )}
    </div>
  );
}