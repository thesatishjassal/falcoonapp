import { createPageMetadata } from "../lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Free fitness assessment",
  description: "Fitness assessment tool.",
  index: false,
});

export default function AssessmentLayout({ children }) {
  return children;
}
