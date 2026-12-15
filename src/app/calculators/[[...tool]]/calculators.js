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
const bmiOf = (kg, cm) => kg / (cm / 100) ** 2;

/* ---------- Questions used by more than one calculator ---------- */
const sex = {
  id: "sex", type: "choice", label: "Sex", hint: "The formula uses different numbers for each.",
  options: [["female", "Female"], ["male", "Male"]], error: "Choose one to use the right formula.",
};
const age = { id: "age", type: "number", label: "Age", unit: "years", min: 18, max: 100, error: "Enter an age from 18 to 100. These sums are for adults." };
const height = { id: "height", type: "height", label: "Height", min: 120, max: 230, error: "Enter a height from 120 to 230 cm (3 ft 11 in to 7 ft 6 in)." };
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

export const GROUPS = ["Every day", "Workouts", "Body and goals"];

export const CALCULATORS = [
  /* ================= EVERY DAY ================= */
  {
    slug: "calories", group: "Every day", name: "Daily calories",
    intro: "How much to eat to lose fat, stay the same or build muscle.",
    fields: [sex, age, height, weight, activity],
    run: (v) => {
      const bmr = 10 * v.weight + 6.25 * v.height - 5 * v.age + (v.sex === "male" ? 5 : -161);
      const keep = bmr * Number(v.activity);
      const floor = v.sex === "male" ? 1500 : 1200;
      const lose = Math.max(keep * 0.8, floor);
      const canLose = bmiOf(v.weight, v.height) >= 18.5 && lose < keep;
      return {
        label: "To stay the same weight", value: n0(near(keep, 10)), unit: "calories a day",
        rows: [
          ...(canLose ? [["To lose fat slowly", `${n0(near(lose, 10))} a day`]] : []),
          ["To build muscle", `${n0(near(keep * 1.1, 10))} a day`],
          ["Your body at rest", `${n0(near(bmr, 10))} a day`],
        ],
        warn: canLose ? null : "We have not shown a fat-loss target because it would be too low for your details. Speak to your GP or a dietitian before cutting calories.",
      };
    },
    how: "Uses the Mifflin-St Jeor formula, multiplied by your activity level. Fat loss is 20% below that and muscle gain is 10% above. Real needs vary, so check your weight for 2 to 3 weeks and adjust.",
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
        split: [["Protein", n0(protein), share(protein * 4)], ["Carbs", n0(carbs), share(carbs * 4)], ["Fat", n0(fat), share(fat * 9)]],
      };
    },
    how: "Protein is set from your weight and goal, up to 35% of calories. Fat is 30% of calories and carbs fill the rest.",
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
      const [lo, hi] = { general: [0.75, 1], active: [1.2, 1.6], muscle: [1.6, 2], fatloss: [1.6, 2] }[v.proteinGoal];
      const a = near(v.weight * lo, 5), b = near(v.weight * hi, 5), m = Number(v.meals);
      return {
        label: "Aim for", value: `${a} to ${b}`, unit: "grams a day",
        rows: [["At each meal", `${n0(a / m)} to ${n0(b / m)} g`], ["100 g cooked chicken breast", "about 31 g"], ["2 medium eggs", "about 13 g"]],
      };
    },
    how: "UK guidance is 0.75 g per kg of body weight for most adults. People who train regularly usually aim for 1.2 to 2 g per kg.",
    note: "If you have kidney disease, ask your doctor before eating more protein.",
  },
  {
    slug: "water", group: "Every day", name: "Water",
    intro: "A simple daily drinking target, with extra for exercise.",
    fields: [weight, { id: "exercise", type: "number", label: "Exercise today", unit: "minutes", min: 0, max: 300, initial: "0", error: "Enter 0 to 300 minutes." }],
    run: (v) => {
      const base = Math.min(Math.max(v.weight * 30, 1500), 3000);
      const extra = (v.exercise / 60) * 500;
      const glasses = Math.round((base + extra) / 250);
      return { label: "Drink about", value: n1((base + extra) / 1000), unit: "litres a day", rows: [["Glasses of 250 ml", glasses], ["Extra for exercise", `${n0(extra)} ml`]] };
    },
    how: "Based on 30 ml per kg of body weight, plus 500 ml for each hour of exercise. Tea, coffee and milk count too. The NHS suggests 6 to 8 cups a day for most people, and more in hot weather.",
    note: "If you have a heart or kidney condition, follow your doctor's advice on fluids.",
  },
  {
    slug: "steps", group: "Every day", name: "Steps",
    intro: "Turn your steps into distance and calories.",
    fields: [{ id: "steps", type: "number", label: "Steps", unit: "steps", min: 100, max: 100000, error: "Enter 100 to 100,000 steps." }, height, weight],
    run: (v) => {
      const km = (v.steps * v.height * 0.414) / 100000;
      return { label: "You walked about", value: n1(km), unit: "km", rows: [["In miles", n1(km / 1.609344)], ["Calories burned", `about ${n0(near((3.5 * v.weight * v.steps) / 6000, 5))}`], ["Walking time", `about ${n0(v.steps / 100)} min`]] };
    },
    how: "Step length is estimated as 41% of your height. Calories and time assume a steady walk of 100 steps a minute.",
  },
  {
    slug: "sleep", group: "Every day", name: "Bedtime",
    intro: "When to go to bed so you wake up rested.",
    fields: [{ id: "wake", type: "time", label: "I need to wake up at", initial: "07:00", error: "Choose a wake-up time." }],
    run: (v) => {
      const [h, m] = v.wake.split(":").map(Number);
      const bed = (hours) => { const t = (h * 60 + m - hours * 60 - 15 + 2880) % 1440; return `${pad(Math.floor(t / 60))}:${pad(t % 60)}`; };
      return { label: "Go to bed at", value: bed(8), unit: "for 8 hours of sleep", rows: [["For 9 hours", bed(9)], ["For 7 hours", bed(7)]] };
    },
    how: "Most adults need 7 to 9 hours of sleep. Each time includes 15 minutes to fall asleep.",
  },

  /* ================= WORKOUTS ================= */
  {
    slug: "calories-burned", group: "Workouts", name: "Calories burned",
    intro: "What a workout burns for your body weight.",
    fields: [
      { id: "sport", type: "select", label: "Activity", initial: "4.3", options: [["4.3", "Brisk walking"], ["9.8", "Running, 10 km/h"], ["8", "Cycling, moderate"], ["5.8", "Swimming, steady laps"], ["3.5", "Weights, normal session"], ["6", "Weights, hard session"], ["8.0", "Circuit training"], ["7", "Football, casual"], ["5", "Cross trainer"], ["2.5", "Yoga"]] },
      { id: "minutes", type: "number", label: "Time", unit: "minutes", min: 1, max: 600, error: "Enter 1 to 600 minutes." },
      weight,
    ],
    run: (v) => {
      const perMin = (Number(v.sport) * v.weight) / 60;
      return { label: "You burned about", value: n0(near(perMin * v.minutes, 5)), unit: "calories", rows: [["Every 10 minutes", `about ${n0(perMin * 10)}`]] };
    },
    how: "Uses MET values, the standard measure of how hard an activity is. Your fitness and effort change the real number, so treat it as a guide.",
  },
  {
    slug: "one-rep-max", group: "Workouts", name: "One-rep max",
    intro: "Estimate your heaviest single lift without testing it.",
    fields: [
      { id: "lifted", type: "number", label: "Weight lifted", unit: "kg", min: 1, max: 500, step: "any", error: "Enter 1 to 500 kg." },
      { id: "reps", type: "number", label: "Reps you completed", unit: "reps", min: 1, max: 12, hint: "Most accurate with 10 reps or fewer.", error: "Enter 1 to 12 reps." },
    ],
    run: (v) => {
      const max = v.reps === 1 ? v.lifted : v.lifted * (1 + v.reps / 30);
      const at = (p) => `${n1(near(max * p, 0.5))} kg`;
      return { label: "Estimated one-rep max", value: n1(near(max, 0.5)), unit: "kg", rows: [["90%, heavy", at(0.9)], ["80%, strength", at(0.8)], ["70%, muscle", at(0.7)], ["60%, warm-up", at(0.6)]] };
    },
    how: "Uses the Epley formula. If you test a true max, warm up well and have someone spot you.",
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
      let left = (v.target - Number(v.bar)) / 2;
      const plates = [];
      for (const p of [25, 20, 15, 10, 5, 2.5, 1.25]) while (left >= p - 1e-9) { plates.push(p); left -= p; }
      const total = v.target - left * 2;
      const count = [...new Set(plates)].map((p) => [`${p} kg`, `${plates.filter((x) => x === p).length} each side`]);
      return {
        label: "Load each side with", value: n2((total - Number(v.bar)) / 2), unit: "kg", plates, rows: count,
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
      { id: "time", type: "duration", label: "Your time", min: 2, max: 1440, error: "Enter your time, for example 25 minutes." },
    ],
    run: (v) => {
      const d = Number(v.distance), pace = v.time / d;
      const others = [[5, "5 km"], [10, "10 km"], [21.0975, "Half marathon"], [42.195, "Marathon"]].filter(([x]) => x !== d);
      return { label: "Your pace", value: clock(pace), unit: "per km", rows: [["Per mile", clock(pace * 1.609344)], ["Speed", `${n1(60 / pace)} km/h`], ...others.map(([x, l]) => [`${l} at this pace`, clock(pace * x)])] };
    },
    how: "Other distances assume you hold exactly the same pace. Most people slow down as races get longer.",
  },
  {
    slug: "heart-rate", group: "Workouts", name: "Heart rate zones",
    intro: "The heart rate to aim for in easy, steady and hard sessions.",
    fields: [age, { id: "rest", type: "number", label: "Resting heart rate", unit: "bpm", min: 35, max: 110, hint: "Count your pulse for 60 seconds when you wake up.", error: "Enter 35 to 110 beats a minute." }],
    run: (v) => {
      const max = 208 - 0.7 * v.age;
      const at = (p) => Math.round(v.rest + (max - v.rest) * p);
      const z = (a, b) => `${at(a)} to ${at(b)} bpm`;
      return { label: "Steady, zone 2", value: `${at(0.6)} to ${at(0.7)}`, unit: "beats a minute", rows: [["Zone 1, very easy", z(0.5, 0.6)], ["Zone 2, steady", z(0.6, 0.7)], ["Zone 3, moderate", z(0.7, 0.8)], ["Zone 4, hard", z(0.8, 0.9)], ["Zone 5, all out", z(0.9, 1)], ["Estimated maximum", `${Math.round(max)} bpm`]] };
    },
    how: "Maximum heart rate is estimated as 208 minus 0.7 times your age. Zones also use your resting heart rate.",
    note: "Some medicines, such as beta blockers, change your heart rate. If you take one or have a heart condition, ask your doctor for your safe range.",
  },

  /* ================= BODY AND GOALS ================= */
  {
    slug: "bmi", group: "Body and goals", name: "BMI",
    intro: "Check whether your weight is in a healthy range for your height.",
    fields: [height, weight],
    run: (v) => {
      const b = Math.round(bmiOf(v.weight, v.height) * 10) / 10, sq = (v.height / 100) ** 2;
      return {
        label: "Your BMI", value: b.toFixed(1), unit: "",
        scale: { value: b, min: 15, max: 40, bands: [[18.5, "Underweight"], [25, "Healthy"], [30, "Overweight"], [40, "Obese"]] },
        rows: [["Healthy weight for your height", { kg: [Math.ceil(18.5 * sq * 10) / 10, Math.floor(24.9 * sq * 10) / 10] }]],
        warn: b < 18.5 ? "This is below the healthy range. Your GP can check why and help you." : null,
      };
    },
    how: "BMI is weight in kg divided by height in metres squared. It does not tell muscle from fat, so it can read high for people who lift weights.",
    note: "If you have an Asian, Chinese, Middle Eastern, Black African or African-Caribbean background, the NHS uses lower limits: 23 for overweight and 27.5 for obese. BMI is not suitable during pregnancy.",
  },
  {
    slug: "waist", group: "Body and goals", name: "Waist to height",
    intro: "A quick check of the fat around your middle.",
    fields: [{ id: "waist", type: "length", label: "Waist", min: 45, max: 200, hint: "Measure just above your belly button, after breathing out.", error: "Enter a waist from 45 to 200 cm (18 to 78 in)." }, height],
    run: (v) => {
      const r = Math.round((v.waist / v.height) * 100) / 100;
      return {
        label: "Your ratio", value: r.toFixed(2), unit: "",
        scale: { value: r, min: 0.3, max: 0.75, bands: [[0.4, "Low"], [0.5, "Healthy"], [0.6, "Increased risk"], [0.75, "High risk"]] },
        rows: [["Keep your waist under", { cm: v.height / 2 }]],
      };
    },
    how: "Waist divided by height. UK health guidance (NICE) suggests keeping your waist to less than half your height.",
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
      return { label: "Estimated body fat", value: n1(bf), unit: "%", rows: [["Likely range", `${n0(Math.max(bf - 4, 2))} to ${n0(bf + 4)}%`]] };
    },
    how: "Uses the US Navy tape method, which is usually within 3 to 4 points of a proper scan. Use it to follow your own change over time.",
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
        rows: [[v.weight > v.targetWeight ? "To lose" : "To gain", { kg: diff }], ["Weeks", weeks]],
      };
    },
    how: "Weight change is rarely a straight line, so treat the date as a guide. For weight loss, 0.5 to 1 kg a week is the usual safe pace.",
  },
];

export const getCalculator = (slug) => CALCULATORS.find((c) => c.slug === slug);
