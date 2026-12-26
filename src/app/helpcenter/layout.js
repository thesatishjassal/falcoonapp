import { createPageMetadata } from "../lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Help Center",
  description: "Help and support information for Falcoon customers.",
  index: false,
});

export default function HelpCenterLayout({ children }) {
  return children;
}
