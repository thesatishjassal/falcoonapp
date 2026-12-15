// Save as: src/app/calculators/[[...tool]]/Pictures.jsx
// All drawings on the calculator page: the blank, filling and loading scene,
// and one result picture for each kind of answer.

/* ---------- Line icons, one for each calculator ---------- */
const DRAW = {
  flame: <path d="M12 3c.8 3.6 5.5 5.6 5.5 10.6a5.5 5.5 0 0 1-11 0c0-2.1 1-3.6 2.2-4.6.1 1.6.8 2.6 1.8 2.9C10 8.8 10.6 5.5 12 3z" />,
  pie: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v9l6.4 6.400M12 12H3" />
    </>
  ),
  egg: <path d="M7 12c0-4.2 2.2-8 5-8s5 3.8 5 8M5 12h14a7 7 0 0 1-14 0zM12 19v2M9 21h6" />,
  drop: <path d="M12 3s6.5 6.6 6.5 11.200a6.5 6.5 0 0 1-13 0C5.5 9.6 12 3 12 3zM9 14.500a3 3 0 0 0 3 3" />,
  shoe: <path d="M3 18v-8.500l3.5 1.500L10 7.500l3.5 4.5 5 1.700a3.6 3.6 0 0 1 2.5 3.400V18zM3 15h18M11 10l1.5-1.2" />,
  moon: <path d="M20 14.500A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.500z" />,
  bolt: <path d="M13 3L5 13.500h6L10 21l9-11h-6.500z" />,
  plate: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  watch: (
    <>
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 9.500v4l2.5 2M9.5 3h5M12 3v3" />
    </>
  ),
  heart: <path d="M12 20s-8.5-4.9-8.5-10.900A4.6 4.6 0 0 1 12 6.900a4.6 4.6 0 0 1 8.5 2.200C20.5 15.1 12 20 12 20zM7 12h2.500l1.5-2.5 2 5 1.5-2.500H17" />,
  scale: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8 10a5.5 5.5 0 0 1 8 0l-1.8 2H9.800zM12 12l.8-2" />
    </>
  ),
  tape: (
    <>
      <rect x="3" y="8" width="18" height="8" rx="1.5" />
      <path d="M7 8v3M10.3 8v4.500M13.7 8v3M17 8v4.5" />
    </>
  ),
  percent: (
    <>
      <circle cx="7.5" cy="7.5" r="2.8" />
      <circle cx="16.5" cy="16.5" r="2.8" />
      <path d="M18.5 5.500l-13 13" />
    </>
  ),
  flag: <path d="M6 21V4M6 5h12l-3 3.5 3 3.500H6" />,
  dumbbell: <path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12" />,
};
const ICON_OF = {
  calories: "flame", macros: "pie", protein: "egg", water: "drop", steps: "shoe", sleep: "moon",
  "calories-burned": "bolt", "one-rep-max": "dumbbell", plates: "plate", pace: "watch", "heart-rate": "heart",
  bmi: "scale", waist: "tape", "body-fat": "percent", "goal-date": "flag",
};
/* small icons floating around the main one */
const FRIENDS = {
  calories: ["egg", "pie", "drop"], macros: ["egg", "flame", "scale"], protein: ["dumbbell", "pie", "flame"],
  water: ["shoe", "bolt", "heart"], steps: ["flag", "watch", "heart"], sleep: ["watch", "heart", "drop"],
  "calories-burned": ["shoe", "heart", "watch"], "one-rep-max": ["plate", "bolt", "flag"], plates: ["dumbbell", "bolt", "scale"],
  pace: ["shoe", "flag", "heart"], "heart-rate": ["shoe", "bolt", "watch"], bmi: ["tape", "heart", "flag"],
  waist: ["scale", "heart", "flag"], "body-fat": ["tape", "scale", "dumbbell"], "goal-date": ["scale", "shoe", "heart"],
};

export function ToolIcon({ slug, size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {DRAW[ICON_OF[slug]]}
    </svg>
  );
}

const round = (x) => Math.round(x * 100) / 100;
const polar = (cx, cy, r, degrees) => {
  const a = ((degrees - 90) * Math.PI) / 180;
  return [round(cx + r * Math.cos(a)), round(cy + r * Math.sin(a))];
};
const arc = (cx, cy, r, from, to) => {
  const [x1, y1] = polar(cx, cy, r, from), [x2, y2] = polar(cx, cy, r, to);
  return `M${x1} ${y1}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`;
};

