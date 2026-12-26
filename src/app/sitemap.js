import { POSTS } from "../../posts";
import { siteUrl } from "./lib/site-config";

const BASE_URL = siteUrl;

export default function sitemap() {
  const routes = [
    "",
    "/about",
    "/blog",
    "/calculators",
    "/faq",
    "/help",
    "/helpcenter",
    "/integrations",
    "/pricing",
    "/privacy",
    "/sell-consultations",
    "/sell-fitness-products",
    "/sell-fitness-programmes",
    "/team",
    "/terms",
  ];

  const pages = routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-26"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const posts = POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
