// Save as: src/app/calculators/[[...tool]]/calculators.js
// Every calculator is one entry in this list. Add an entry and it appears on the page.
// All sums use kg, cm and minutes. The page converts stones, pounds, feet and inches.

const n0 = (x) => Math.round(x).toLocaleString("en-GB");
const n1 = (x) => (Math.round(x * 10) / 10).toLocaleString("en-GB");
const n2 = (x) => (Math.round(x * 100) / 100).toLocaleString("en-GB");
const near = (x, step) => Math.round(x / step) * step;
const pad = (x) => String(x).padStart(2, "0");
const clock = (mins) => {
  const total = Math.round(mins * 60);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
};
/* Fewest plates for one side of a bar */
const load = (kg) => {
  let left = kg;
  const plates = [];
  for (const p of [25, 20, 15, 10, 5, 2.5, 1.25]) while (left >= p - 1e-9) { plates.push(p); left -= p; }
  return { plates, left };
};
const bmiOf = (kg, cm) => kg / (cm / 100) ** 2;

/* ---------- Questions used by more than one calculator ---------- */
const sex = {
  id: "sex", type: "choice", label: "Sex", hint: "The formula uses different numbers for each.",
  options: [["female", "Female"], ["male", "Male"]], error: "Choose one to use the right formula.",
};
const age = { id: "age", type: "number", label: "Age", unit: "years", min: 18, max: 100, hint: "Or type the year you were born.", error: "Enter an age from 18 to 100. These sums are for adults." };
const height = { id: "height", type: "height", label: "Height", hint: "Type it any way, like 178, 1.78 or 5'10.", min: 120, max: 230, error: "Enter a height from 120 to 230 cm (3 ft 11 in to 7 ft 6 in)." };
const weight = { id: "weight", type: "weight", label: "Weight", min: 35, max: 300, error: "Enter a weight from 35 to 300 kg (5 st 8 lb to 47 st)." };
const activity = {
  id: "activity", type: "select", label: "How active are you?", initial: "1.375",
  options: [
    ["1.2", "Mostly sitting, little exercise"],
    ["1.375", "Light exercise 1 to 3 days a week"],
    ["1.55", "Moderate exercise 3 to 5 days a week"],
    ["1.725", "Hard exercise 6 to 7 days a week"],
    ["1.9", "Physical job plus hard training"],
  ],
};
const goal = { id: "goal", type: "choice", label: "Your goal", initial: "maintain", options: [["lose", "Lose fat"], ["maintain", "Stay the same"], ["gain", "Build muscle"]] };

/* ---------- Who the calculators are for ---------- */
export const ROLES = [
  ["all", "Everyone"],
  ["trainer", "Personal trainers"],
  ["nutrition", "Nutritionists"],
  ["strength", "Strength coaches"],
  ["running", "Running coaches"],
  ["wellness", "Yoga and wellness"],
];
const ROLE_TOOLS = {
  trainer: ["calories", "macros", "protein", "calories-burned", "one-rep-max", "heart-rate", "bmi", "waist", "body-fat", "goal-date"],
  nutrition: ["calories", "macros", "protein", "water", "bmi", "waist", "body-fat", "goal-date"],
  strength: ["one-rep-max", "plates", "protein", "macros", "calories", "body-fat"],
  running: ["pace", "heart-rate", "calories-burned", "water", "steps", "sleep"],
  wellness: ["sleep", "water", "steps", "calories-burned", "heart-rate", "waist"],
};
/* the first one in each list above opens when that group is chosen */
export const firstFor = (role) => ROLE_TOOLS[role]?.[0] ?? "calories";
export const forRole = (role) => CALCULATORS.filter((c) => role === "all" || ROLE_TOOLS[role].includes(c.slug));

