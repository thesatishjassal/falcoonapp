import { createPageMetadata } from "../lib/page-metadata";

export const metadata = createPageMetadata({
  title: "BMI calculator",
  description: "BMI assessment tool.",
  index: false,
});

export default function BMILayout({ children }) {
  return children;
}
