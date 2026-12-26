import { createPageMetadata } from "../lib/page-metadata";

export const metadata = createPageMetadata({
  title: "Integrations",
  description: "An overview of tools used in client booking and payment workflows.",
  index: false,
});

export default function IntegrationsLayout({ children }) {
  return children;
}
