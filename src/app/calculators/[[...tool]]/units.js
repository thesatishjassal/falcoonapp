// Save as: src/app/calculators/[[...tool]]/units.js
// Reads what people actually type, so they never have to convert anything themselves:
//   height  5'10  5 ft 10  5.10  1.78  178cm  70in
//   weight  11st 4  11.5 (stones)  154lb  70kg  70,5
//   numbers 10,000  10k   age 1990 (birth year)   minutes 1h 30  90 min
//   time    25:30  1:45:20  1h 45m
// Every value comes back in kg, cm or minutes, the same as calculators.js uses.

export const LB = 0.45359237;
export const IN = 2.54;
const r1 = (x) => Math.round(x * 10) / 10;
const NUM = "(\\d+(?:\\.\\d+)?)";
const re = (s) => new RegExp(`^${s}$`);
const PLAIN = /^(\d+\.?\d*|\.\d+)$/;

/* Lower case, smart quotes to plain ones, 10,000 to 10000 and 70,5 to 70.5 */
const tidy = (text) =>
  String(text ?? "")
    .trim()
    .toLowerCase()
    .replace(/[’‘′`]/g, "'")
    .replace(/[”“″]/g, '"')
    .replace(/''/g, '"')
    .replace(/(\d),(\d{3})(?!\d)/g, "$1$2")
    .replace(/(\d),(\d)/g, "$1.$2");

export const ftIn = (cm) => {
  const i = Math.round(cm / IN);
  return `${Math.floor(i / 12)} ft ${i % 12} in`;
};
export const stLb = (kg) => {
  const lb = Math.round(kg / LB);
  return `${Math.floor(lb / 14)} st ${lb % 14} lb`;
};
const hrMin = (mins) => {
  const t = Math.round(mins);
  return t >= 60 ? `${Math.floor(t / 60)} hr ${t % 60} min` : `${t} min`;
};

/* "5.10" almost always means 5 ft 10 in, not 5.1 feet */
function feetDot(plain) {
  const [f, d = ""] = plain.split(".");
  if (d === "") return { value: Number(f) * 12 * IN, note: `Read “${plain}” as ${f} ft 0 in` };
  if (d.length <= 2 && Number(d) <= 11) {
    return { value: (Number(f) * 12 + Number(d)) * IN, note: `Read “${plain}” as ${f} ft ${Number(d)} in` };
  }
  const cm = Number(plain) * 12 * IN;
  return { value: cm, note: `Read “${plain}” as ${ftIn(cm)}` };
}

/**
 * One box. kind: height | weight | length | kg | minutes | age | number.
 * boxUnit is the unit shown in the box (cm, kg, lb, in, ft, st).
 * Returns { value, note }: value is null when empty and NaN when it can't be read.
 */
export function readEntry(text, kind, boxUnit) {
  const t = tidy(text);
  if (!t) return { value: null };
  let m;

  if (kind === "height" || kind === "length") {
    if ((m = t.match(re(`${NUM}\\s*(?:'|ft|feet|foot)\\s*(?:${NUM}\\s*(?:"|in|ins|inch|inches)?)?`)))) {
      const cm = (Number(m[1]) * 12 + Number(m[2] ?? 0)) * IN;
      return { value: cm, note: boxUnit === "cm" ? `Converted from ${ftIn(cm)}` : null };
    }
    if ((m = t.match(re(`${NUM}\\s*(?:"|in|ins|inch|inches)`)))) {
      return { value: Number(m[1]) * IN, note: boxUnit === "cm" ? `Converted from ${m[1]} in` : null };
    }
    if ((m = t.match(re(`${NUM}\\s*(?:cm|cms)`)))) {
      return { value: Number(m[1]), note: boxUnit === "cm" ? null : `Converted from ${m[1]} cm` };
    }
    if ((m = t.match(re(`${NUM}\\s*(?:m|metres?|meters?)`)))) {
      return { value: Number(m[1]) * 100, note: `Converted from ${m[1]} m` };
    }
  }

  if (kind === "weight" || kind === "kg") {
    if ((m = t.match(re(`${NUM}\\s*(?:st|stone|stones)\\s*(?:${NUM}\\s*(?:lb|lbs|pounds?)?)?`)))) {
      const kg = (Number(m[1]) * 14 + Number(m[2] ?? 0)) * LB;
      return { value: kg, note: boxUnit === "st" ? null : `Converted from ${stLb(kg)}` };
    }
    if ((m = t.match(re(`${NUM}\\s*(?:lb|lbs|pounds?)`)))) {
      return { value: Number(m[1]) * LB, note: boxUnit === "lb" ? null : `Converted from ${m[1]} lb` };
    }
    if ((m = t.match(re(`${NUM}\\s*(?:kg|kgs|kilos?|kilograms?)`)))) {
      return { value: Number(m[1]), note: boxUnit === "kg" ? null : `Converted from ${m[1]} kg` };
    }
  }

  if (kind === "minutes") {
    if ((m = t.match(re(`${NUM}\\s*(?:h|hr|hrs|hours?)\\s*(?:${NUM}\\s*(?:m|min|mins|minutes?)?)?`)))) {
      const mins = Number(m[1]) * 60 + Number(m[2] ?? 0);
      return { value: mins, note: `Read as ${hrMin(mins)}` };
    }
    if ((m = t.match(re(`${NUM}\\s*(?:m|min|mins|minutes?)`)))) return { value: Number(m[1]) };
  }

  const plain = t.replace(/\s+/g, "");
  if (kind === "number" && (m = plain.match(/^(\d+(?:\.\d+)?)k$/))) return { value: Number(m[1]) * 1000 };
  if (!PLAIN.test(plain)) return { value: NaN };
  const n = Number(plain);

  /* Numbers that can't be centimetres: 1.78 is metres, 5.10 is feet and inches */
  if (kind === "height" && boxUnit === "cm") {
    if (n >= 1.2 && n <= 2.3) return { value: n * 100, note: `Read “${plain}” as ${r1(n * 100)} cm` };
    if (n >= 4 && n < 8) return feetDot(plain);
  }
  /* A birth year in the age box */
  const year = new Date().getFullYear();
  if (kind === "age" && n >= 1900 && n <= year) return { value: year - n, note: `Worked out from born in ${plain}` };

  if (boxUnit === "lb") return { value: n * LB };
  if (boxUnit === "in") return { value: n * IN };
  return { value: n };
}