/* ---------- Blank, filling and loading ---------- */
export function Scene({ slug, done, total, loading }) {
  const gap = total > 1 ? 10 : 0;
  const friends = [[46, 52], [246, 44], [252, 164]];
  return (
    <svg className={`clc-scene${loading ? " clc-scene--loading" : ""}${done === total ? " clc-scene--ready" : ""}`} viewBox="0 0 300 216" aria-hidden="true" focusable="false">
      {friends.map(([x, y], i) => (
        <g key={i} className="clc-scene__friend" style={{ "--i": i }}>
          <g transform={`translate(${x - 15} ${y - 15}) scale(1.25)`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            {DRAW[FRIENDS[slug][i]]}
          </g>
        </g>
      ))}
      <circle cx="150" cy="108" r="70" className="clc-scene__disc" />
      <g className="clc-scene__ring">
        {Array.from({ length: total }, (_, i) => (
          <path key={i} d={arc(150, 108, 90, (i * 360) / total + gap / 2, ((i + 1) * 360) / total - gap / 2 - 0.01)} className={`clc-scene__step${i < done ? " clc-scene__step--done" : ""}`} />
        ))}
      </g>
      <g className="clc-scene__icon">
        <g transform="translate(105 63) scale(3.75)" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          {DRAW[ICON_OF[slug]]}
        </g>
      </g>
    </svg>
  );
}

/* ---------- Result pictures ---------- */
const GOLD = "#d0b477", WHITE = "#ffffff", STONE = "#8f8b81", SAND = "#efe3c6", STEEL = "#a9a69e", NIGHT = "#33312c", WATER = "#a6d0e4";
const PARTS = [GOLD, WHITE, STONE, SAND];

function Plate({ parts }) {
  let at = 0;
  const top = 88 - parts.length * 17;
  return (
    <>
      {/* fork and knife */}
      <g fill="none" stroke={STEEL} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 44v22a9 9 0 0 0 18 0V44M23 44v92" />
        <path d="M184 136V44c-9 6-12 22-12 42h12" />
      </g>
      <circle cx="102" cy="90" r="62" fill={NIGHT} />
      {parts.map(([name, , share], i) => {
        const from = at;
        at += share * 3.6;
        return <path key={name} className="clc-pic__draw" style={{ "--i": i }} pathLength="1" d={arc(102, 90, 46, from + 2, Math.min(at, 360) - 2)} fill="none" stroke={PARTS[i]} strokeWidth="22" />;
      })}
      {parts.map(([name, text], i) => (
        <g key={name} className="clc-pic__pop" style={{ "--i": i + 2 }}>
          <rect x="206" y={top + i * 36} width="11" height="11" rx="3" fill={PARTS[i]} />
          <text x="224" y={top + 10 + i * 36} fontSize="13" fill={WHITE}>{name}</text>
          <text x="224" y={top + 26 + i * 36} fontSize="14" fontWeight="700" fill={GOLD}>{text}</text>
        </g>
      ))}
    </>
  );
}

function Bowls({ count, text }) {
  const step = 300 / count, w = Math.min(step - 10, 66);
  return Array.from({ length: count }, (_, i) => {
    const x = 10 + step * i + step / 2;
    return (
      <g key={i} className="clc-pic__pop" style={{ "--i": i }}>
        <g transform={`translate(${x} 78)`}>
          <path d={`M${-w * 0.16} -34q-6 -8 0 -16M${w * 0.16} -34q-6 -8 0 -16`} fill="none" stroke={STEEL} strokeWidth="3" strokeLinecap="round" />
          <path d={`M${-w * 0.4} 0a${w * 0.4} ${w * 0.36} 0 0 1 ${w * 0.8} 0z`} fill={SAND} />
          <path d={`M${-w / 2} 0h${w}a${w / 2} ${w / 2} 0 0 1 ${-w} 0z`} fill={GOLD} />
        </g>
        <text x={x} y="142" fontSize={count === 5 ? 12 : 14} fontWeight="700" fill={WHITE} textAnchor="middle">{text}</text>
      </g>
    );
  });
}

function Glasses({ count }) {
  const perRow = count > 10 ? Math.ceil(count / 2) : Math.max(count, 6), rows = Math.ceil(count / perRow);
  const step = 300 / perRow, w = Math.min(step - 8, 32), h = rows > 1 ? 58 : 76;
  return Array.from({ length: count }, (_, i) => {
    const inRow = i < perRow ? Math.min(count, perRow) : count - perRow;
    const x = 160 - (inRow * step) / 2 + step * (i % perRow) + (step - w) / 2, y = rows > 1 ? 18 + Math.floor(i / perRow) * 76 : 46;
    const cup = (top) => `M${x + (top / h) * 4} ${y + top}L${x + 4} ${y + h}h${w - 8}L${x + w - (top / h) * 4} ${y + top}z`;
    return (
      <g key={i}>
        <path className="clc-pic__grow" style={{ "--i": i / 2 }} d={cup(h * 0.2)} fill={WATER} />
        <path d={cup(0)} fill="none" stroke={WHITE} strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    );
  });
}

function Path({ from, to }) {
  return (
    <>
      <path d="M0 150Q70 92 140 128T320 104V176H0z" fill={NIGHT} />
      <path className="clc-pic__draw" pathLength="1" d="M28 140C70 150 92 104 132 112S186 146 218 112S252 62 282 58" fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
      <circle cx="28" cy="140" r="8" fill={WHITE} />
      <g className="clc-pic__pop" style={{ "--i": 6 }}>
        <path d="M282 60V18" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
        <path d="M280 18h-38l9 11-9 11h38z" fill={GOLD} />
        <text x="282" y="148" fontSize="17" fontWeight="700" fill={WHITE} textAnchor="middle">{to}</text>
      </g>
      <text x="28" y="168" fontSize="13" fill={WHITE} textAnchor="middle">{from}</text>
    </>
  );
}

function Night({ from, to }) {
  return (
    <>
      <path d={arc(160, 146, 112, -90, 90)} fill="none" stroke={NIGHT} strokeWidth="16" />
      <path className="clc-pic__draw" pathLength="1" d={arc(160, 146, 112, -90, 90)} fill="none" stroke={GOLD} strokeWidth="16" />
      {[[118, 78, 3], [196, 66, 2.5], [222, 106, 2], [104, 116, 2], [172, 44 + 8, 2]].map(([x, y, r], i) => <circle key={i} className="clc-pic__pop" style={{ "--i": i + 2 }} cx={x} cy={y} r={r} fill={WHITE} />)}
      <g className="clc-pic__pop" style={{ "--i": 3 }}>
        <g transform="translate(128 76) scale(2.7)"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5z" fill={SAND} /></g>
      </g>
      <text x="48" y="170" fontSize="17" fontWeight="700" fill={WHITE} textAnchor="middle">{from}</text>
      <text x="272" y="170" fontSize="17" fontWeight="700" fill={WHITE} textAnchor="middle">{to}</text>
    </>
  );
}

function Flames({ level }) {
  return [0, 1, 2].map((i) => {
    const size = 3.6 + i * 1.3, on = i <= level;
    return (
      <g key={i} transform={`translate(${[18, 92, 188][i]} ${150 - 19.2 * size}) scale(${size})`}>
        <path className={on ? "clc-pic__grow" : undefined} style={{ "--i": i * 2 }} d="M12 3c.8 3.6 5.5 5.6 5.5 10.600a5.5 5.5 0 0 1-11 0c0-2.1 1-3.6 2.2-4.6.1 1.6.8 2.6 1.8 2.900C10 8.8 10.6 5.5 12 3z" fill={on ? GOLD : NIGHT} />
        {on && <path d="M12 12.500c.3 1.6 2.2 2.4 2.2 4.100a2.2 2.2 0 0 1-4.4 0c0-1.5 1.5-2.3 2.2-4.100z" fill={SAND} />}
      </g>
    );
  });
}

function Barbell({ plates }) {
  /* heaviest plates sit closest to the middle; very heavy bars get thinner plates */
  const w = Math.min(25, 84 / Math.max(plates.length, 1) - 2);
  return (
    <>
      <rect x="8" y="84" width="304" height="8" rx="4" fill={STEEL} />
      {[-1, 1].map((side) => (
        <g key={side}>
          <rect x={160 + side * 44 - 4} y="76" width="8" height="24" rx="2" fill={WHITE} />
          {plates.map((p, i) => {
            const height = 46 + Math.sqrt(p) * 16, x = 160 + side * (50 + i * (w + 2)) - (side < 0 ? w : 0);
            return (
              <g key={i} className="clc-pic__pop" style={{ "--i": i * 1.5 }}>
                <rect x={x} y={88 - height / 2} width={w} height={height} rx="5" fill={GOLD} />
                {w > 17 && <text x={x + w / 2} y="92.5" fontSize={String(p).length > 3 ? 10 : 13} fontWeight="700" fill="#0b0b0a" textAnchor="middle">{p}</text>}
              </g>
            );
          })}
        </g>
      ))}
    </>
  );
}

function Track({ text }) {
  const lane = (r) => `M160 ${88 + r}H${94}A${r} ${r} 0 0 1 94 ${88 - r}H226A${r} ${r} 0 0 1 226 ${88 + r}H160`;
  return (
    <>
      <path d={lane(66)} fill="none" stroke={NIGHT} strokeWidth="26" />
      <path d={lane(66)} fill="none" stroke={STEEL} strokeWidth="1.5" strokeDasharray="6 7" />
      <path className="clc-pic__draw" pathLength="1" d={lane(66)} fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
      <path d="M160 141v26" stroke={WHITE} strokeWidth="5" />
      <text x="160" y="98" fontSize="34" fontWeight="700" fill={WHITE} textAnchor="middle">{text}</text>
    </>
  );
}

function Zones({ bars }) {
  return bars.map((bpm, i) => {
    const h = 34 + i * 24, x = 14 + i * 60;
    return (
      <g key={i}>
        <rect className="clc-pic__grow" style={{ "--i": i * 1.5 }} x={x} y={152 - h} width="52" height={h} rx="7" fill={i === 1 ? GOLD : i > 2 ? WHITE : STEEL} />
        <text x={x + 26} y={142} fontSize="15" fontWeight="700" fill="#0b0b0a" textAnchor="middle">{bpm}</text>
        <text x={x + 26} y="170" fontSize="13" fill={WHITE} textAnchor="middle">Zone {i + 1}</text>
      </g>
    );
  });
}

function Gauge({ value, min, max, bands }) {
  const turn = (x) => ((Math.min(Math.max(x, min), max) - min) / (max - min)) * 180 - 90;
  const found = bands.findIndex(([to]) => value < to), active = found < 0 ? bands.length - 1 : found;
  return (
    <>
      {bands.map(([to, name], i) => (
        <path key={name} d={arc(160, 150, 112, turn(i ? bands[i - 1][0] : min) + 1.2, turn(to) - 1.2)} fill="none" stroke={i === active ? GOLD : "#4a4842"} strokeWidth={i === active ? 30 : 22} />
      ))}
      {bands.slice(0, -1).map(([to]) => {
        const [x, y] = polar(160, 150, 138, turn(to));
        return <text key={to} x={x} y={y + 4} fontSize="13" fill={WHITE} textAnchor="middle">{to}</text>;
      })}
      <g className="clc-pic__needle" style={{ "--turn": `${round(turn(value))}deg` }}>
        <path d="M154 150L160 62l6 88z" fill={WHITE} />
      </g>
      <circle cx="160" cy="150" r="11" fill={WHITE} />
    </>
  );
}

function Dots({ value }) {
  return Array.from({ length: 100 }, (_, i) => (
    <circle key={i} className={i < value ? "clc-pic__pop" : undefined} style={{ "--i": i / 6 }} cx={17 + (i % 20) * 15} cy={46 + Math.floor(i / 20) * 21} r="5.5" fill={i < value ? GOLD : "#4a4842"} />
  ));
}

function Goal({ from, to, down }) {
  const y1 = down ? 48 : 128, y2 = down ? 128 : 48;
  const point = (t) => [38 + 226 * t, y1 + (y2 - y1) * (t * t * (3 - 2 * t))];
  const line = Array.from({ length: 25 }, (_, i) => point(i / 24).map(round).join(" ")).join("L");
  return (
    <>
      <path d={`M${line}V156H38z`} fill={NIGHT} />
      <path className="clc-pic__draw" pathLength="1" d={`M${line}`} fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
      {[0, 0.25, 0.5, 0.75].map((t, i) => <circle key={t} className="clc-pic__pop" style={{ "--i": i * 1.5 }} cx={point(t)[0]} cy={point(t)[1]} r={i ? 5 : 8} fill={WHITE} />)}
      <g className="clc-pic__pop" style={{ "--i": 6 }}>
        <path d={`M264 ${y2}v-42`} stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
        <path d={`M266 ${y2 - 42}h36l-9 10 9 10h-36z`} fill={GOLD} />
      </g>
      <text x="22" y={y1 - 16} fontSize="15" fontWeight="700" fill={WHITE}>{from}</text>
      <text x="264" y={y2 + 24} fontSize="15" fontWeight="700" fill={WHITE} textAnchor="middle">{to}</text>
    </>
  );
}

const KINDS = { plate: Plate, bowls: Bowls, glasses: Glasses, path: Path, night: Night, flames: Flames, barbell: Barbell, track: Track, zones: Zones, gauge: Gauge, dots: Dots, goal: Goal };

export function Picture({ picture, show }) {
  const { type, caption, ...data } = picture;
  const Kind = KINDS[type];
  if (type === "goal") { data.from = show(data.from); data.to = show(data.to); }
  let text = caption;
  if (type === "gauge") text = (data.bands.find(([to]) => data.value < to) ?? data.bands.at(-1))[1];
  return (
    <figure className="clc-pic">
      <svg className="clc-pic__art" viewBox="0 0 320 176" aria-hidden="true" focusable="false"><Kind {...data} /></svg>
      <figcaption className={`clc-pic__caption${type === "gauge" ? " clc-pic__caption--big" : ""}`}>{text}</figcaption>
    </figure>
  );
}
