// Save as: src/app/calculators/[[...tool]]/page.jsx
// One page for every calculator:
//   /calculators          opens Daily calories
//   /calculators/water    opens the Water calculator

import { DM_Sans, Fraunces } from "next/font/google";
import { CALCULATORS, getCalculator } from "./calculators";
import Calculator from "./Calculator";
import "./calculators.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dm-sans", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap" });

export const dynamicParams = false; // any other address shows your 404 page

export function generateStaticParams() {
  return [{ tool: [] }, ...CALCULATORS.map((c) => ({ tool: [c.slug] }))];
}

export async function generateMetadata({ params }) {
  const { tool } = await params;
  const calc = getCalculator(tool?.[0] ?? "calories");
  return {
    title: `${calc.name} calculator | Falcoon`,
    description: `${calc.intro} Free and easy to use.`,
    alternates: { canonical: `/calculators/${calc.slug}` },
  };
}

export default async function CalculatorsPage({ params }) {
  const { tool } = await params;
  const slug = tool?.[0] ?? "calories";
  return (
    <main className={`clc ${dmSans.variable} ${fraunces.variable}`}>
      <Calculator key={slug} slug={slug} />
    </main>
  );
}
