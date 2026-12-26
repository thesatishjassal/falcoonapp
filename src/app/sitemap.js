const BASE_URL = "https://www.falcoon.in";

export default function sitemap() {
  const routes = [
    "",
    "/about",
    "/blog",
    "/calculators",
    "/faq",
    "/help",
    "/integrations",
    "/pricing",
    "/privacy",
    "/sell-consultations",
    "/sell-fitness-products",
    "/sell-fitness-programmes",
    "/team",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-26"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
