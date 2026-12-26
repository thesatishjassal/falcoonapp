import { createPageMetadata } from "../lib/page-metadata";

export const metadata = createPageMetadata({
  title: "FAQs for UK Fitness Coaches",
  description:
    "Answers about Falcoon's websites, booking, payments, automation, pricing and support for UK fitness professionals.",
  path: "/faq",
});

export default function FAQLayout({ children }) {
  return children;
}
