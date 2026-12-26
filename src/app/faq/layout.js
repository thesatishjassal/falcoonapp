import { createPageMetadata } from "../lib/page-metadata";

export const metadata = createPageMetadata({
  title: "FAQs for UK Coaches, Counsellors and Therapists",
  description:
    "Answers about Falcoon's consultation booking, online payments, reminders, pricing and support for UK counsellors, therapists and coaches.",
  path: "/faq",
});

export default function FAQLayout({ children }) {
  return children;
}