/* ---------- Official sources, shown under each calculator ---------- */
const NICE = ["UK: NICE guideline NG246", "https://www.nice.org.uk/guidance/NG246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity"];
const EFSA = ["Europe: EFSA intake values", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4713949/table/Tab1"];
const NAM = ["USA and Canada: National Academies", "https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk"];
const MET = ["2024 Adult Compendium of Physical Activities", "https://pacompendium.com/"];

export const GROUPS = ["Every day", "Workouts", "Body and goals"];

export const CALCULATORS = [
  /* ================= EVERY DAY ================= */
  {
    slug: "calories", group: "Every day", name: "Daily calories",
    intro: "How much to eat to lose fat, stay the same or build muscle.",
    fields: [
      sex, age, height, weight, activity,
      { id: "bodyFat", type: "number", label: "Body fat", unit: "%", min: 5, max: 60, optional: true, hint: "Leave empty if you don't know it. Adding it makes the result more personal.", error: "Enter 5 to 60%, or leave it empty." },
    ],
    run: (v) => {
      const bmr = v.bodyFat
        ? 370 + 21.6 * v.weight * (1 - v.bodyFat / 100)
        : 10 * v.weight + 6.25 * v.height - 5 * v.age + (v.sex === "male" ? 5 : -161);
      const keep = bmr * Number(v.activity);
      const floor = v.sex === "male" ? 1500 : 1200;
      const lose = Math.max(keep * 0.8, floor);
      const canLose = bmiOf(v.weight, v.height) >= 18.5 && lose < keep;
      return {
        label: "To stay the same weight", value: n0(near(keep, 10)), unit: "calories a day",
        picture: { type: "plate", caption: "One way to split your day", parts: [["Breakfast", 25], ["Lunch", 30], ["Dinner", 30], ["Snacks", 15]].map(([name, share]) => [name, n0(near((keep * share) / 100, 10)), share]) },
        rows: [
          ["Likely range", `${n0(near(keep * 0.9, 10))} to ${n0(near(keep * 1.1, 10))}`],
          ...(canLose ? [["To lose fat slowly", `${n0(near(lose, 10))} a day`]] : []),
          ["To build muscle", `${n0(near(keep * 1.1, 10))} a day`],
          ["Your body at rest", `${n0(near(bmr, 10))} a day`],
        ],
        /* fills in Daily calories on the Macros calculator */
        carry: keep >= 1200 && keep <= 6000 ? { calories: { value: near(keep, 10), from: "Daily calories" } } : undefined,
        warn: canLose ? null : "We have not shown a fat-loss target because it would be too low for your details. Speak to your GP or a dietitian before cutting calories.",
      };
    },
    how: "Uses the Mifflin-St Jeor formula, or Katch-McArdle if you add your body fat, multiplied by your activity level. Fat loss is 20% below that and muscle gain is 10% above. Real needs vary, so check your weight for 2 to 3 weeks and adjust.",
    sources: [["Mifflin-St Jeor equation (1990)"], ["Katch-McArdle equation"]],
  },
  {
    slug: "macros", group: "Every day", name: "Macros",
    intro: "Split your daily calories into protein, carbs and fat.",
    fields: [
      { id: "calories", type: "number", label: "Daily calories", unit: "kcal", min: 1200, max: 6000, hint: "Not sure? Use the Daily calories calculator first.", error: "Enter daily calories from 1,200 to 6,000." },
      weight, goal,
    ],
    run: (v) => {
      const perKg = { lose: 2, maintain: 1.6, gain: 1.8 }[v.goal];
      const protein = Math.min(v.weight * perKg, (v.calories * 0.35) / 4);
      const fat = (v.calories * 0.3) / 9;
      const carbs = (v.calories - protein * 4 - fat * 9) / 4;
      const share = (kcal) => Math.round((kcal / v.calories) * 100);
      return {
        label: "Protein", value: n0(protein), unit: "grams a day",
        picture: { type: "plate", caption: "Your plate for the day", parts: [["Protein", `${n0(protein)} g`, share(protein * 4)], ["Carbs", `${n0(carbs)} g`, share(carbs * 4)], ["Fat", `${n0(fat)} g`, share(fat * 9)]] },
        rows: [["From protein", `${share(protein * 4)}% of calories`], ["From carbs", `${share(carbs * 4)}% of calories`], ["From fat", `${share(fat * 9)}% of calories`]],
      };
    },
    how: "Protein is set from your weight and goal, up to 35% of calories. Fat is 30% of calories and carbs fill the rest.",
    sources: [["International Society of Sports Nutrition, protein position"], ["4 kcal per gram for protein and carbs, 9 for fat"]],
  },
  {
    slug: "protein", group: "Every day", name: "Protein",
    intro: "How much protein to eat a day, and how much per meal.",
    fields: [
      weight,
      { id: "proteinGoal", type: "select", label: "What fits you best?", initial: "active", options: [["general", "I don't exercise much"], ["active", "I exercise most weeks"], ["muscle", "I lift weights to build muscle"], ["fatloss", "I'm losing fat and training"]] },
      { id: "meals", type: "choice", label: "Meals a day", initial: "4", options: [["3", "3"], ["4", "4"], ["5", "5"]] },
    ],
    run: (v) => {
      const [lo, hi] = { general: [0.83, 1], active: [1.2, 1.6], muscle: [1.6, 2], fatloss: [1.6, 2] }[v.proteinGoal];
      const a = near(v.weight * lo, 5), b = near(v.weight * hi, 5), m = Number(v.meals);
      return {
        label: "Aim for", value: `${a} to ${b}`, unit: "grams a day",
        picture: { type: "bowls", count: m, text: `${n0(a / m)} to ${n0(b / m)} g`, caption: "At each meal" },
        rows: [["UK minimum", `${n0(v.weight * 0.75)} g`], ["WHO and Europe minimum", `${n0(v.weight * 0.83)} g`], ["USA minimum", `${n0(v.weight * 0.8)} g`], ["100 g cooked chicken breast", "about 31 g"], ["2 medium eggs", "about 13 g"]],
      };
    },
    how: "Official minimums for adults are 0.75 g per kg of body weight in the UK, 0.8 g in the USA and 0.83 g from the WHO. People who train regularly usually aim for 1.2 to 2 g per kg.",
    sources: [["Europe and WHO: protein reference values", "https://knowledge4policy.ec.europa.eu/health-promotion-knowledge-gateway/dietary-protein-intake-adults-3_en"], ["International Society of Sports Nutrition, protein position"]],
    note: "If you have kidney disease, ask your doctor before eating more protein.",
  },
  {
    slug: "water", group: "Every day", name: "Water",
    intro: "A simple daily drinking target, with extra for exercise.",
    fields: [
      sex,
      { id: "region", type: "select", label: "Guideline to use", initial: "eu", options: [["eu", "UK and Europe"], ["us", "USA and Canada"]] },
      { id: "exercise", type: "number", label: "Exercise today", unit: "minutes", min: 0, max: 300, initial: "0", error: "Enter 0 to 300 minutes." },
    ],
    run: (v) => {
      const total = { eu: { female: 2, male: 2.5 }, us: { female: 2.7, male: 3.7 } }[v.region][v.sex];
      const drinks = total * 800;
      const extra = (v.exercise / 60) * 500;
      const glasses = Math.round((drinks + extra) / 250);
      return {
        label: "Drink about", value: n1((drinks + extra) / 1000), unit: "litres a day",
        picture: { type: "glasses", count: glasses, caption: `${glasses} glasses of 250 ml` },
        rows: [["Guideline with water from food", `${n1(total)} litres`], ["From drinks", `${n1(drinks / 1000)} litres`], ["Extra for exercise", `${n0(extra)} ml`]],
      };
    },
    how: "Uses the official daily amount for adults. About 80% comes from drinks and 20% from food. We add 500 ml for each hour of exercise. Tea, coffee and milk count too, and you need more in hot weather.",
    sources: [EFSA, NAM],
    note: "If you have a heart or kidney condition, follow your doctor's advice on fluids.",
  },
  {
    slug: "steps", group: "Every day", name: "Steps",
    intro: "Turn your steps into distance and calories.",
    fields: [{ id: "steps", type: "number", label: "Steps", unit: "steps", min: 100, max: 100000, hint: "Typing 10k works too.", error: "Enter 100 to 100,000 steps." }, height, weight],
    run: (v) => {
      const km = (v.steps * v.height * 0.414) / 100000;
      return { label: "You walked about", value: n1(km), unit: "km", picture: { type: "path", from: "Start", to: `${n1(km)} km`, caption: `${n0(v.steps)} steps` }, rows: [["In miles", n1(km / 1.609344)], ["Calories burned", `about ${n0(near((3.8 * v.weight * v.steps) / 6000, 5))}`], ["Walking time", `about ${n0(v.steps / 100)} min`]] };
    },
    how: "Step length is estimated as 41% of your height. Calories and time assume a steady walk of 100 steps a minute.",
    sources: [MET],
  },
  {
    slug: "sleep", group: "Every day", name: "Bedtime",
    intro: "When to go to bed so you wake up rested.",
    fields: [{ id: "wake", type: "time", label: "I need to wake up at", initial: "07:00", error: "Choose a wake-up time." }],
    run: (v) => {
      const [h, m] = v.wake.split(":").map(Number);
      const bed = (hours) => { const t = (h * 60 + m - hours * 60 - 15 + 2880) % 1440; return `${pad(Math.floor(t / 60))}:${pad(t % 60)}`; };
      return { label: "Go to bed at", value: bed(8), unit: "for 8 hours of sleep", picture: { type: "night", from: bed(8), to: v.wake, caption: "8 hours of sleep" }, rows: [["For 9 hours", bed(9)], ["For 7 hours", bed(7)]] };
    },
    how: "Most adults need 7 to 9 hours of sleep. Each time includes 15 minutes to fall asleep.",
    sources: [["American Academy of Sleep Medicine, 7 hours or more for adults"]],
  },

  /* ================= WORKOUTS ================= */
  {
    slug: "calories-burned", group: "Workouts", name: "Calories burned",
    intro: "What a workout burns for your body weight.",
    fields: [
      { id: "sport", type: "select", label: "Activity", initial: "4.8", options: [
        ["3.8", "Walking, normal pace"], ["4.8", "Walking, brisk"], ["8.5", "Running, 8 km/h (5 mph)"], ["9.3", "Running, 10 km/h (6 mph)"], ["11.0", "Running, 11 km/h (7 mph)"],
        ["8.0", "Cycling, 19 to 22 km/h"], ["6.0", "Exercise bike, moderate to hard"], ["5.8", "Swimming, easy laps"], ["9.8", "Swimming, fast laps"],
        ["3.5", "Weights, 8 to 15 reps"], ["6", "Weights, hard session"], ["5", "Circuit training, moderate"], ["7.5", "Circuit training, hard"], ["7.0", "HIIT, moderate"], ["11", "HIIT, very hard"],
        ["5.0", "Cross trainer or rowing machine"], ["7", "Football, casual"], ["5.5", "Badminton, social"], ["4.80", "Cricket"], ["2.3", "Yoga, Hatha"], ["4.0", "Yoga, power"], ["2.8", "Pilates"],
      ] },
      { id: "minutes", type: "number", label: "Time", unit: "minutes", min: 1, max: 600, error: "Enter 1 to 600 minutes." },
      weight,
    ],
    run: (v) => {
      const perMin = (Number(v.sport) * v.weight) / 60;
      const met = Number(v.sport), level = met < 3 ? 0 : met < 6 ? 1 : 2;
      const weekly = level === 2 ? 75 : 150;
      return {
        label: "You burned about", value: n0(near(perMin * v.minutes, 5)), unit: "calories",
        /* fills in exercise minutes on the Water calculator */
        carry: v.minutes <= 300 ? { exercise: { value: v.minutes, from: "Calories burned" } } : undefined,
        picture: { type: "flames", level, caption: ["Light activity", "Moderate activity", "Vigorous activity"][level] },
        rows: [
          ["Every 10 minutes", `about ${n0(perMin * 10)}`], ["Above resting", `about ${n0(near(((met - 1) * v.weight * v.minutes) / 60, 5))}`],
          ...(level ? [["Of the weekly target", `${Math.round((v.minutes / weekly) * 100)}% of ${weekly} min`]] : []),
        ],
      };
    },
    how: "Uses MET values, the standard measure of how hard an activity is. Your fitness and effort change the real number, so treat it as a guide. The WHO and NHS suggest at least 150 minutes of moderate or 75 minutes of vigorous activity a week.",
    sources: [MET, ["World Health Organization, physical activity guidelines (2020)"]],
  },
  {
    slug: "one-rep-max", group: "Workouts", name: "One-rep max",
    intro: "Estimate your heaviest single lift without testing it.",
    fields: [
      { id: "lifted", type: "number", label: "Weight lifted", unit: "kg", min: 1, max: 500, step: "any", error: "Enter 1 to 500 kg." },
      { id: "reps", type: "number", label: "Reps you completed", unit: "reps", min: 1, max: 12, hint: "Most accurate with 10 reps or fewer.", error: "Enter 1 to 12 reps." },
    ],
    run: (v) => {
      const epley = v.reps === 1 ? v.lifted : v.lifted * (1 + v.reps / 30);
      const brzycki = (v.lifted * 36) / (37 - v.reps);
      const max = (epley + brzycki) / 2;
      const at = (p) => `${n1(near(max * p, 0.5))} kg`;
      return { label: "Estimated one-rep max", value: n1(near(max, 0.5)), unit: "kg", picture: { type: "barbell", plates: max >= 22.5 ? load((max - 20) / 2).plates : [], caption: "On a 20 kg bar, each side" }, rows: [["Likely range", v.reps === 1 ? "You lifted it once" : `${n1(near(Math.min(epley, brzycki), 0.5))} to ${n1(near(Math.max(epley, brzycki), 0.5))} kg`], ["90%, heavy", at(0.9)], ["80%, strength", at(0.8)], ["70%, muscle", at(0.7)], ["60%, warm-up", at(0.6)]] };
    },
    how: "Uses the average of two common formulas, Epley and Brzycki. If you test a true max, warm up well and have someone spot you.",
    sources: [["Epley formula (1985)"], ["Brzycki formula (1993)"]],
  },
  {
    slug: "plates", group: "Workouts", name: "Plate loader",
    intro: "Which plates to put on each side of the bar.",
    fields: [
      { id: "target", type: "number", label: "Total weight", unit: "kg", min: 10, max: 500, step: "any", error: "Enter 10 to 500 kg." },
      { id: "bar", type: "choice", label: "Bar", initial: "20", options: [["20", "20 kg"], ["15", "15 kg"], ["10", "10 kg"]] },
    ],
    check: (v) => (v.target < Number(v.bar) ? { target: `Enter at least ${v.bar} kg, the weight of the bar.` } : null),
    run: (v) => {
      const { plates, left } = load((v.target - Number(v.bar)) / 2);
      const total = v.target - left * 2;
      const count = [...new Set(plates)].map((p) => [`${p} kg`, `${plates.filter((x) => x === p).length} each side`]);
      return {
        label: "Load each side with", value: n2((total - Number(v.bar)) / 2), unit: "kg", picture: { type: "barbell", plates, caption: plates.length ? "Both sides the same" : "Just the bar" }, rows: count,
        warn: left > 0.001 ? `The closest you can load is ${n2(total)} kg.` : null,
      };
    },
    how: "Uses standard plates from 25 kg down to 1.25 kg. Add the weight of your collars if you count them.",
  },
  {
    slug: "pace", group: "Workouts", name: "Running pace",
    intro: "Your pace per km and mile, and times for other races.",
    fields: [
      { id: "distance", type: "select", label: "Distance", initial: "5", options: [["1.609344", "1 mile"], ["5", "5 km"], ["10", "10 km"], ["21.0975", "Half marathon"], ["42.195", "Marathon"]] },
      { id: "time", type: "duration", label: "Your time", min: 2, max: 1440, hint: "You can also type it in one box, like 25:30 or 1:45:00.", error: "Enter your time, for example 25 minutes." },
    ],
    /* catches 1:45 typed for a half marathon, which reads as 1 min 45 sec */
    check: (v) => (v.time / Number(v.distance) < 2.6 ? { time: "That is faster than the world record. For hours, type it like 1:45:00." } : null),
    run: (v) => {
      const d = Number(v.distance), pace = v.time / d;
      const others = [[5, "5 km"], [10, "10 km"], [21.0975, "Half marathon"], [42.195, "Marathon"]].filter(([x]) => x !== d);
      return { label: "Your pace", value: clock(pace), unit: "per km", rows: [["Per mile", clock(pace * 1.609344)], ["Speed", `${n1(60 / pace)} km/h`], ...others.map(([x, l]) => [`Predicted ${l}`, clock(v.time * (x / d) ** 1.06)])],
        picture: { type: "track", text: clock(pace * 0.4), caption: "For one 400 m lap" } };
    },
    how: "Predicted times use the Riegel formula, which allows for slowing down over longer races. They assume you have trained for the distance.",
    sources: [["Riegel race prediction formula (1981)"]],
  },
  {
    slug: "heart-rate", group: "Workouts", name: "Heart rate zones",
    intro: "The heart rate to aim for in easy, steady and hard sessions.",
    fields: [age, { id: "rest", type: "number", label: "Resting heart rate", unit: "bpm", min: 35, max: 110, hint: "Count your pulse for 60 seconds when you wake up.", error: "Enter 35 to 110 beats a minute." }],
    run: (v) => {
      const max = 208 - 0.7 * v.age;
      const at = (p) => Math.round(v.rest + (max - v.rest) * p);
      const z = (a, b) => `${at(a)} to ${at(b)} bpm`;
      return { label: "Steady, zone 2", value: `${at(0.6)} to ${at(0.7)}`, unit: "beats a minute", picture: { type: "zones", bars: [0.5, 0.6, 0.7, 0.8, 0.9].map(at), caption: "Where each zone starts" }, rows: [["Zone 1, very easy", z(0.5, 0.6)], ["Zone 2, steady", z(0.6, 0.7)], ["Zone 3, moderate", z(0.7, 0.8)], ["Zone 4, hard", z(0.8, 0.9)], ["Zone 5, all out", z(0.9, 1)], ["Estimated maximum", `${Math.round(max)} bpm`]] };
    },
    how: "Maximum heart rate is estimated as 208 minus 0.7 times your age. Zones also use your resting heart rate (the Karvonen method). Your real maximum can be about 10 beats higher or lower.",
    sources: [["Tanaka maximum heart rate formula (2001)"], ["Karvonen heart rate reserve method"]],
    note: "Some medicines, such as beta blockers, change your heart rate. If you take one or have a heart condition, ask your doctor for your safe range.",
  },

  /* ================= BODY AND GOALS ================= */
  {
    slug: "bmi", group: "Body and goals", name: "BMI",
    intro: "Check whether your weight is in a healthy range for your height.",
    fields: [
      height, weight,
      { id: "standard", type: "select", label: "Guideline to use", initial: "who", hint: "Health risks start at a lower BMI for some backgrounds.", options: [["who", "International (WHO), most adults"], ["uk", "UK (NICE): Asian, Black or Middle Eastern background"], ["india", "India: national guideline"]] },
    ],
    run: (v) => {
      const [over, obese] = { who: [25, 30], uk: [23, 27.5], india: [23, 25] }[v.standard];
      const b = Math.round(bmiOf(v.weight, v.height) * 10) / 10, sq = (v.height / 100) ** 2;
      return {
        label: "Your BMI", value: b.toFixed(1), unit: "",
        picture: { type: "gauge", value: b, min: 15, max: 40, bands: [[18.5, "Underweight"], [over, "Healthy weight"], [obese, "Overweight"], [40, "Obese"]] },
        rows: [["Healthy weight for your height", { kg: [Math.ceil(18.5 * sq * 10) / 10, Math.floor((over - 0.1) * sq * 10) / 10] }]],
        warn: b < 18.5 ? "This is below the healthy range. Your GP can check why and help you." : null,
      };
    },
    how: "BMI is weight in kg divided by height in metres squared. It does not tell muscle from fat, so it can read high for people who lift weights.",
    note: "Overweight starts at 25 in the international guideline, and at 23 in the UK one for Asian, Black and Middle Eastern backgrounds and in India. BMI is not suitable during pregnancy.",
    sources: [["World Health Organization BMI classes"], NICE, ["India: consensus statement for Asian Indians", "https://pubmed.ncbi.nlm.nih.gov/19582986/"]],
  },
  {
    slug: "waist", group: "Body and goals", name: "Waist to height",
    intro: "A quick check of the fat around your middle.",
    fields: [{ id: "waist", type: "length", label: "Waist", min: 45, max: 200, hint: "Measure just above your belly button, after breathing out.", error: "Enter a waist from 45 to 200 cm (18 to 78 in)." }, height],
    run: (v) => {
      const r = Math.round((v.waist / v.height) * 100) / 100;
      return {
        label: "Your ratio", value: r.toFixed(2), unit: "",
        picture: { type: "gauge", value: r, min: 0.3, max: 0.75, bands: [[0.4, "Low"], [0.5, "Healthy"], [0.6, "Increased risk"], [0.75, "High risk"]] },
        rows: [["Keep your waist under", { cm: v.height / 2 }]],
      };
    },
    how: "Waist divided by height. UK health guidance (NICE) suggests keeping your waist to less than half your height.",
    sources: [NICE],
    note: "Not suitable during pregnancy.",
  },
  {
    slug: "body-fat", group: "Body and goals", name: "Body fat",
    intro: "Estimate your body fat with a tape measure.",
    fields: [
      sex, height,
      { id: "neck", type: "length", label: "Neck", min: 20, max: 70, hint: "Just below your Adam's apple.", error: "Enter a neck size from 20 to 70 cm (8 to 27 in)." },
      { id: "waist", type: "length", label: "Waist", min: 45, max: 200, hint: "Men at the belly button, women at the narrowest point.", error: "Enter a waist from 45 to 200 cm (18 to 78 in)." },
      { id: "hip", type: "length", label: "Hips", min: 60, max: 200, hint: "At the widest point.", error: "Enter a hip size from 60 to 200 cm (24 to 78 in).", when: (v) => v.sex === "female" },
    ],
    check: (v) => {
      const size = v.sex === "male" ? v.waist - v.neck : v.waist + v.hip - v.neck;
      return size < 20 ? { waist: "Check your waist and neck. The waist should be clearly bigger." } : null;
    },
    run: (v) => {
      const L = Math.log10;
      const bf = v.sex === "male"
        ? 495 / (1.0324 - 0.19077 * L(v.waist - v.neck) + 0.15456 * L(v.height)) - 450
        : 495 / (1.29579 - 0.35004 * L(v.waist + v.hip - v.neck) + 0.221 * L(v.height)) - 450;
      if (!(bf >= 3 && bf <= 65)) return { label: "We could not estimate this", value: "Check sizes", unit: "", warn: "These measurements give a result that isn't realistic. Measure again and keep the tape level." };
      /* fills in the optional body fat question on Daily calories */
      const carry = bf >= 5 && bf <= 60 ? { bodyFat: { value: Math.round(bf * 10) / 10, from: "Body fat" } } : undefined;
      return { carry, label: "Estimated body fat", value: n1(bf), unit: "%", picture: { type: "dots", value: Math.round(bf), caption: `About ${Math.round(bf)} in every 100` }, rows: [["Likely range", `${n0(Math.max(bf - 4, 2))} to ${n0(bf + 4)}%`]] };
    },
    how: "Uses the US Navy tape method, which is usually within 3 to 4 points of a proper scan. Use it to follow your own change over time.",
    sources: [["US Navy body fat equations, Hodgdon and Beckett (1984)"]],
  },
  {
    slug: "goal-date", group: "Body and goals", name: "Goal date",
    intro: "See when you could reach your target weight at a safe pace.",
    fields: [
      weight,
      { ...weight, id: "targetWeight", label: "Target weight" },
      height,
      { id: "weekly", type: "choice", label: "Change each week", initial: "0.5", options: [["0.25", "0.25 kg"], ["0.5", "0.5 kg"], ["0.75", "0.75 kg"], ["1", "1 kg"]] },
    ],
    check: (v) => {
      if (Math.abs(v.weight - v.targetWeight) < 0.5) return { targetWeight: "Enter a target that is different from your weight now." };
      if (v.targetWeight < v.weight && bmiOf(v.targetWeight, v.height) < 18.5) return { targetWeight: "This target is below the healthy range for your height. Choose a higher one." };
      return null;
    },
    run: (v) => {
      const diff = Math.abs(v.weight - v.targetWeight), weeks = Math.ceil(diff / Number(v.weekly) - 1e-9);
      const day = new Date(); day.setDate(day.getDate() + weeks * 7);
      return {
        label: "You could get there by", value: day.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), unit: "", small: true,
        picture: { type: "goal", from: { kg: v.weight }, to: { kg: v.targetWeight }, down: v.weight > v.targetWeight, caption: `${weeks} ${weeks === 1 ? "week" : "weeks"} to go` },
        rows: [[v.weight > v.targetWeight ? "To lose" : "To gain", { kg: diff }], ["Weeks", weeks]],
      };
    },
    how: "Weight change is rarely a straight line, so treat the date as a guide. For weight loss, 0.5 to 1 kg a week is the usual safe pace.",
    sources: [["NHS, losing weight at 0.5 to 1 kg a week"]],
  },
];

export const getCalculator = (slug) => CALCULATORS.find((c) => c.slug === slug);