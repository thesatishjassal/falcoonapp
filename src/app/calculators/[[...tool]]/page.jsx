// Save as: src/app/calculators/[[...tool]]/page.jsx
// One page for every calculator:
//   /calculators          opens Daily calories
//   /calculators/water    opens the Water calculator

import { DM_Sans, Fraunces } from "next/font/google";
import { CALCULATORS, getCalculator } from "./calculators";
import Calculator from "./Calculator";
import { absoluteUrl } from "../../lib/site";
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
  const path = `/calculators/${calc.slug}`;
  const title = `${calc.name} calculator`;
  const description = `${calc.intro} Free and easy to use.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      type: "website",
      locale: "en_GB",
      siteName: "Falcoon",
      images: [absoluteUrl("/assets/images/falcoon_hero-image-v2.png")],
    },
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
