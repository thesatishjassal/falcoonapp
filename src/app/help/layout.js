import { createPageMetadata } from "../lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Falcoon about websites, booking and payment systems for UK fitness professionals, counsellors and therapists.",
  path: "/help",
});

export default function ContactLayout({ children }) {
  return children;
}
