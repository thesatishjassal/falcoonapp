import { createPageMetadata } from "../lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Quotation sent",
  description: "Your Falcoon quotation has been sent.",
  index: false,
});

export default function ThankYouLayout({ children }) {
  return children;
}
