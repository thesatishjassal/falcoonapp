import { createPageMetadata } from "../lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Careers",
  description: "Current career opportunities at Falcoon.",
  index: false,
});

export default function CareersLayout({ children }) {
  return children;
}