/* Two boxes: feet and inches, or stones and pounds */
export function readPair(bigText, smallText, kind) {
  const per = kind === "height" ? 12 : 14;
  const size = kind === "height" ? IN : LB;
  const big = tidy(bigText), small = tidy(smallText);
  if (!big && !small) return { value: null };

  /* the whole thing typed into one box, e.g. 5'10, 178cm, 11st 4 or 70kg */
  for (const t of [big, small]) {
    if (/[a-z'"]/.test(t)) return readEntry(t, kind, kind === "height" ? "ft" : "st");
  }
  if ((big && !PLAIN.test(big)) || (small && !PLAIN.test(small))) return { value: NaN };
  if (kind === "height" && big && !small) {
    const n = Number(big);
    /* centimetres or metres typed into the feet box */
    if (n >= 100) return { value: n, note: `Read “${big}” as ${n} cm` };
    if (n >= 1.2 && n <= 2.3) return { value: n * 100, note: `Read “${big}” as ${r1(n * 100)} cm` };
    if (big.includes(".")) return feetDot(big);
  }
  return { value: (Number(big || 0) * per + Number(small || 0)) * size };
}

/* Back into two boxes, carrying over: 5 ft 14 in becomes 6 ft 2 in */
export function splitPair(value, kind, decimals = 0) {
  const per = kind === "height" ? 12 : 14;
  const size = kind === "height" ? IN : LB;
  const f = 10 ** decimals;
  const total = Math.round((value / size) * f) / f;
  let big = Math.floor(total / per);
  let small = Math.round((total - big * per) * f) / f;
  if (small >= per) { big += 1; small = 0; }
  return [String(big), String(small)];
}

/* Hours, minutes, seconds. Accepts 25:30, 1:45:20 or 1h 45m in any box. */
export function readDuration(hText, mText, sText) {
  const parts = [hText, mText, sText].map(tidy);
  if (parts.every((p) => !p)) return { value: null };
  const joined = parts.find((p) => /[:a-z]/.test(p));
  if (joined) {
    let m;
    if ((m = joined.match(/^(\d+):(\d{1,2}):(\d{1,2}(?:\.\d+)?)$/))) return { value: +m[1] * 60 + +m[2] + +m[3] / 60 };
    if ((m = joined.match(/^(\d+):(\d{1,2}(?:\.\d+)?)$/))) return { value: +m[1] + +m[2] / 60 };
    m = joined.match(/^(?:(\d+)\s*(?:h|hr|hrs|hours?))?\s*(?:(\d+)\s*(?:m|min|mins|minutes?))?\s*(?:(\d+(?:\.\d+)?)\s*(?:s|sec|secs|seconds?))?$/);
    if (m && (m[1] || m[2] || m[3])) return { value: (+m[1] || 0) * 60 + (+m[2] || 0) + (+m[3] || 0) / 60 };
    return { value: NaN };
  }
  if (parts.some((p) => p && !PLAIN.test(p))) return { value: NaN };
  const [h, m, s] = parts.map((p) => Number(p || 0));
  return { value: h * 60 + m + s / 60 };
}

/* 90 minutes becomes 1 hr 30 min 0 sec */
export function splitDuration(mins) {
  const total = Math.round(mins * 60);
  const h = Math.floor(total / 3600);
  return [h ? String(h) : "", String(Math.floor((total % 3600) / 60)), String(total % 60)];
}

/* The same answer in the other system, shown under the box as people type */
export function equivalent(kind, value, units) {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return null;
  switch (kind) {
    case "height": return units === "metric" ? ftIn(value) : `${Math.round(value)} cm`;
    case "weight":
      if (units === "metric") return `${stLb(value)} or ${Math.round(value / LB)} lb`;
      return units === "uk" ? `${r1(value)} kg or ${Math.round(value / LB)} lb` : `${r1(value)} kg or ${stLb(value)}`;
    case "length": return units === "metric" ? `${r1(value / IN)} in` : `${Math.round(value)} cm`;
    case "kg": return `${Math.round(value / LB)} lb`;
    case "minutes": return value >= 60 ? hrMin(value) : null;
    default: return null;
  }
}
