import { POSTS } from "../../posts";
import { CALCULATORS } from "./calculators/[[...tool]]/calculators";
import { absoluteUrl } from "./lib/site";

const PUBLIC_PAGES = [
  "/",
  "/about",
  "/pricing",
  "/sell-fitness-programmes",
  "/sell-fitness-products",
  "/sell-consultations",
  "/team",
  "/faq",
  "/help",
  "/blog",
  "/calculators/calories",
  "/terms",
  "/privacy",
];

export default function sitemap() {
  return [
    ...PUBLIC_PAGES.map((path) => ({ url: absoluteUrl(path) })),
    ...CALCULATORS.filter((calculator) => calculator.slug !== "calories").map(
      (calculator) => ({
        url: absoluteUrl(`/calculators/${calculator.slug}`),
      }),
    ),
    ...POSTS.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.date),
    })),
  ];
}
